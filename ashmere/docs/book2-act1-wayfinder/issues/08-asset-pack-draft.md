# Act I asset and audio prompt pack (draft)

> **Status**: AFK research/drafting for [ticket 08](08-act1-asset-and-audio-pack.md). This is a **draft for human review**, not a locked spec — open questions are flagged, not decided.
> **Scope**: Art prompts (standee + portrait) for every new Act I unit/cast member, and a music/stinger mapping for Act I's beats. Matched to the [Book 2 style bible](../../../art-prompts/book2/01-style-bible.md), the [Book 2 sonic bible](../../../music-prompts/book2/01-sonic-style-bible.md), and `prep-sprites.mjs`'s conventions.

---

## 0. Naming note (flag, not a decision)

The existing Book 2 art/audio folders are keyed to the book slug `wyrmtithe` (`assets/art/wyrmtithe/`, `assets/audio/wyrmtithe/`, `art-raw/wyrmtithe/`), matching the style/sonic bibles. [Ticket 01](01-engine-and-data-audit.md) separately resolved that the **game-data** `bookId` for Act I should be `"book2"` (new `assets/data/book2.json`). These are two different IDs for two different purposes (art-folder slug vs. engine save/data key) and nothing here depends on them matching — but it's worth a human sanity check before `assets/data/book2.json` exists, since `prep-sprites.mjs --book <id>` resolves art folders by whatever slug you pass it. **This draft keeps using `wyrmtithe` for art/audio paths**, consistent with everything already generated.

---

## 1. Already exists — don't regenerate

**Art** (`assets/art/wyrmtithe/`):
- `portraits/wren-ashby.webp`, `portraits/grey-knight.webp`
- `units/wren-ashby.webp`, `units/brass-falcon.webp`, `units/grey-knight.webp` (boss size)
- `units/chaff-devil.webp`, `units/gilt-hare.webp` — **Act II/III pets, not Act I**; listed for completeness, not touched here.
- `plates/title-wyrmtithe.webp` (style anchor)
- Drafted prompts for all of the above already live in `art-prompts/book2/02-anchor-and-cast.md` — reuse that file, don't re-draft.

**Art carried over from Ashmere** (`assets/art/ashmere/units/`, `assets/art/portraits/`):
- `units/surveyor.webp` — the protagonist. **No new Surveyor art needed for Act I.**
- `units/nessa-kestrel.webp` + `portraits/nessa-kestrel.webp` — Nessa. **No new art needed.**
- `units/wyrmling.webp` — the wyrmling (no portrait exists, and it never needs one — it never speaks, per the bible). **No new art needed.**

**Audio** (`assets/audio/wyrmtithe/`):
- `setpieces/setpiece-wyrmtithe-title` — the Marches/Gold theme.
- `beds/bed-wyrms-breath` — Arrival/Stillness-bleeding-into-sunlight bed.
- `cues/cue-wren-ashby` — Wren's theme.
- `cues/cue-grey-knight` — the Bailiff's saga-wide motif.
- All four are drafted in `music-prompts/book2/02-first-batch.md`; `stingers/` is currently empty.

**Net new art needed for Act I**: Edric Gaunt (portrait), Ysolde Ambry (portrait), the Greyman of Old Harrow (boss standee), Hedge-Brethren Scout (standee), Harrow Grounds-keeper (standee), and — open question below — Woodland Cur and the Ashby parents.

---

## 2. Portrait vs. standee: which cast members need which

Reading the existing pattern (Wren = portrait **and** standee because she's a speaking recruit; the falcon = standee only, no portrait, because pets never get one; Nessa = portrait **and** standee, carried-over Witness; Grey Knight = portrait **and** standee because he's a speaking, on-screen boss-tier antagonist):

