# The Tethered Isles — Nano Banana Style Bible (Book 4, 01)

> **Purpose**: Master visual anchor for Book 4 (*The Tethered Isles*). All static assets are generated via Nano Banana 3 (`image-generator`) and prepped to the **Books 1–3 & 5 combat art and presentation pipeline** (`book4` art slug).

---

## Visual Direction

**The core idea**: Ashmere was charcoal ink in the dark. The Marches were an illuminated manuscript in sunlight. Thornwinter was a nocturnal silverpoint winter miniature. **The Tethered Isles** is a **sunlit maritime chart-plate & nautical engraving-gouache**: crisp India-ink linework and matte mineral gouache — blazing noon sky-cerulean, sun-bleached airship timber, burnished brass rigging, and colossal iron master-chains dripping black seawater down through an endless cloud-sea into a blue-twilight drowned kingdom.

- **Palette**:
  1. **Topside Sky & Timber (The Raised)**: Blazing noon cerulean (`#3d7ea6` / `#8cc3de`), sun-bleached oak and weathered canvas (`#dfd2b8`), burnished **nautical brass** (`#c9963b`), iron-chain charcoal (`#2b313a`), and pale-gold **Skylight** phials (`#f7e29a`).
  2. **The Becalm (Stillness)**: Sound-dead, windless chalk-white cloud-bank (`#e4e8ec`) where flags and sails hang limp and colour drains pale.
  3. **Caldra & The Undercloud (Below)**: Deep abyssal twilight indigo (`#11223b` / `#1f3f66`), wet dark basalt, black seawater sheen, and warm amber-gold **Caldran lanterns** (`#f0a83a`) that stay lit below the clouds.
- **Never**: Glossy 3D/CG sheen, photorealism, text, lettering, watermarks, decorative borders, frames, or white sticker die-cut outlines around standees.
- **Dark-UI blend rule (banners & plates)**: Outer edges and bottom fall into a deep abyssal-navy vignette (`#0b131e`) so every banner and plate blends seamlessly into the dark reader without a hard edge.

---

## Shared Prompts

### Shared Banner & Plate Style Prefix (16:9, `1280×720` WebP)

> `Sunlit maritime high-fantasy chart-plate illustration, crisp India-ink linework and matte mineral gouache, blazing noon sky-cerulean, sun-bleached oak timber, burnished brass rigging, colossal iron anchor-chains over an endless white cloud-sea, grounded storybook illustration, 16:9 widescreen, outer edges and bottom fading softly into a deep abyssal-navy vignette for seamless dark-mode blending, strictly no text, no lettering, no watermark, no border, no frame.`

*(For Undercloud & Caldra scenes, swap the sky palette to `deep abyssal blue-twilight indigo below the cloud-sea, wet dark stone, warm amber-gold Caldran lanterns` while keeping the same ink-and-gouache style and `#0b131e` dark-UI vignette.)*

### Shared Wraparound Battle Arena Prefix (16:9, `1280×720` WebP, full-bleed, NO vignette)

> `High-fantasy 2.5D tactical battle arena backdrop, crisp India-ink linework and matte mineral gouache, low-angle wraparound one-point perspective looking across a wide flat foreground combat floor occupying the lower 40% of the frame so characters can stand cleanly on the left and right sides, enveloping architectural rails, chains, or rigging framing the left and right edges with a dramatic open central vista behind, full-bleed edge-to-edge composition with NO dark vignette, NO characters, NO creatures, NO UI, strictly no text, no lettering, no watermark, no border, no frame.`

### Shared Portrait Style Prefix (1:1, `512×512` WebP)

> `Painterly maritime high-fantasy character portrait, head and shoulders, crisp India-ink linework and matte mineral gouache, expressive lived-in face, soft moody nautical atmospheric background fading subtly at the edges, grounded storybook illustration, strictly no text, no lettering, no watermark, no border, no frame.`

### Shared Standee Unit Suffix (1:1, `1024×1024` transparent WebP via `prep-sprites.mjs --book book4 --size 1024`)

