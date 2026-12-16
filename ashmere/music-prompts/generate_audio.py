#!/usr/bin/env python3
"""
Ashmere Act I — Batch Audio Asset Generator & Post-Processor

Parses all 26 prompts directly from:
  - ashmere/music-prompts/02-atmospheres.md      (8 Atmosphere Beds)
  - ashmere/music-prompts/03-themes-and-cues.md  (7 Loopable Score Cues + 6 Set-Pieces)
  - ashmere/music-prompts/04-stingers-and-spotting.md (5 Narrative Stingers)

Generates raw audio via the Gemini Interactions API (`lyria-3.5` WAV /
`lyria-3-clip-preview` MP3), saves untouched originals in
`ashmere/assets/audio/_raw/`, post-processes with `ffmpeg` (seamless 3s
loop crossfade for beds/cues/p2-surge, 6.5s fade-out trim for stingers,
EBU R128 loudness normalization), writes `ashmere/assets/audio/manifest.json`,
and builds `ashmere/assets/audio/audition.html`.
"""

from __future__ import annotations

import argparse
import base64
import concurrent.futures
import html
import json
import os
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from dataclasses import asdict, dataclass
from pathlib import Path

ASHMERE_DIR = Path(__file__).resolve().parents[1]
PROMPTS_DIR = Path(__file__).resolve().parent
AUDIO_DIR = ASHMERE_DIR / "assets" / "audio"
RAW_DIR = AUDIO_DIR / "_raw"
WEB_DIR = AUDIO_DIR / "web"
TRACKS_JS_PATH = ASHMERE_DIR / "src" / "00-config" / "03-audio-tracks.js"


def resolve_ashmere_path(rel_str: str) -> Path:
    """Resolve a path relative to ashmere/, tolerating a legacy leading 'ashmere/' prefix."""
    cleaned = rel_str.lstrip("/")
    if cleaned.startswith("ashmere/"):
        cleaned = cleaned[len("ashmere/"):]
    return ASHMERE_DIR / cleaned


def web_rel_for_track(track: TrackSpec) -> str:
    # The web copy sits under the same book audio root as the master:
    # assets/audio/<category>/x.wav -> assets/audio/web/<category>/x.m4a
    # assets/audio/wyrmtithe/<category>/x.wav -> assets/audio/wyrmtithe/web/<category>/x.m4a
    master = resolve_ashmere_path(track.target_rel).relative_to(ASHMERE_DIR)
    book_root = master.parent.parent
    return f"{book_root.as_posix()}/web/{track.category}/{track.asset_id}.m4a"

# (book, sheet) — each book's sheets share one "## N." index sequence.
PROMPT_FILES = [
    ("ashmere", PROMPTS_DIR / "02-atmospheres.md"),
    ("ashmere", PROMPTS_DIR / "03-themes-and-cues.md"),
    ("ashmere", PROMPTS_DIR / "04-stingers-and-spotting.md"),
    ("book2", PROMPTS_DIR / "book2" / "02-first-batch.md"),
    ("book2", PROMPTS_DIR / "book2" / "03-act1-batch.md"),
    ("book2", PROMPTS_DIR / "book2" / "04-act2-batch.md"),
    ("book2", PROMPTS_DIR / "book2" / "05-act3-batch.md"),
    ("book2", PROMPTS_DIR / "book2" / "06-act4-batch.md"),
    ("book3", PROMPTS_DIR / "book3" / "01-act1-batch.md"),
    ("book3", PROMPTS_DIR / "book3" / "02-act2-batch.md"),
    ("book3", PROMPTS_DIR / "book3" / "03-act3-act4-batch.md"),
    ("book4", PROMPTS_DIR / "book4" / "01-act1-batch.md"),
    ("book4", PROMPTS_DIR / "book4" / "02-act2-batch.md"),
    ("book4", PROMPTS_DIR / "book4" / "03-act3-act4-batch.md"),
    ("book5", PROMPTS_DIR / "book5" / "01-book5-batch.md"),
]
BOOK_ORDER = ["ashmere", "book2", "book3", "book4", "book5"]

