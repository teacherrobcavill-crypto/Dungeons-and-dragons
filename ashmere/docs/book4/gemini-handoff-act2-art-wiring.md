# Handoff for Gemini: wire Act II's remaining art into Book 4

Rob has finished Act II's art. The units and battle arenas are already wired in `assets/data/book4.json`. Three things still show the old art. Make only these changes; touch no Book 3 file.

## 1. Becalmed variants for two districts

File: `src/00-config/01-domain.js`, in the `DISTRICTS` object.

In the `"admiralty-yards"` entry, after the line
`art: "assets/art/book4/districts/admiralty-yards.webp",`
add:
```js
      stateArt: {
        becalmed: "assets/art/book4/districts/admiralty-yards-becalmed.webp"
      },
```

In the `"chain-wright-gantries"` entry, after the line
`art: "assets/art/book4/districts/chain-wright-gantries.webp",`
add:
```js
      stateArt: {
        becalmed: "assets/art/book4/districts/chain-wright-gantries-becalmed.webp"
      },
```

`districtArt()` already reads `stateArt[chainStatus]` for Book 4 districts, so nothing else is needed. When `districts/ballast-exchange-becalmed.webp` exists, add the same block to `"ballast-exchange"`.

## 2. The Extra Place plate

File: `src/03-passages/book4-act2/20-core-leads.twee`, passage `:: B4A2_ExtraPlace_Start`.

Directly after the line `<<set $inScene = true>>` in that passage, add:
```
<<heroPlate "book4/plates/act2-extra-place.webp" "The Extra Place" "Act II · Core Lead · Gannet Reach" "The Extra Place">>
```
Then delete that passage's two now-duplicate heading lines:
```
<p class="passage-kicker">Act II &middot; Core Lead &middot; Gannet Reach</p>
<h1>The Extra Place</h1>
```

## 3. Check

From `ashmere/`, run:
```
./build.sh
```
It must end with `Built .../dist/index.html`. In the game, the Admiralty Yards and Gantries banners should switch to their Becalmed paintings when those districts are Becalmed (the Gantries go Becalmed if the warning lantern is sent in Act II).

---

# Part 2 (added 2026-12-15): wire the new Act III art

These files are now in `assets/art/book4/` but the game still shows stand-ins. Make each change below, then run `./build.sh` again.

## 4. Enemy sprites and the nets arena

File: `assets/data/book4.json`.
- In `units` → `"book4:net-automaton"`, change `"sprite"` to `"assets/art/book4/units/net-automaton.webp"`.
- In `units` → `"book4:cutter-crew"`, change `"sprite"` to `"assets/art/book4/units/cutter-crew.webp"`.
- In `arenas`, add:
```
"salvage-nets": { "id": "salvage-nets", "name": "The Salvage Nets", "backdrop": "assets/art/book4/arenas/salvage-nets-battle.webp" }
```
- In `encounters` → `"book4:salvage-nets"`, change `"arenaId"` from `"undercloud-chain"` to `"salvage-nets"`.

## 5. Act III plates

Add each `<<heroPlate>>` line directly after `<<set $inScene = true>>` in the named passage, then delete that passage's `<p class="passage-kicker">…</p>` and `<h1>…</h1>` lines (the plate replaces them).

| File | Passage | Line to add |
|---|---|---|
| `src/03-passages/book4-act3/10-opening-and-descent.twee` | `:: B4A3_LongDrop` | `<<heroPlate "book4/plates/act3-the-long-drop.webp" "The Long Drop" "Act III · The Descent · The Ledge" "The Long Drop">>` |
| same file | `:: B4A3_LampHouse` | `<<heroPlate "book4/plates/act3-lamp-house.webp" "The Lamplighter" "Act III · The Descent · The Lamp-House" "The Lamp-House">>` |
| `src/03-passages/book4-act3/30-boss-and-bottleneck.twee` | `:: B4A3_Bottleneck` | `<<heroPlate "book4/plates/act3-route-closes.webp" "The Route Closes" "Act III · Bottleneck" "The Route Closes">>` |
| `src/03-passages/book4-act2/30-flashpoint-and-deck-duel.twee` | `:: B4A2_Bottleneck` | `<<heroPlate "book4/plates/act2-lantern-answers.webp" "A Lantern Answers" "Act II · Bottleneck" "A Lantern Answers">>` |

In `B4A3_LongDrop` and `B4A3_LampHouse`, keep the `<<npcChip …>>` line; put the plate line above it.

## 6. The Commodore's unmasked portrait

File: `src/00-config/01-domain.js`.
- In `NPCS` → `"maren-crane"`, add the property `unmaskedPortrait: "assets/art/book4/portraits/maren-crane-unmasked.webp",`.
- In `function npcPortrait`, before its final `return meta.portrait;`, add:
```
    if (npcId === "maren-crane" && v && v.flags && v.flags.b4A3FlashpointFired && meta.unmaskedPortrait) {
      return meta.unmaskedPortrait;
    }
```

## 7. Check

Run `./build.sh`; it must end with `Built .../dist/index.html`. In the game: the Salvage Nets fight shows the nets backdrop and the new Net-Automaton; the cutters show the Cutter-Crew; the Long Drop, lamp-house and both Bottlenecks open with their plates; the Commodore's chip shows her unmasked portrait from the cutters scene on.
