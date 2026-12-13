# Act II asset and audio prompt pack

> **Status**: Locked for [Book 2 Act II Handoff Spec](../../book2/act2-handoff-spec.md).
> **Scope**: Ready-to-paste Nano Banana art prompts (4 portraits, 2 standees) and Lyria audio prompt specs (7 tracks) for every net-new Act II asset. Matched verbatim to the [Book 2 style bible](../../../art-prompts/book2/01-style-bible.md), the [Book 2 sonic bible](../../../music-prompts/book2/01-sonic-style-bible.md), and `prep-sprites.mjs` conventions.

---

## 1. Already exists — don't regenerate

**Art (`assets/art/wyrmtithe/`)**:
- From `art-prompts/book2/02-anchor-and-cast.md`: `plates/title-wyrmtithe.webp`, `portraits/wren-ashby.webp`, `portraits/grey-knight.webp`, `units/wren-ashby.webp`, `units/brass-falcon.webp`, `units/chaff-devil.webp`, `units/grey-knight.webp` (boss size).
- From Act I (`book2-act1-wayfinder/issues/08-asset-pack-draft.md`): `portraits/edric-gaunt.webp`, `portraits/ysolde-ambry.webp`, `units/hedge-brethren-scout.webp`.
- Carried over from Ashmere: `units/surveyor.webp`, `units/nessa-kestrel.webp`, `portraits/nessa-kestrel.webp`, `units/wyrmling.webp`, `units/pier-mastiff.webp`.
- **Pip Ashby**: deliberately has no art (established precedent in style bible).

**Audio (`assets/audio/wyrmtithe/`)**:
- From `music-prompts/book2/02-first-batch.md`: `setpiece-wyrmtithe-title`, `bed-wyrms-breath`, `cue-wren-ashby`, `cue-grey-knight`.
- From Act I: `bed-wyrmsfoot`, `bed-greenwood`, `bed-tithe-stone-shrine`, `bed-old-harrow`.

---

## 2. New portrait prompts (4 speaking, non-combat NPCs)