LOOPABLE_CATEGORIES = {"beds", "cues"}
LOOPABLE_IDS = {"setpiece-p2-surge", "setpiece-bunker-governor"}


@dataclass
class TrackSpec:
    book: str
    index: int
    asset_id: str
    title: str
    category: str  # beds | cues | setpieces | stingers
    target_rel: str
    model: str  # lyria-3.5 | lyria-3-clip-preview
    prompt: str
    image_rel: str | None
    vocals_policy: str
    loopable: bool


def parse_prompt_sheets() -> list[TrackSpec]:
    tracks: list[TrackSpec] = []
    section_re = re.compile(r"^#{2,3}\s+(\d+)\.\s+(.+)$", re.MULTILINE)

    for book, md_path in PROMPT_FILES:
        text = md_path.read_text(encoding="utf-8")
        matches = list(section_re.finditer(text))
        for i, m in enumerate(matches):
            idx = int(m.group(1))
            title = m.group(2).strip()
            start = m.end()
            end = matches[i + 1].start() if i + 1 < len(matches) else len(text)
            block = text[start:end]

            id_m = re.search(r"-\s+\*\*Asset ID\*\*:\s+`([^`]+)`", block)
            target_m = re.search(r"-\s+\*\*Target file\*\*:\s+`([^`]+)`", block)
            if not id_m or not target_m:
                continue

            asset_id = id_m.group(1).strip()
            target_rel = target_m.group(1).strip()

            if "/beds/" in target_rel:
                category = "beds"
            elif "/cues/" in target_rel:
                category = "cues"
            elif "/setpieces/" in target_rel:
                category = "setpieces"
            elif "/stingers/" in target_rel:
                category = "stingers"
            else:
                category = "other"

            vocals_m = re.search(r"-\s+\*\*Vocals Policy\*\*:\s+(.+)$", block, re.MULTILINE)
            vocals_policy = vocals_m.group(1).strip() if vocals_m else ""

            image_rel: str | None = None
            img_m = re.search(
                r"-\s+\*\*(?:Optional )?Image-to-Music Hook\*\*:\s+(.+)$",
                block,
                re.MULTILINE,
            )
            if img_m:
                img_line = img_m.group(1).strip()
                if not img_line.lower().startswith("text-only"):
                    path_m = re.search(r"`([^`]+\.webp)`", img_line)
                    if path_m:
                        image_rel = path_m.group(1).strip()

            prompt_m = re.search(r"```text\s*\n(.*?)\n```", block, re.DOTALL)
            if not prompt_m:
                raise RuntimeError(f"Missing ```text prompt block for {asset_id} in {md_path}")
            prompt = prompt_m.group(1).strip()

            model = "lyria-3-clip-preview" if "lyria-3-clip-preview" in block else "lyria-3.5"
            loopable = category in LOOPABLE_CATEGORIES or asset_id in LOOPABLE_IDS

            tracks.append(
                TrackSpec(
                    book=book,
                    index=idx,
                    asset_id=asset_id,
                    title=title,
                    category=category,
                    target_rel=target_rel,
                    model=model,
                    prompt=prompt,
                    image_rel=image_rel,
                    vocals_policy=vocals_policy,
                    loopable=loopable,
                )
            )

    tracks.sort(key=lambda t: (BOOK_ORDER.index(t.book), t.index))
    return tracks


def load_api_key() -> str:
    for env_name in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        val = os.environ.get(env_name, "").strip()
        if val:
            return val

    for env_file in (
        ASHMERE_DIR / ".env.local",
        ASHMERE_DIR / ".env",
        ASHMERE_DIR.parent / ".env.local",
        ASHMERE_DIR.parent / ".env",
    ):
        if not env_file.exists():
            continue
        for raw_line in env_file.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            k, v = line.split("=", 1)
            k = k.strip()
            v = v.strip().strip('"').strip("'")
            if k in ("GEMINI_API_KEY", "GOOGLE_API_KEY") and v:
                return v

    raise SystemExit("ERROR: GEMINI_API_KEY not found in environment or .env.local.")


