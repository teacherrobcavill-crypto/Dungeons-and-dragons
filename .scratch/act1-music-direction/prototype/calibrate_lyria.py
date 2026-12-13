#!/usr/bin/env python3
"""
PROTOTYPE (THROWAWAY) — Ashmere Act I Lyria Prompt Calibration Runner (Round 3)
Ticket: 06-prototype-lyria-35-prompt-calibration.md

Round 3 Refinements (based on Round 2 audition):
- r2-03-vane-stillness-cue PASSED (kept as benchmark in audition.html).
- r3-01-lantern-square-bed: Adds lush, continuous evolving harmonic chord
  clouds (slow suspended D Dorian voicings, layered warm polyphonic pads) so
  the solo muted violin is cradled inside rich harmony, never exposed/naked.
- r3-02-maren-audit-cue: Kills kick/hi-hat/808 drum-kit drift completely.
  Tests lush dark D-minor harmonic pads + ultra-minimal, soft synthesized
  modular tonal ticks (zero kick, zero hi-hats, zero snare, zero 808s) with
  muted French horn blended smoothly inside the chord bed.
"""

from __future__ import annotations

import argparse
import base64
import html
import json
import os
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
PROTO_DIR = Path(__file__).resolve().parent
OUT_DIR = PROTO_DIR / "out"

SLOT_1_PREFIX = (
    "Beatless ambient drone and dark chamber music, distant and deeply "
    "reverberant, built on slowly evolving misty harmonic clouds, warm "
    "drifting modal chords, and shifting spectral overtones, with sparse "
    "solo acoustic instruments far back in the mix, washed in long "
    "atmospheric reverb and dissolved inside the harmonic haze — never "
    "close-miked, never dry, never upfront."
)

SPACE_INTIMATE = (
    "Acoustic space: distant, misty stone-and-timber hall with deep atmospheric "
    "reverb, recessed far-field perspective, and soft high-frequency roll-off "
    "so every element sits gently in the background."
)

SPACE_CAVERNOUS = (
    "Acoustic space: vast, distant cavernous stone cathedral reverberation "
    "with immense ghostly decay tails, everything wet, hollow, and recessed "
    "in the far distance."
)

SLOT_4_BEATLESS = (
    "Strictly beatless, unmeasured, free-time ambient drone with continuous "
    "unbroken sustain. No drums, no percussion, no beat, no rhythm section. "
    "Instrumental only, no vocals, no singing, no lyrics, no spoken words."
)

SLOT_4_MINIMAL_SYNTH_PERC = (
    "For subtle rhythm, use only ultra-quiet, simple, soft synthesized "
    "modular blips or muted filtered analog clicks. Strictly zero drum kit, "
    "zero kick drum, zero snare, zero hi-hats, zero cymbals, zero 808s, "
    "zero folk music, zero epic brass. Instrumental only, no vocals, "
    "no singing, no lyrics, no spoken words."
)

