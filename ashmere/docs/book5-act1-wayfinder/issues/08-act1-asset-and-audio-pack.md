# Draft Act I's asset and audio prompt pack (Books 1–3 pipeline)

- **Label**: `wayfinder:grilling`
- **Status**: Closed (Resolved 2026-12-15)
- **Map**: [Book 5 Act I (*The Weighing of Ashmere*) — Handoff Spec](../map.md)
- **Blocked by**:
  - [Design Act I's locations, storylets and side quests](05-act1-locations-storylets-and-side-quests.md)
  - [Lock Act I's pacing, reactivity and Flashpoint trigger](06-act1-pacing-reactivity-and-flashpoint.md)
  - [Design Act I's encounters and the Harbour Weigh-Engine boss](07-act1-encounters-and-weigh-engine.md)

## Question

Draft the complete Book 5 Act I Asset & Audio Prompt Pack, reusing existing Ashmere assets wherever they fit and adhering strictly to the **Books 1–3 combat art & animation pipeline**:
- **NB3 wraparound perspective battle arenas** (full-bleed enveloping backdrops, grounded shadows, no bounce, no ambient weather particles) for Act I's combat locations;
- **Crisp 1024px un-muddied standee sprites** (`prep-sprites.mjs --book book5`) for net-new Act I enemies/boss (**Assessor-Clerk**, **The Harbour Weigh-Engine**, etc.) and any missing companion/pet poses (e.g., **Pell Halyard**, **brass gull**);
- **Gemini Omni animated foe attack sprite sheets** for every net-new Act I foe and boss;
- **Narrative plates & character portraits** (net-new Chalk-Still / Surety-Post variants, **Chief Assessor Darrow Slate**, **Senior Clerk Veren Quill**, **Tamsin Rook**, **Garrick Fenner** — reusing Ashmere portraits/plates where appropriate);
- **Lyria audio prompts** for net-new Book 5 Act I music & stingers (reusing Ashmere ambience where appropriate).

## Resolution (2026-12-15)

Resolved in [the Book 5 build spec](../../book5/build-spec.md) §6: every slot ships with a stand-in; the net-new list is by file path, drop-in for plates/portraits/districts and a one-line swap for sprites, arenas and music.