def call_lyria(
    api_key: str,
    model: str,
    prompt: str,
    image_path: Path | None = None,
    wav: bool = True,
) -> dict:
    url = "https://generativelanguage.googleapis.com/v1beta/interactions"

    if image_path is not None and image_path.exists():
        img_b64 = base64.b64encode(image_path.read_bytes()).decode("ascii")
        input_payload: str | list[dict] = [
            {"type": "text", "text": prompt},
            {"type": "image", "mime_type": "image/webp", "data": img_b64},
        ]
    else:
        input_payload = prompt

    payload: dict = {"model": model, "input": input_payload}
    if wav and model == "lyria-3.5":
        payload["response_format"] = {"type": "audio", "mime_type": "audio/wav"}

    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
            "Api-Revision": "2026-05-20",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=300) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"HTTP {e.code}: {body}") from e


def extract_outputs(resp: dict) -> tuple[bytes | None, str, str]:
    texts: list[str] = []
    audio_b64: str | None = None
    mime_type = "audio/mpeg"

    for step in resp.get("steps", []) or []:
        if step.get("type") != "model_output":
            continue
        for item in step.get("content", []) or []:
            t = item.get("type")
            if t == "text" and item.get("text"):
                texts.append(item["text"])
            elif t == "audio" and item.get("data"):
                audio_b64 = item["data"]
                mime_type = item.get("mime_type") or mime_type

    if audio_b64 is None:
        for item in resp.get("outputs", []) or []:
            t = item.get("type")
            if t == "text" and item.get("text"):
                texts.append(item["text"])
            elif t == "audio" and item.get("data"):
                audio_b64 = item["data"]
                mime_type = item.get("mime_type") or mime_type

    audio_bytes = base64.b64decode(audio_b64) if audio_b64 else None
    return audio_bytes, mime_type, "\n".join(texts).strip()


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def post_process(track: TrackSpec, raw_path: Path, final_path: Path) -> float:
    final_path.parent.mkdir(parents=True, exist_ok=True)
    dur = probe_duration(raw_path)

    if track.category == "stingers":
        # Front-loaded 3-5s gesture + natural decay tail trimmed to 6.5s with smooth fade-out
        trim_len = min(6.5, dur)
        fade_start = max(0.0, trim_len - 1.7)
        af = f"afade=t=out:st={fade_start:.2f}:d=1.7,loudnorm=I=-16:TP=-1.5:LRA=11"
        cmd = [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            str(raw_path),
            "-ss",
            "0",
            "-t",
            f"{trim_len:.2f}",
            "-af",
            af,
            "-c:a",
            "libopus",
            "-b:a",
            "128k",
            str(final_path),
        ]
    elif track.loopable and dur > 16.0:
        # Trim initial 3s fade-in and trailing 1s, then 3s crossfade tail->head for seamless loop
        start = 3.0
        xfade = 3.0
        end = dur - 4.0
        tail_end = end + xfade
        fc = (
            f"[0:a]atrim=start={start:.2f}:end={end:.2f},asetpts=PTS-STARTPTS[main];"
            f"[0:a]atrim=start={end:.2f}:end={tail_end:.2f},asetpts=PTS-STARTPTS[tail];"
            f"[main]atrim=start=0:end={xfade:.2f},asetpts=PTS-STARTPTS[head];"
            f"[main]atrim=start={xfade:.2f},asetpts=PTS-STARTPTS[body];"
            f"[tail][head]acrossfade=d={xfade:.2f}:c1=tri:c2=tri[seam];"
            f"[seam][body]concat=n=2:v=0:a=1,loudnorm=I=-16:TP=-1.5:LRA=11[out]"
        )
        cmd = [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            str(raw_path),
            "-filter_complex",
            fc,
            "-map",
            "[out]",
            "-ar",
            "48000",
            "-c:a",
            "pcm_s16le",
            str(final_path),
        ]
    else:
        # Non-looping timestamped set-pieces: preserve full timeline, apply loudness normalization
        cmd = [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            str(raw_path),
            "-af",
            "loudnorm=I=-16:TP=-1.5:LRA=11",
            "-ar",
            "48000",
            "-c:a",
            "pcm_s16le",
            str(final_path),
        ]

    subprocess.run(cmd, check=True)
    return probe_duration(final_path)