CASES = [
    {
        "id": "r3-01-lantern-square-bed",
        "title": "R3: Lantern Square — Lush Harmonic Evolving Ambient Bed (D Dorian)",
        "lane": "Rich Polyphonic D Dorian Chord Clouds + Reverb-Blended Muted Violin",
        "slot1": SLOT_1_PREFIX,
        "space": SPACE_INTIMATE,
        "body": (
            "In D Dorian, warm contemplative dusk mood (pp to p). Rich, "
            "enveloping harmonic content: slow-breathing layered analog synth "
            "pads and warm low string-pad chords drifting smoothly through "
            "lush suspended modal voicings (Dm9, G/D, Am7/D, Cmaj7/D) with "
            "evolving filter sweeps and shimmering overtones. A gentle, "
            "reverb-washed solo muted violin melts inside the chordal clouds "
            "with slow, lyrical harmonic tones — always supported by full, "
            "warm sustained chords, never playing exposed or alone."
        ),
        "slot4": SLOT_4_BEATLESS,
        "checks": [
            "Rich, lush harmonic content (warm evolving chords, NOT thin/empty)",
            "Solo muted violin is softly blended INSIDE the chords, never exposed on its own",
            "Purely beatless — zero kick, zero hi-hats, zero drum kit",
            "Moody, evolving Eno-like atmosphere with real timbral movement",
        ],
    },
    {
        "id": "r7-02-maren-audit-cue",
        "title": "R7: Maren Voss / Guild Audit — Beatless Ambient Drone & Dark Chamber Music (Far-Field)",
        "lane": "Beatless Ambient Drone + Dark Chamber Bowed Strings + Far-Distant Muted Horn",
        "slot1": SLOT_1_PREFIX,
        "space": SPACE_INTIMATE,
        "body": (
            "Somber, ominous, brooding D minor from the very first second, "
            "quiet recessed background atmosphere (pp to p). Deep, far-away "
            "sustained harmonic bed of distant bowed cello and contrabass "
            "drones layered with dark misty ambient pad chords, slowly "
            "drifting through melancholic minor and suspended voicings. A "
            "lonely, far-distant muted French horn swells faintly from deep "
            "inside the mist and long reverb tails, playing slow, mournful "
            "fragments that dissolve completely into the dark atmospheric distance."
        ),
        "slot4": SLOT_4_BEATLESS,
        "checks": [
            "ZERO drums / ZERO electronic beats",
            "Distant, deeply reverberant, recessed far-field depth",
            "Dark and brooding D minor from second 0",
            "Rich harmonic ambient + chamber depth",
        ],
    },
]


def load_api_key() -> str:
    for env_name in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        val = os.environ.get(env_name, "").strip()
        if val:
            return val

    for env_file in (ROOT / ".env.local", ROOT / ".env"):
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


def call_lyria(api_key: str, model: str, prompt: str, wav: bool) -> dict:
    url = "https://generativelanguage.googleapis.com/v1beta/interactions"
    payload: dict = {"model": model, "input": prompt}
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
        with urllib.request.urlopen(req, timeout=240) as resp:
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