- **Portrait + no combat appearance** → Gaunt, Ambry. Both are named, speaking NPCs the Surveyor talks to face-to-face, but neither fights.
- **Standee only, no portrait** → the Greyman, Hedge-Brethren Scout, Harrow Grounds-keeper, Woodland Cur. These are combat-only; none of them get face-to-face dialogue scenes (mob/boss enemies follow Ashmere's existing convention — e.g. `curfew-warden`, `dock-enforcer` have units but no portraits).
- **Neither** → the Ashby parents (open question, see §5) and Pip Ashby (explicitly ruled out already in the style bible: "Pip Ashby deliberately has no art... the prose carries her").

---

## 3. New portrait prompts

### 3a. Lord Marshal Edric Gaunt
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/edric-gaunt.webp`
- **Aspect ratio**: `1:1`
- **Consistency note**: Attach `wren-ashby.webp` as the portrait style reference (per the bible's chain: title plate → Wren → every later portrait).
- **Why this framing**: Gaunt is the Banner Council baron who publicly hands the Surveyor the hunt, rigs the Tithe-Stone, and backs the Grey Knight — composed and commanding on the surface, with something calculating underneath. He is never shown aged or in combat in Act I (the forty-years-aged Gaunt is Act III).

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. A lord marshal in his fifties with iron-grey hair and a close-cropped beard, a weathered, authoritative face, pale watchful eyes that give nothing away, wearing a heavy vermilion-and-lapis heraldic mantle with a baron's chain of office over burnished plate pauldrons. Composed, commanding half-smile that doesn't reach his eyes, as if he has already decided how this conversation ends.
```

### 3b. Mother Ysolde Ambry
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/ysolde-ambry.webp`
- **Aspect ratio**: `1:1`
- **Consistency note**: Attach `wren-ashby.webp` as the portrait style reference.
- **Why this framing**: Ambry is the Ring Chapter's Keeper of the Tithe-Stone — a true believer who doesn't know the dragon is a staging, and the one who first says the last naming was "barely four harvests past." Devout and earnest, not sinister; her unease is about the anomaly, not complicity. Per the style bible's gold-leaf rule ("gold is the debt"), she should **not** be gilded — she's untouched by the hoard-magic, only its paperwork.

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. An elder priestess of the Ring Chapter in her sixties, silver hair bound under a plain verdigris-green chapel coif, a lined, kindly, devout face, a small stone tithe-roll tablet held against her chest, a simple vermilion-trimmed vestment with no gold ornament at all. Earnest and troubled, a faint worried crease at her brow, as if a sum she just did isn't adding up the way it should.
```

---

## 4. New standee prompts

All four share the bible's exact **Shared Unit Suffix** — included in full in each prompt below so each is genuinely paste-ready.

### 4a. The Greyman of Old Harrow (boss)
- **Target file**: `ashmere/art-raw/wyrmtithe/greyman.png` → `assets/art/wyrmtithe/units/greyman.webp`
- **Size**: Boss (`768×768`) — run with `--boss greyman` (same manual-override pattern as `grey-knight`, since there's no `wyrmtithe.json`/`book2.json` with `encounter.isBoss` data yet).
- **Source facts**: Glossary — "a Harvest-Born colossus of ash-pale wheat risen from the first fields to grey, fought under Chaff-Gale." Two-phase Reseeding boss (ticket 07); the rot made visible.

```text
Full-body character illustration of a towering colossus built entirely of ash-pale sheaves of wheat and dried husks bound into a vaguely humanoid shape, twice the height of a person, its straw body shot through with dull pewter-grey tarnish instead of gold leaf, a hollow woven head with no face save two deep gaps of shadow, chaff and loose grain drifting from its joints, gnarled wheat-sheaf limbs ending in sharp broken stalks, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

> Keep this **pewter-grey, not gold**: per the style bible, gold leaf means "touched by the Hoard's drained years," and the Greyman is the tarnish, not the harvest. Pale/wispy chaff risks the same cutout problem as the chaff-devil — add "denser, more opaque straw" if the flood-fill eats the edges.

### 4b. Hedge-Brethren Scout
- **Target file**: `ashmere/art-raw/wyrmtithe/hedge-brethren-scout.png` → `assets/art/wyrmtithe/units/hedge-brethren-scout.webp`
- **Size**: Standard (`512×512`)
- **Source facts**: Human family; Hedge-Brethren faction (poachers, smallholders, families of past named children); fought on the path into the Greenwood, defending the Ashby family's escape route; locals resenting the hunt, not professional soldiers.

```text
Full-body character illustration of a rough-dressed smallholder-turned-scout in his thirties, weathered and resentful, a patched canvas-and-leather hunting coat in muted verdigris and ochre tones, a wide-brimmed hood shadowing a wary scowl, a plain yew hunting bow drawn and a short woodsman's billhook at the belt, stance braced and defensive rather than soldierly, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

### 4c. Harrow Grounds-keeper
- **Target file**: `ashmere/art-raw/wyrmtithe/harrow-grounds-keeper.png` → `assets/art/wyrmtithe/units/harrow-grounds-keeper.webp`
- **Size**: Standard (`512×512`)
- **Source facts**: "Lesser Harvest-Born," guards the Old Harrow Manor approach, fought immediately before the Greyman on the same visit; one gets a cut-down (single-revive) Reseeding — a small-scale preview of the boss's trick. Should read as a smaller, more ragged cousin of the Greyman, not a palette-swap of the same asset.

```text
Full-body character illustration of a stooped, man-sized figure woven from dried ash-pale wheat-stalks and burlap sacking over a roughly humanoid frame, patched with faded harvest-worker's canvas and a battered wide straw hat, a rusted bill-hook or hay-rake held low in a guarding stance, a few loose grains and chaff drifting from a tear at one shoulder, a dull pewter tarnish bleeding through the straw at the joints, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

### 4d. Woodland Cur — drafted, but see open question in §5
- **Target file**: `ashmere/art-raw/wyrmtithe/woodland-cur.png` → `assets/art/wyrmtithe/units/woodland-cur.webp`
- **Size**: Standard (`512×512`)
- **Source facts**: Beast family; "a couple of spooked woodland beasts" alongside the Hedge-Brethren Scouts in the hunt skirmish, defending the family's escape route.

```text
Full-body character illustration of a lean, scruffy woodland hunting dog with a rough grey-brown coat, ribs faintly visible, ears pinned back and hackles raised, bared teeth, a frayed rope collar trailing a broken lead, a spooked, cornered posture rather than a confident predator's, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

---

## 5. Open questions (not decided here)

1. **Woodland Cur — new asset or reuse?** Ashmere already has at least one canine-type beast unit (`assets/art/ashmere/units/pier-mastiff.webp`). It's a cross-book reuse (Ashmere art in a Book 2 encounter), which the style bible doesn't address either way. A prompt is drafted above in case the answer is "draw it fresh," but whether that's worth it for a minor, low-rank hunt-skirmish mob (vs. just reskinning/reusing `pier-mastiff` in the encounter data) is a product call, not a design fact.
2. **The Ashby parents — art at all?** They appear once, in the stocks, at the Flashpoint — a scene the bible explicitly says shows "no harm." Pip Ashby, who is in the same kind of at-risk-family scene, **deliberately has no art** per the style bible ("she's never on-screen in danger, so the prose carries her"). The parents look like the same case, but they aren't named individuals in any ticket or the bible (no names given, unlike Pip or Wren), which makes them hard to prompt even if the answer is "yes, draw them." No prompt is drafted pending a decision on whether this scene follows Pip's no-art precedent.
3. **Gaunt/Ambry leitmotifs**: the sonic bible's cast-leitmotif table has an explicit "Factions and barons… *To be set by the local systems ticket*" placeholder. Gaunt and Ambry fall under that placeholder, so no cue is proposed for either of them below — only ambience/stinger coverage at the scenes they appear in.

---

## 6. Music and stinger mapping for Act I

Act I's locations/beats (tickets 05–07) against the sonic bible's acoustic-space and naming conventions. "Covered" = already in the first batch; everything else is a new, undrafted track — this section only maps *need*, it doesn't write prompts (that's its own pass, once the above is confirmed).

| Beat / location (source ticket) | Acoustic space | Coverage |
|---|---|---|
| Arrival at the Scorched Ring, walking out of the Breath (06) | Stillness → Open air | **Covered** — `bed-wyrms-breath` (Stillness bleeding into sunlight) + `setpiece-wyrmtithe-title` for the Marches/Gold theme. |
| Wyrmsfoot hub, festival-day flavour (05, 06) | Open air | **New** — no hub ambience bed exists yet. Needs a `bed-wyrmsfoot` (bright, G Mixolydian, open air) at minimum. |
| Wyrmsfoot hub, soured after the Flashpoint (05, 06 — "two-stage hub text") | Open air | **Open question** — the sonic bible describes "Greying" as the same Lydian shimmer detuned/low-passed, which suggests one bed with a mood shift rather than two files, but that's an audio-engineering call (how `soundService.js` would crossfade it), not settled by any ticket. Flagging rather than drafting a second track. |
| Greenwood: hunt skirmish, Wren's ambush, *Old Debts* side quest (05, 07) | Open air (woodland) | **New** — needs a `bed-greenwood`. Wren's own theme (`cue-wren-ashby`) is already covered and should layer in during her ambush; the hunt skirmish and the side quest have no existing cue and would just run on the location bed, matching Ashmere's convention of not having dedicated "combat" tracks. |
| Tithe-Stone Shrine: the anomaly scene, *The Keeper's Doubt* side quest (05, 06) | Great hall (chapel) | **New** — needs a `bed-tithe-stone-shrine`. |
| Old Harrow Manor: Grounds-keeper skirmish, the Greyman fight (07) | Open air, greying | **New** — needs a `bed-old-harrow` (Chaff-Gale-flavoured, i.e. the Lydian Gold shimmer partway detuned toward Greying) and, matching the Grey Knight's precedent of a dedicated boss cue, a `cue-greyman`. The phase-split Reseeding telegraph (07: "a dedicated telegraph line/animation, so it reads as a boss mechanic") strongly suggests a short `stinger-greyman-reseed` for that moment, parallel to Ashmere's `stinger-dread-reveal`/`stinger-overpressure`. |
| Flashpoint: the Ashby parents in the stocks (06) | Open air | **New** — a narrative stinger, e.g. `stinger-flashpoint-stocks`, parallel to Ashmere's `stinger-pillar-weight` (used for a Pillar-Choice-adjacent beat). |
| Grey fields choice (burn/keep/bless), immediately after the Greyman (06) | Open air, greying | **Open question** — happens with no hub return, directly off the boss fight; whether it needs its own stinger or just continues `bed-old-harrow`/`cue-greyman` into the choice screen is an audio-pacing call, not specified by any ticket. |
| Bottleneck: Tithe Day, the Grey Knight emerges, Gaunt kneels (06) | Great hall | **Covered** — `cue-grey-knight` is explicitly built for this ("the Bailiff's motif, used in every Book"). |
| Act II title card (06, map.md) | — | **Out of scope** — the wayfinder map explicitly puts Act II–IV content out of scope for this pass. |

**Summary of new audio needed**: `bed-wyrmsfoot`, `bed-greenwood`, `bed-tithe-stone-shrine`, `bed-old-harrow`, `cue-greyman`, `stinger-greyman-reseed`, `stinger-flashpoint-stocks` — 7 new tracks, plus the two open questions above (hub souring variant; fields-choice transition) that should be resolved before those are prompted out in full Lyria-prompt form.