def transcode_web_m4a(master_path: Path, web_path: Path) -> Path:
    """Transcode a mastered WAV/OGG file into iOS/web-ready AAC .m4a."""
    web_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        "-i",
        str(master_path),
        "-c:a",
        "aac",
        "-b:a",
        "128k",
        "-movflags",
        "+faststart",
        str(web_path),
    ]
    subprocess.run(cmd, check=True)
    return web_path


def render_tracks_js(tracks: list[TrackSpec]) -> str:
    """Render src/00-config/03-audio-tracks.js from parsed TrackSpec entries."""
    lines = [
        "/* Ashmere — Generated Audio Track Manifest (do not edit by hand; emitted by music-prompts/generate_audio.py) */",
        "(function () {",
        '  "use strict";',
        "",
        "  var AUDIO_TRACKS = {",
    ]
    for i, t in enumerate(tracks):
        comma = "," if i < len(tracks) - 1 else ""
        loop_lit = "true" if t.loopable else "false"
        url = web_rel_for_track(t)
        lines.append(f'    "{t.asset_id}": {{ url: "{url}", loop: {loop_lit} }}{comma}')
    lines.extend(
        [
            "  };",
            "",
            '  if (typeof module === "object" && module.exports) {',
            "    module.exports = AUDIO_TRACKS;",
            "  }",
            '  if (typeof setup !== "undefined") {',
            "    setup.AUDIO_TRACKS = AUDIO_TRACKS;",
            "  }",
            "})();",
            "",
        ]
    )
    return "\n".join(lines)


def write_tracks_js(tracks: list[TrackSpec], out_path: Path = TRACKS_JS_PATH) -> Path:
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(render_tracks_js(tracks), encoding="utf-8")
    return out_path


def check_lyrics_warning(output_text: str, vocals_policy: str) -> str | None:
    txt = (output_text or "").strip()
    if not txt:
        return None
    # Strip standard instrumental/section tags
    cleaned = re.sub(r"<instrumental>", "", txt, flags=re.IGNORECASE)
    cleaned = re.sub(r"\[\[[A-Za-z0-9_\s-]+\]\]", "", cleaned)
    cleaned = re.sub(r"\[[A-Za-z0-9_\s:-]+\]", "", cleaned)
    cleaned = cleaned.strip()
    if len(cleaned) > 20:
        return f"Unexpected text/lyrics in output_text ({len(cleaned)} chars)"
    return None