Attach `ashmere/assets/art/wyrmtithe/portraits/wren-ashby.webp` as the portrait style reference for all four (following the bible's chain: title plate → Wren → every later portrait). All 4 are `1:1` (`512×512`).

### 2a. Baroness Aveline Thorne
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/aveline-thorne.webp`
- **Role**: Banner Council pragmatist, keeper of the tithe-ledgers at Gaunt's Keep. Composed, sharp-eyed, wears noble wool and ink-stained cuff lace; **no gold leaf** on her clothing (per the gold-is-debt rule — only the ledger clasp or distant parchment edge carries a faint trace, if any).

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. A noblewoman in her late forties with dark hair streaked with silver pinned neatly beneath a deep lapis-blue linen wimple, sharp assessing hazel eyes, high cheekbones, wearing a tailored dark-verdigris wool houppelande with fine white linen cuffs faintly smudged with sepia ink, clutching a closed leather-bound ledger tucked against her forearm. Guarded, intelligent expression, mouth set in quiet calculation, bearing the tired weight of someone keeping a terrible secret orderly.
```

### 2b. Lector Cassian Dray
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/cassian-dray.webp`
- **Role**: Ring Chapter hardliner who preaches a double tithe and drives the Act II Mid-Act Flashpoint at the Tithe-Stone. Fanatical true believer (does **not** know the dragon is dead); gaunt, severe, no gold leaf.

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. A gaunt, severe priest in his early forties with hollow cheeks, dark tonsured hair, intense fever-bright eyes set deep beneath heavy brows, wearing austere undyed-vellum and dark vermilion liturgical vestments with a rough pewter ring-pendant at his collar and no gold ornament at all. Leaning slightly forward in righteous certainty, jaw tight, as if delivering a sermon that brooks no dissent.
```

### 2c. Old Moll Tanner
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/old-moll-tanner.webp`
- **Role**: Hedge-Brethren pragmatist who runs the escape paths out of the Marches and anchors *The Uncounted Bushel* side quest. Weathered, warm-tough hedge-wife of the Greenwood edge.

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. A sturdy elder hedge-wife in her sixties with sun-browned lined skin, shrewd warm brown eyes, grey braids tucked under a faded ochre-and-verdigris headscarf, wearing a patched homespun wool shawl over a dark linen apron with dried herbs and twine tucked into her collar. Practical, unsentimental half-smile, steady gaze of someone who has smuggled people through the woods for thirty years without losing a single one.
```

### 2d. Ned Corrigan
- **Target file**: `ashmere/assets/art/wyrmtithe/portraits/ned-corrigan.webp`
- **Role**: Hedge-Brethren hardliner, father of a past named child; wants to burn the granaries and storm the Hill. Anchors *The Tilt-Yard Ledger* side quest and voices the commons' anger.

```text
Illuminated manuscript miniature bust portrait in sunlight, crisp sepia ink linework, flat egg-tempera colour on warm vellum, heraldic lapis blue, vermilion and verdigris palette, centered head-and-shoulders framing, outer edges fading into a deep umber vignette for seamless dark-mode blending, no text, no lettering, no watermark, no decorative border, no frame. A broad-shouldered smallholder in his late thirties with wind-roughened skin, unruly dark-brown hair, a short bristling beard, and angry grief-hardened grey eyes, wearing a heavy madder-red wool tunic with a worn leather jerkin and a rough hemp scarf. Jaw clenched, brow furrowed with stubborn resentment, carrying the taut posture of a grieving father ready to strike a match.
```

---

## 3. New standee prompts (2 combat-only enemies)

Save raw PNGs to `ashmere/art-raw/wyrmtithe/<slug>.png` and run `node battlefield/scripts/prep-sprites.mjs --book wyrmtithe`. Both are standard `512×512` standees using the bible's verbatim **Shared Unit Suffix**.

### 3a. Baronial Man-at-Arms (Human)
- **Target file**: `ashmere/art-raw/wyrmtithe/baronial-man-at-arms.png` → `assets/art/wyrmtithe/units/baronial-man-at-arms.webp`
- **Used in**: Back Paths skirmish (Gaunt's road patrol) and Tourney Prelims (lists retainers).

```text
Full-body character illustration of a disciplined medieval baronial man-at-arms in burnished steel sallet helm with raised visor, quilted gambeson, steel breastplate and gauntlets, wearing a vermilion-and-lapis heraldic surcoat with no gold leaf, gripping a poleaxe in a poised guard stance, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

### 3b. Lists Automaton (Brass Automaton)
- **Target file**: `ashmere/art-raw/wyrmtithe/lists-automaton.png` → `assets/art/wyrmtithe/units/lists-automaton.webp`
- **Used in**: Back Paths skirmish (clockwork hound/construct) and Tourney Prelims (Gaunt's clockwork tilt-yard sparring knight).

```text
Full-body character illustration of a hulking clockwork tourney sparring-construct built of riveted dull brass plates, exposed coiled mainsprings at the shoulders, articulated iron-and-brass joints, a visored jousting helm bolted directly to a barrel chest draped in a tattered lapis-blue pennant, wielding a blunted iron tourney lance and heater shield, dull tarnished brass rather than bright gold leaf, sunlit heraldic high-fantasy painterly game art with crisp sepia ink linework and flat tempera colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting with no dramatic directional shadows, NO cast floor shadow, NO ground plane, NO props or scenery, isolated cleanly on a solid flat #FFFFFF white background, crisp dark-outlined silhouette edges.
```

---

## 4. New audio prompts (7 tracks)

All 7 tracks follow the [Book 2 sonic style bible](../../../music-prompts/book2/01-sonic-style-bible.md) 4-slot grammar (Slot 1 Palette Prefix + Slot 1b Acoustic Space + Slot 2–3 Musical Detail + Slot 4 Strictly Instrumental Guard). Target model: `lyria-3.5` for beds/cues (`wav` → `ogg`), `lyria-3-clip-preview` for stingers.

> **Hub reuse note**: In Act II, Wyrmsfoot transforms into a tourney town and uses `bed-tourney-ground` (at low `pp` volume) rather than needing a second Wyrmsfoot hub bed; if Wyrmsfoot drops to Ashen after the ledgers are read out, it crossfades to `bed-wyrms-breath`.

| Asset ID | Folder | Space (Slot 1b) | Harmonic Home & Detail |
|---|---|---|---|
| `bed-gaunts-keep` | `beds/` | **Great hall** | D major over warm gamba consort drone, sparse natural horn fifths and faint gothic harp harmonics — gilded, echoing, stately, faintly oppressive (`pp`–`p`). |
| `bed-tourney-ground` | `beds/` | **Open air** | G Mixolydian sunlit gamba drone with distant natural horn calls and widely spaced bronze bells, a slight cool edge underneath — heraldic banners in open air, beatless (`pp`–`p`). |
| `bed-granary-mill` | `beds/` | **Open air** | G Lydian (raised 4th, C♯) — warm wooden drone with high harp harmonics and violin flageolet shimmer (the uncanny Gold sound), thinning slightly at the edges (`pp`–`p`). |
| `bed-pips-hideout` | `beds/` | **Open air** | Warm G major / G Mixolydian — quiet sheltered woodland air, soft long-breathed alto recorder (Wren's Trusting colour) over gentle gothic harp arpeggios, completely free of Lydian Gold shimmer (`pp`). |
| `cue-trial-of-two-knights` | `cues/` | **Open air** | Boss duel cue (`p`–`mf`, blooming to `f` without percussion): the Marches' natural-horn fifth in G Mixolydian pitted against the Grey Knight's low bowed contrabass three-note descent in D Phrygian; bright harmony audibly thinning whenever the contrabass enters. |
| `stinger-second-column` | `stingers/` | **Great hall** | Short 6–8s revelation stinger: gothic harp shimmer in G Lydian abruptly dropping a semitone into a hollow Nessa-oboe held note over a cold drone — the exact turn of the audit and Nessa's rhyme beat. |
| `stinger-flashpoint-second-naming` | `stingers/` | **Open air** | Short 6–8s tension stinger: two slow, widely spaced low bronze tithe-bells tolling over a dry, unresolved gamba fifth — Dread without drums. |