> `maritime high-fantasy painterly game art with crisp India-ink linework and matte mineral gouache colour, three-quarter combat-ready stance facing RIGHT, entire body and feet fully visible with slight breathing room at all edges, flat even studio lighting, NO cast floor shadow, NO ground plane, NO pedestal, NO white sticker border or die-cut outline, NO props or scenery, isolated directly on a solid flat #FFFFFF white background, crisp dark-inked outer silhouette edges.`

---

## Asset Pipeline & Folder Layout (`book4` slug)

Matches the Books 1–3 & 5 art pipeline (`ashmere/docs/book5-act1-wayfinder/issues/01-engine-and-art-pipeline-audit.md`):

- **District Banners** (`ashmere/assets/art/book4/districts/<slug>.webp`): `1280×720` WebP + state-reactive variants (`-listing.webp`, `-becalmed.webp`) generated using the base district banner as reference.
- **NPC Portraits** (`ashmere/assets/art/book4/portraits/<slug>.webp`): `512×512` WebP.
- **NB3 Wraparound Battle Arenas** (`ashmere/assets/art/book4/arenas/<slug>-battle.webp`): `1280×720` WebP, full-bleed, no vignette.
- **Standee Units** (`ashmere/art-raw/book4/<slug>.png` → `ashmere/assets/art/book4/units/<slug>.webp`): `1024×1024` transparent WebP via `node battlefield/scripts/prep-sprites.mjs --book book4 --size 1024`.
  - Companions & pets ship with **3 poses**: `<slug>.webp` (idle), `<slug>-attack.webp`, `<slug>-cast.webp`.
  - Bosses ship with `<slug>.webp` (idle) and optional Phase-2 / unmasked variants (`-phase2.webp` / `-unmasked.webp`). Gemini Omni `2048×2048` 4×4 attack sheets (`-attack-sheet.webp`) can be added once Act I–IV foe rosters are locked and `GEMINI_API_KEY` is configured.
- **Key-Beat Milestone Plates** (`ashmere/assets/art/book4/plates/<slug>.webp`): `1280×720` WebP.

---

## Core Asset Inventory (Book 4 Story Bible)

### 1. Districts & State Variants (`districts/`)
1. `chainhead.webp` (+ `chainhead-listing.webp`, `chainhead-becalmed.webp`) — Hub: ring of docks & markets around the top of the master chain
2. `gannet-reach.webp` (+ `gannet-reach-becalmed.webp`) — Listing outer isle, houses sliding toward the rail
3. `admiralty-yards.webp` — Sky-navy drydocks, brass cranes, moored cutters
4. `ballast-exchange.webp` — Sky-Guild vaults, glowing Skylight phial racks, locked lift-holds
5. `chain-wright-gantries.webp` — Suspended iron scaffolding and tension-winches gripping the master chain
6. `salvage-fleet.webp` — Commodore Crane's flagship *Long Reckoning* and chain-cutter vessels moored at the Chainhead
7. `undercloud.webp` — The descent down the weeping master chain beneath the cloud ceiling
8. `signal-loft.webp` — Hidden spoke: the Halyard family's timber lamp-room overlooking the cloud-sea
9. `master-anchor.webp` — Endgame node: the colossal iron root of the chain in lantern-lit blue-twilight Caldra

### 2. NPC Portraits (`portraits/`)
1. `pell-halyard.webp` — Wind-kin chain-climber with feathered crest, climbing harness, warm lantern glow
2. `maren-crane.webp` — Commodore Maren Crane: unvisored, openly charming Admiralty salvage officer in tailored naval coat & brass epaulettes
3. `hesketh-rowe.webp` — Admiral Hesketh Rowe: weathered, principled Admiralty pragmatist
4. `brannoc-stell.webp` — Captain-Commandant Brannoc Stell: hardline Admiralty officer
5. `odile-fairweather.webp` — Guild-Mistress Odile Fairweather: honest Sky-Guild ration-keeper
6. `silas-quell.webp` — Factor Silas Quell: shrewd, gilded Sky-Guild hoarder clutching a Skylight phial
7. `agathe-linn.webp` — Elder Wright Agathe Linn: grease-stained Chain-Wright matriarch who knows Caldra's secret
8. `tobin-rake.webp` — Bosun Tobin Rake: scarred hardline Chain-Wright bosun with chain-axe
9. `the-lamplighter.webp` — Centuries-old hooded seal-line Surveyor in Caldra holding a warm brass lantern
10. `ione.webp` — Caldran speaker of the heirs, wet-salt cloak, steady defiant gaze in blue-twilight lantern light