def generate_one(
    api_key: str,
    track: TrackSpec,
    use_images: bool,
    force: bool,
    max_retries: int = 3,
) -> dict:
    final_path = resolve_ashmere_path(track.target_rel)
    web_rel = web_rel_for_track(track)
    web_path = ASHMERE_DIR / web_rel
    raw_ext = "mp3" if track.model == "lyria-3-clip-preview" else "wav"
    raw_path = RAW_DIR / f"{track.asset_id}-raw.{raw_ext}"
    image_path = resolve_ashmere_path(track.image_rel) if (use_images and track.image_rel) else None

    result: dict = {
        "index": track.index,
        "asset_id": track.asset_id,
        "title": track.title,
        "category": track.category,
        "model": track.model,
        "loopable": track.loopable,
        "target_rel": track.target_rel,
        "web_rel": web_rel,
        "raw_rel": str(raw_path.relative_to(ASHMERE_DIR)),
        "image_rel": track.image_rel if image_path else None,
        "vocals_policy": track.vocals_policy,
        "status": "pending",
        "output_text": "",
        "qa_warning": None,
        "raw_duration_s": None,
        "final_duration_s": None,
        "final_bytes": None,
        "error": None,
    }

    # Skip generation if raw already exists and not forcing
    if raw_path.exists() and raw_path.stat().st_size > 10_000 and not force:
        try:
            result["raw_duration_s"] = round(probe_duration(raw_path), 2)
            if not final_path.exists() or final_path.stat().st_size < 10_000:
                final_dur = post_process(track, raw_path, final_path)
            else:
                final_dur = probe_duration(final_path)
            if not web_path.exists() or web_path.stat().st_size < 1_000:
                transcode_web_m4a(final_path, web_path)
            result["final_duration_s"] = round(final_dur, 2)
            result["final_bytes"] = final_path.stat().st_size
            result["status"] = "cached"
            print(f"[CACHED] #{track.index:02d} {track.asset_id} ({result['final_duration_s']}s)", flush=True)
            return result
        except Exception as exc:
            print(f"[RE-GEN] #{track.index:02d} {track.asset_id} cached file invalid: {exc}", flush=True)

    last_err: str | None = None
    active_image = image_path
    audio_bytes: bytes | None = None
    mime_type = "audio/mpeg"
    out_text = ""
    t0 = time.monotonic()

    for attempt in range(1, max_retries + 1):
        try:
            t0 = time.monotonic()
            tag = f"+img({active_image.name})" if active_image else "text-only"
            print(
                f"[START ] #{track.index:02d} {track.asset_id} ({track.model}, {tag}, attempt {attempt}/{max_retries})",
                flush=True,
            )
            resp = call_lyria(
                api_key=api_key,
                model=track.model,
                prompt=track.prompt,
                image_path=active_image,
                wav=(track.model == "lyria-3.5"),
            )
            audio_bytes, mime_type, out_text = extract_outputs(resp)
            if not audio_bytes:
                raise RuntimeError(f"No audio payload returned. Keys: {list(resp.keys())}")
            break
        except Exception as exc:
            last_err = str(exc)
            print(
                f"[RETRY ] #{track.index:02d} {track.asset_id} attempt {attempt} failed: {last_err[:240]}",
                flush=True,
            )
            if active_image is not None and attempt >= 2:
                print(f"[FALLBK] #{track.index:02d} {track.asset_id} retrying text-only", flush=True)
                active_image = None
            time.sleep(min(15, 4 * attempt))

    if not audio_bytes:
        result["status"] = "failed"
        result["error"] = last_err
        print(f"[FAIL  ] #{track.index:02d} {track.asset_id}: {last_err}", flush=True)
        return result

    try:
        RAW_DIR.mkdir(parents=True, exist_ok=True)
        raw_path.write_bytes(audio_bytes)
        raw_dur = probe_duration(raw_path)
        final_dur = post_process(track, raw_path, final_path)
        transcode_web_m4a(final_path, web_path)

        elapsed = time.monotonic() - t0
        qa_warn = check_lyrics_warning(out_text, track.vocals_policy)
        result.update(
            {
                "status": "ok",
                "output_text": out_text,
                "qa_warning": qa_warn,
                "raw_duration_s": round(raw_dur, 2),
                "final_duration_s": round(final_dur, 2),
                "final_bytes": final_path.stat().st_size,
                "mime_type": mime_type,
                "image_rel": str(active_image.relative_to(ASHMERE_DIR)) if active_image else None,
                "error": None,
            }
        )
        warn_str = f" | QA WARN: {qa_warn}" if qa_warn else ""
        print(
            f"[DONE  ] #{track.index:02d} {track.asset_id} -> {final_dur:.1f}s "
            f"({final_path.stat().st_size:,} B, {elapsed:.1f}s){warn_str}",
            flush=True,
        )
        return result
    except Exception as exc:
        result["status"] = "failed"
        result["error"] = f"Post-processing failed: {exc}"
        print(f"[FAIL  ] #{track.index:02d} {track.asset_id} post-process: {exc}", flush=True)
        return result


