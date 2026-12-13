# Workspace Navigation

- **Active project**: `ashmere/` — SugarCube 2 interactive fiction + Three.js 2.5D battlefield (`ashmere/battlefield/`). The root React app (`src/`, `package.json`) is legacy; scope work to `ashmere/` unless asked otherwise.
- **Domain glossary**: Read `ashmere/docs/GLOSSARY.md` for canonical Ashmere lore, cast, factions, and mechanics terms.
- **Act specs & roadmaps**: Check `ashmere/docs/` (`act2-handoff-spec.md`, `acts-1-4-encounter-roadmap.md`, `combat-spec-v1-handoff.md`) before planning or implementing Act work.
- **Verification gate**: Run `(cd ashmere && ./build.sh)` — executes `validate-data.mjs`, battlefield Vitest + Vite build, `lint-twee.mjs`, Node tests, Python audio tests, and `tweego`.
- **Narrative authoring rules**: Read `.agents/rules/twee-sugarcube.md` when editing `.twee` passages.
- **Asset pipelines**:
  - Standee sprites (`.png`/`.jpg` → transparent WebP): `cd ashmere && node battlefield/scripts/prep-sprites.mjs --book ashmere`
  - Lyria music & stingers: `python3 ashmere/music-prompts/generate_audio.py --only <asset-id>`
- **Local playtest & deploy**: `./ashmere/serve.sh` (LAN iPhone preview), `./ashmere/deploy.sh` (GitHub Pages).