### 3. NB3 Wraparound Battle Arenas (`arenas/`)
1. `chainhead-pier-battle.webp` — Sun-bleached Chainhead harbour pier for the Act I dockside reckoning brawl
2. `gannet-reach-battle.webp` — Tilting timber pier of Gannet Reach, screaming iron chain descending into cloud-sea
3. `merrow-lark-battle.webp` — Deck of the becalmed guild hulk *Merrow Lark*, slack sails in chalk-white Becalm mist
4. `long-reckoning-battle.webp` — Quarterdeck of the flagship *Long Reckoning* in a roaring Squall-Line
5. `undercloud-chain-battle.webp` — Wide iron maintenance platform bolted around the weeping master chain in a Drag-Tide
6. `master-anchor-battle.webp` — Colossal sunken plaza around the Master-Anchor in lantern-lit blue-twilight Caldra
7. `master-anchor-surge-battle.webp` — Phase 2 / Cloud-Surge arena shift: churning cloud-sea pouring down over the Master-Anchor

### 4. Companion & Pet 3-Pose Standees (`units/`, `1024×1024` transparent WebP)
- `pell-halyard` (`pell-halyard.webp`, `pell-halyard-attack.webp`, `pell-halyard-cast.webp`) *(also used in Book 5)*
- `brass-gull` (`brass-gull.webp`, `brass-gull-attack.webp`, `brass-gull-cast.webp`) *(also used in Book 5)*
- `storm-kite` (`storm-kite.webp`, `storm-kite-attack.webp`, `storm-kite-cast.webp`)
- `cloud-ray` (`cloud-ray.webp`, `cloud-ray-attack.webp`, `cloud-ray-cast.webp`)

### 5. Act I Enemy & Boss Standees (`units/`, `1024×1024` transparent WebP)
- **Act I Regular Enemies**: `chain-crawler.webp`, `ballast-guard.webp`, `dock-brawler.webp`, `deck-gunner.webp`, `cargo-automaton.webp`, `drag-wrought-hauler.webp`
- **Bosses**:
  - `merrow-lark-hulk.webp` + `merrow-lark-hulk-phase2.webp` — Act I Boss: Drag-Wrought-seized Brass Rigging ship-automaton from the *Merrow Lark* (Phase 1 & Phase 2 swarmed with Drag-Wrought chains)
  - `commodore-maren-crane.webp` — Act II Boss: Commodore Maren Crane in full Admiralty duelling rig
  - `commodore-maren-crane-unmasked.webp` — Act III Boss: Unmasked Bailiff wielding grey-lead seal-strikes and salvage chains
  - `anchor-wrought.webp` — Act IV Boss: Colossal Drag-Wrought entity forged from centuries of weeping anchor-chain

### 6. Key-Beat Milestone Plates (`plates/`, `1280×720` WebP)
1. `title-book4.webp` — Master title plate: sunlit tethered sky-isles suspended by colossal chains over the white cloud-sea
2. `act1-becalm-arrival.webp` — Stepping out of the chalk-white Becalm onto the juddering noon anchor-pier
3. `act1-lit-lantern.webp` — Pell Halyard hauling a still-lit amber lantern up from beneath the cloud-sea
4. `act1-drag-tide.webp` — Act I Flashpoint: a violent drag-tide heaving Gannet Reach while families cling to the rail
5. `act1-salvage-fleet.webp` — Commodore Crane's black-and-brass salvage fleet emerging from the Becalm
6. `act2-deck-duel.webp` — Squall-Line clash on the deck of the *Long Reckoning*
7. `act3-anchorage-writ.webp` — The Lamplighter's lamp-house, the Anchorage writ, and the grey-lead Custodians' countersignature
8. `act4-caldra-dive.webp` — Diving through the cloud-sea into the blue-twilight lantern-lit kingdom of Caldra
9. `act4-wardens-sounding.webp` — The Master-Anchor stilled and level, lanterns raised across Caldra and the Isles