def write_audition_html(records: list[dict], tracks_by_id: dict[str, TrackSpec]) -> Path:
    category_titles = {
        "beds": "Atmosphere Beds",
        "cues": "Loopable Score Cues",
        "setpieces": "Narrative Set-Pieces",
        "stingers": "Narrative Stingers",
    }
    sections_html: list[str] = []
    for cat in ("beds", "cues", "setpieces", "stingers"):
        items = [r for r in records if r["category"] == cat]
        if not items:
            continue
        cards = []
        for r in items:
            t = tracks_by_id.get(r["asset_id"])
            rel_from_audio = resolve_ashmere_path(r["target_rel"]).relative_to(AUDIO_DIR)
            loop_attr = " loop" if r.get("loopable") else ""
            badge_cls = "ok" if r["status"] in ("ok", "cached") else "fail"
            if r.get("qa_warning"):
                badge_cls = "warn"
            badge_txt = r["status"].upper() + (" · QA WARN" if r.get("qa_warning") else "")
            dur_txt = f"{r['final_duration_s']}s" if r.get("final_duration_s") else "—"
            img_txt = f" · img: {Path(r['image_rel']).name}" if r.get("image_rel") else " · text-only"
            audio_tag = (
                f'<audio controls{loop_attr} preload="none" src="{html.escape(str(rel_from_audio))}" '
                f'style="width:100%;margin:10px 0;"></audio>'
                if r["status"] in ("ok", "cached")
                else f'<pre class="err">{html.escape(r.get("error") or "Failed")}</pre>'
            )
            prompt_html = html.escape(t.prompt) if t else ""
            out_txt = html.escape(r.get("output_text") or "(empty / cached)")
            cards.append(
                f"""
                <article class="card">
                  <div class="eyebrow">#{r['index']:02d} · {html.escape(r['asset_id'])} · {html.escape(r['model'])} · {dur_txt}{html.escape(img_txt)}
                    <span class="badge {badge_cls}">{html.escape(badge_txt)}</span>
                  </div>
                  <h3>{html.escape(r['title'])}</h3>
                  {audio_tag}
                  <details>
                    <summary>Lyria output_text &amp; Prompt</summary>
                    <pre>{out_txt}</pre>
                    <pre>{prompt_html}</pre>
                  </details>
                </article>
                """
            )
        sections_html.append(f"<h2>{html.escape(category_titles[cat])} ({len(items)})</h2>\n" + "\n".join(cards))

    ok_count = sum(1 for r in records if r["status"] in ("ok", "cached"))
    doc = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Ashmere Act I — Audio Assets Audition ({ok_count}/{len(records)})</title>
  <style>
    :root {{ color-scheme: dark; }}
    body {{
      font-family: system-ui, -apple-system, sans-serif;
      background: #101217; color: #e7e2d6;
      max-width: 960px; margin: 32px auto; padding: 0 20px 64px;
      line-height: 1.5;
    }}
    h1 {{ font-size: 1.6rem; color: #f0c879; margin-bottom: 4px; }}
    h2 {{ font-size: 1.2rem; color: #d6b87c; margin-top: 32px; border-bottom: 1px solid #282e3d; padding-bottom: 6px; }}
    h3 {{ font-size: 1.05rem; margin: 4px 0 2px; }}
    .meta {{ color: #9ca3af; font-size: 0.92rem; margin-bottom: 20px; }}
    .card {{
      background: #181c25; border: 1px solid #293040; border-radius: 10px;
      padding: 14px 18px; margin-bottom: 14px;
    }}
    .eyebrow {{ font-size: 0.78rem; color: #b89d65; text-transform: uppercase; letter-spacing: 0.04em; }}
    .badge {{ display: inline-block; margin-left: 8px; padding: 1px 6px; border-radius: 4px; font-weight: 600; }}
    .badge.ok {{ background: #14532d; color: #86efac; }}
    .badge.warn {{ background: #713f12; color: #fde047; }}
    .badge.fail {{ background: #7f1d1d; color: #fca5a5; }}
    details {{ margin-top: 6px; }}
    summary {{ cursor: pointer; color: #cbd5e1; font-size: 0.86rem; }}
    pre {{
      background: #0d0f14; border: 1px solid #242936; border-radius: 6px;
      padding: 8px 10px; white-space: pre-wrap; font-size: 0.82rem; color: #d6d3cd;
    }}
    pre.err {{ border-color: #7f1d1d; color: #fca5a5; }}
  </style>
</head>
<body>
  <h1>Ashmere Act I — Audio Assets Audition</h1>
  <div class="meta">Generated &amp; post-processed ({ok_count}/{len(records)} ready). Loopable beds, cues, and P2 Surge have <code>loop</code> enabled.</div>
  {"".join(sections_html)}
</body>
</html>
"""
    out_path = AUDIO_DIR / "audition.html"
    out_path.write_text(doc, encoding="utf-8")
    return out_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate Ashmere Act I audio assets via Lyria 3.5 / Lyria 3 Clip")
    parser.add_argument("--list", action="store_true", help="List parsed tracks and exit")
    parser.add_argument("--emit-js-only", action="store_true", help="Regenerate src/00-config/03-audio-tracks.js from prompt sheets and exit")
    parser.add_argument("--only", nargs="+", help="Generate only specific asset IDs (e.g. bed-lantern-square)")
    parser.add_argument("--category", choices=["beds", "cues", "setpieces", "stingers"], help="Filter by category")
    parser.add_argument("--workers", type=int, default=3, help="Concurrent API requests (default: 3)")
    parser.add_argument("--no-images", action="store_true", help="Skip optional .webp image-to-music hooks")
    parser.add_argument("--force", action="store_true", help="Regenerate even if raw file already exists")
    args = parser.parse_args()

    tracks = parse_prompt_sheets()

    if args.emit_js_only:
        js_path = write_tracks_js(tracks)
        print(f"Emitted {js_path} ({len(tracks)} tracks)")
        return

    if args.list:
        for t in tracks:
            img = t.image_rel or "text-only"
            loop_s = "loop" if t.loopable else "once"
            print(f"#{t.index:02d} [{t.category:9s}] {t.asset_id:28s} | {t.model:20s} | {loop_s:4s} | {img}")
        return

    selected = tracks
    if args.only:
        want = set(args.only)
        selected = [t for t in selected if t.asset_id in want]
    if args.category:
        selected = [t for t in selected if t.category == args.category]

    if not selected:
        raise SystemExit("No matching tracks selected.")

    api_key = load_api_key()
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    RAW_DIR.mkdir(parents=True, exist_ok=True)

    manifest_path = AUDIO_DIR / "manifest.json"
    existing_by_id: dict[str, dict] = {}
    if manifest_path.exists():
        for rec in json.loads(manifest_path.read_text(encoding="utf-8")):
            existing_by_id[rec["asset_id"]] = rec

    tracks_by_id = {t.asset_id: t for t in tracks}

    def run_task(track: TrackSpec) -> dict:
        return generate_one(
            api_key=api_key,
            track=track,
            use_images=not args.no_images,
            force=args.force,
        )

    with concurrent.futures.ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
        futures = [pool.submit(run_task, t) for t in selected]
        for fut in concurrent.futures.as_completed(futures):
            rec = fut.result()
            existing_by_id[rec["asset_id"]] = rec
            # Persist incrementally so progress is never lost
            ordered = [existing_by_id[t.asset_id] for t in tracks if t.asset_id in existing_by_id]
            manifest_path.write_text(json.dumps(ordered, indent=2), encoding="utf-8")

    ordered = [existing_by_id[t.asset_id] for t in tracks if t.asset_id in existing_by_id]
    manifest_path.write_text(json.dumps(ordered, indent=2), encoding="utf-8")
    audition_path = write_audition_html(ordered, tracks_by_id)
    tracks_js_path = write_tracks_js(tracks)

    ok_cnt = sum(1 for r in ordered if r["status"] in ("ok", "cached"))
    fail_cnt = sum(1 for r in ordered if r["status"] == "failed")
    warn_cnt = sum(1 for r in ordered if r.get("qa_warning"))
    print(f"\nSummary: {ok_cnt} ready, {fail_cnt} failed, {warn_cnt} QA warnings.")
    print(f"Manifest: {manifest_path}")
    print(f"Audition: {audition_path}")
    print(f"TracksJS: {tracks_js_path}")
    if fail_cnt > 0:
        sys.exit(1)


if __name__ == "__main__":
    main()