def write_audition_html(results: list[dict], model: str) -> Path:
    cards = []
    for r in results:
        checks_html = "".join(
            f'<li><label><input type="checkbox"> {html.escape(c)}</label></li>'
            for c in r["checks"]
        )
        audio_tag = (
            f'<audio controls loop preload="metadata" src="{html.escape(r["rel_audio"])}" '
            f'style="width:100%;margin:12px 0;"></audio>'
            if r.get("rel_audio")
            else '<p style="color:#f87171;">No audio generated.</p>'
        )
        out_text = r.get("output_text") or "(empty)"
        err_html = f'<pre class="err">{html.escape(r["error"])}</pre>' if r.get("error") else ""
        badge = '<span class="badge">PASSED BENCHMARK</span>' if r.get("passed") else ""
        cards.append(
            f"""
            <section class="card">
              <div class="eyebrow">{html.escape(r["id"])} · {html.escape(r["lane"])} {badge}</div>
              <h2>{html.escape(r["title"])}</h2>
              {audio_tag}
              {err_html}
              <details open>
                <summary>Audition Checklist</summary>
                <ul class="checks">{checks_html}</ul>
              </details>
              <details open>
                <summary>Lyria <code>output_text</code></summary>
                <pre>{html.escape(out_text)}</pre>
              </details>
              <details>
                <summary>Full Verbatim Prompt Sent</summary>
                <pre>{html.escape(r["prompt"])}</pre>
              </details>
            </section>
            """
        )

    doc = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Ashmere Act I — Lyria Prompt Calibration Round 3 ({html.escape(model)})</title>
  <style>
    :root {{ color-scheme: dark; }}
    body {{
      font-family: system-ui, -apple-system, sans-serif;
      background: #111318; color: #e6e2d8;
      max-width: 920px; margin: 32px auto; padding: 0 20px 64px;
      line-height: 1.5;
    }}
    h1 {{ font-size: 1.5rem; margin-bottom: 4px; color: #f2c97d; }}
    .meta {{ color: #9ca3af; font-size: 0.9rem; margin-bottom: 24px; }}
    .card {{
      background: #191d26; border: 1px solid #2b3140; border-radius: 10px;
      padding: 18px 20px; margin-bottom: 20px;
    }}
    .eyebrow {{ font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.06em; color: #c7a463; }}
    .badge {{
      display: inline-block; margin-left: 8px; padding: 1px 6px;
      background: #14532d; color: #86efac; border-radius: 4px; font-weight: 600;
    }}
    h2 {{ font-size: 1.15rem; margin: 4px 0 6px; }}
    details {{ margin-top: 10px; }}
    summary {{ cursor: pointer; color: #cbd5e1; font-weight: 600; font-size: 0.9rem; }}
    pre {{
      background: #0e1015; border: 1px solid #262b38; border-radius: 6px;
      padding: 10px 12px; white-space: pre-wrap; font-size: 0.85rem; color: #d6d3cd;
    }}
    pre.err {{ border-color: #7f1d1d; color: #fca5a5; }}
    ul.checks {{ list-style: none; padding-left: 0; margin: 8px 0 0; }}
    ul.checks li {{ margin: 4px 0; font-size: 0.92rem; }}
  </style>
</head>
<body>
  <h1>Ashmere Act I — Lyria Prompt Calibration (Round 3)</h1>
  <div class="meta">Model: <strong>{html.escape(model)}</strong> · Rich polyphonic modal chords + zero kick/hi-hat/808s · <code>r2-03</code> kept as passed Stillness benchmark.</div>
  {''.join(cards)}
</body>
</html>
"""
    out_path = PROTO_DIR / "audition.html"
    out_path.write_text(doc, encoding="utf-8")
    return out_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Ashmere Lyria prompt calibration runner (Round 3)")
    parser.add_argument("--model", default="lyria-3-clip-preview", help="lyria-3-clip-preview or lyria-3.5")
    parser.add_argument("--wav", action="store_true", help="Request audio/wav (lyria-3.5 only)")
    parser.add_argument("--only", help="Run only a single case id")
    args = parser.parse_args()

    api_key = load_api_key()
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    selected = [c for c in CASES if not args.only or c["id"] == args.only]
    if not selected:
        raise SystemExit(f"Unknown --only id: {args.only}")

    meta_path = OUT_DIR / "results-r3.json"
    existing: dict[str, dict] = {}
    if meta_path.exists():
        for item in json.loads(meta_path.read_text(encoding="utf-8")):
            existing[item["id"]] = item

    for case in selected:
        full_prompt = f"{case['slot1']} {case['space']} {case['body']} {case['slot4']}"
        print(f"\n==> Generating [{case['id']}] on {args.model} ...", flush=True)
        record = {
            "id": case["id"],
            "title": case["title"],
            "lane": case["lane"],
            "checks": case["checks"],
            "prompt": full_prompt,
            "model": args.model,
            "rel_audio": None,
            "output_text": "",
            "error": None,
        }
        try:
            resp = call_lyria(api_key, args.model, full_prompt, wav=args.wav)
            audio_bytes, mime_type, out_text = extract_outputs(resp)
            record["output_text"] = out_text
            if audio_bytes:
                ext = "wav" if "wav" in mime_type else "mp3"
                audio_file = OUT_DIR / f"{case['id']}.{ext}"
                audio_file.write_bytes(audio_bytes)
                record["rel_audio"] = f"out/{audio_file.name}"
                print(f"    Saved: {audio_file} ({len(audio_bytes):,} bytes, {mime_type})")
            else:
                record["error"] = f"No audio payload returned. Raw keys: {list(resp.keys())}"
                print(f"    WARNING: {record['error']}")
            print(f"    output_text: {out_text or '(empty)'}")
        except Exception as exc:
            record["error"] = str(exc)
            print(f"    ERROR: {exc}")

        existing[case["id"]] = record

    ordered = [existing[c["id"]] for c in CASES if c["id"] in existing]

    # Include passed r2-03 benchmark at bottom for side-by-side comparison
    r2_meta = OUT_DIR / "results-r2.json"
    if r2_meta.exists():
        for item in json.loads(r2_meta.read_text(encoding="utf-8")):
            if item["id"] == "r2-03-vane-stillness-cue":
                item["passed"] = True
                ordered.append(item)

    meta_path.write_text(json.dumps(ordered, indent=2), encoding="utf-8")
    html_path = write_audition_html(ordered, args.model)
    print(f"\nDone! Audition player written to:\n  {html_path}")


if __name__ == "__main__":
    main()
