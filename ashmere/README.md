# Ashmere — Standalone SugarCube 2 Interactive Fiction

Built on **SugarCube 2 (v2.37.3)** + **multi-file Twee 3** + **Tweego**, designed mobile-first for iPhone Safari (`390×844`) with **Variant A — Book & Drawer** UI.

## Quick Start

```bash
# Lint src/, run JS + Python test suites, and compile dist/index.html
./build.sh

# Build and serve over Local / LAN / Tailscale for iPhone Safari
./serve.sh

# Run JS and Python test suites directly
node --test *.test.mjs
python3 -m unittest discover -s music-prompts -p "test_*.py"
```

## Directory Layout

- `src/00-config/` — `StoryData`, `StoryInit`, and Tweego-ordered JS modules: `01-domain.js` (registries, progression, checks, mutators) → `02-region-map.js` (SVG + inspector) → `03-audio-tracks.js` (generated manifest) → `04-audio-resolver.js` (pure soundscape rules + HUD model) → `05-audio-adapter.js` (Web Audio / iOS Safari playback).
  - **Testing note:** Pure `src/00-config/*.js` files run inside SugarCube's closure (`setup`, `State`) and inherit `"type": "module"` from the parent repo's `package.json`; load them in Node tests via `test-harness.mjs` rather than `require()`.
- `src/01-styles/` — Dark bookish Variant A stylesheet (Sheet drawer, SVG map, artwork banners, lightbox).
- `src/02-ui/` — `HudTop` (5-block Sheet), `HudBottom`, `RegionMap`, and reusable art/UI widgets (`<<plate>>`, `<<districtBanner>>`, `<<npcChip>>`, `<<mapTrigger>>`, `<<backupNudge>>`).
- `src/03-passages/` — Narrative `.twee` passages (Prologue + Act I) and prose widgets (`<<checkTag>>`, `<<hubStorylets>>`, `<<ctag>>`, `<<They>>`, `<<vb>>`).
- `art-prompts/` & `music-prompts/` — Prompt sheets and `generate_audio.py` (`--emit-js-only` regenerates `src/00-config/03-audio-tracks.js`).
- `assets/` — Art (`art/plates/`, `art/districts/`, `art/portraits/`) and audio (`audio/web/*/*.m4a`); symlinked into `dist/assets` automatically. Missing images hide silently.

## Blueprint & Authoring Rules

- Glossary: `docs/GLOSSARY.md`
- Specification: `../.scratch/long-form-adventure/spec.md`
- Campaign Bible: `../.scratch/long-form-adventure/campaign-bible.md`
- Twee/SugarCube rules: `../.agents/rules/twee-sugarcube.md`
- **Twee 3 Language Tools**: Treat VS Code's visual story map strictly as a **read-only visualizer**.
