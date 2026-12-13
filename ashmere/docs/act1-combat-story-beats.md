# Act I — Combat Story Beats (Drop-In Drafts)

**Status:** Draft. Nothing here is wired into `ashmere/src/` yet. Paste in only after `window.AshmereBattlefield` (Milestone 6) is live and `./build.sh` + `lint-twee.mjs` are green.
**Engine:** SugarCube 2.37.3 · Tweego Twee 3 · all passages `[nobr]`.
**Canon sources:** `GLOSSARY.md`, `combat-spec-v1-handoff.md`, `assets/data/ashmere.json` (all unit / encounter / arena IDs below match it exactly).

---

## 0. Integration Contract (Read Before Pasting)

These drafts assume a small amount of plumbing that **does not exist yet**. Add it in the Milestone 6 pass, before pasting any passage.

| Needed | Where | Notes |
|---|---|---|
| `window.AshmereBattlefield.start({ encounterId, mount, onWin, onLose })` | `battlefield/src/index.ts` | `onWin` / `onLose` are passage names; bridge calls `Engine.play()`. If the final signature differs, only the 3 battle stubs change. |
| `window.AshmereBattlefield.restCompendium()` | bridge | Already in the spec's API list. |
| `setup.battle.recruit(unitId)` | small helper in `00-config` (or a `recruit` method on the bridge) | Pushes a Lv 1 unit into `campaign.compendium` if it isn't already there. Must not throw if called twice (Undo / replay). |
| `setup.battle.downedCount()` | helper | Returns how many compendium units are at 0 HP **and** Hard Mode is on; `0` otherwise. Used only by the rest passage. |
| New `$flags` keys | `StoryInit` → `_init.flags` | `recruitedCrow`, `recruitedJack`, `recruitedHound`, `recruitedWisp`, `refinerySkirmish` (`"won"`/`"lost"`), `dockRivals` (`"won"`/`"lost"`), `hullPeeler` (`"won"`/`"lost"`). Default all to `false`. |

**Graph-safety pattern.** Every battle stub includes an `<<if window.AshmereBattlefield>>` guard that falls back to plain `onWin`/`onLose` links. That keeps the linter's dead-link check happy and lets you play the story through if the engine fails to load.

**Undo integrity.** Every state change (recruit, flags, factions, rest) happens on arrival at its own passage. Nothing changes state through `<<link>>`/`<<replace>>`.

**The Surveyor** (`ashmere:surveyor`) already starts in the Compendium. Nothing below recruits it.

---

## 1. Companion Recruitment Beats

Each beat has one **hook link** added to an existing passage and one **new passage**. Each new passage returns the player to wherever the anchor was already heading, so the existing graph stays intact.

### 1.1 `ashmere:sluice-crow` — Flying

- **Target file:** `ashmere/src/03-passages/00-title-and-prologue.twee`
- **Anchor:** `PrologueBarge`. Add a third choice inside its `<div class="choices">`, **above** the two existing `PrologueArrival` links:

```twee
  [[Look up at the bird on the mast|Prologue_Crow]]
```

- **Insert new passage** directly after `PrologueBarge` (before `:: PrologueArrival`):

```twee
:: Prologue_Crow [nobr]
<<set $inScene = true>>
<<set $flags.recruitedCrow = true>>
<<run setup.battle.recruit("ashmere:sluice-crow")>>
<p class="passage-kicker">Prologue &middot; The Last Autumn Barge</p>
<h1>The Passenger</h1>
<p class="has-dropcap">It's been on the masthead since the river mouth: a crow, lean and tar-black, a ring of tarnished brass round one leg. It watches you the way a customs man watches luggage.</p>
<p>"Sluice-crow," Tamsin says. "They nest in the old gate-housings under the town. That one rode out with Greaves on the last barge and back in on this one. Hasn't paid either fare." The crow drops onto the rail beside your hand and taps the brass ring once, deliberately, against your writ-case. It has been scratched with a Regency survey mark.</p>
<p>"Looks like it's picked you," Tamsin says. "Congratulations. They steal."</p>
<div class="callout-box is-success">Companion joined: <strong>Sluice-Crow</strong> (Flying).</div>
<div class="choices">
  <a data-passage="PrologueArrival"><span>"On the side that adds up. I'll check."</span></a>
  <a data-passage="PrologueArrival"><span>"Ask me again when I've seen the books."</span></a>
</div>
```

> The two return links repeat Tamsin's ledger question from `PrologueBarge`, so the crow feels like an aside in that conversation, not a detour.

---

### 1.2 `ashmere:lantern-jack` — Mechanical

- **Target file:** `ashmere/src/03-passages/act1/20-lead-watchtower.twee`
- **Anchor:** `Act1_Watch_Lockbox`. Add as the **last** choice in its `<div class="choices">`:

```twee
  <<if !$flags.recruitedJack>>[[Ask about the brass thing ticking on the shelf|Act1_Watch_Jack]]<</if>>
```

- **Insert new passage** directly after `Act1_Watch_Lockbox`:

```twee
:: Act1_Watch_Jack [nobr]
<<set $inScene = true>>
<<set $flags.recruitedJack = true>>
<<run setup.battle.recruit("ashmere:lantern-jack")>>
<p class="passage-kicker">Act I &middot; The Watchtower</p>
<h1>The Lantern-Jack</h1>
<p class="has-dropcap">It's the size of a cat and made mostly of a ship's lamp: a brass housing on four jointed legs, a glass belly with a stub of wick, a clockwork key in its back that turns by itself in slow, patient quarter-turns. It has been sitting on the shelf above Greaves's lockbox, and it has been pointed at you since you walked in.</p>
<p>"Guild lamp-tender," the sergeant says. "Walks the outer wards trimming wicks. Or did, before the rationing. Greaves wound it every morning. Nobody's had the heart since." The wick catches, all on its own, a small blue bead of flame. The thing clicks down off the shelf and stands by your boot.</p>
<p>"Well," says the sergeant. "That's never done that for me."</p>
<div class="callout-box is-success">Companion joined: <strong>Lantern-Jack</strong> (Mechanical).</div>
<div class="choices">
  <a data-passage="Act1_Watch_Lining"><span>Work the lockbox floor loose with care <<checkTag "insight" 3 "archivist">></span></a>
  <a data-passage="Act1_Watch_Knife"><span>Borrow the sergeant's knife and prise it up</span></a>
</div>
```

---

### 1.3 `ashmere:brine-hound` — Aquatic

- **Target file:** `ashmere/src/03-passages/act1/40-optional-storylets.twee`
- **Anchor:** `Act1_Docks_Barge`. Add as the **last** choice in its `<div class="choices">`:

```twee
  <<if !$flags.recruitedHound>>[[Crouch by the ladder where something is breathing|Act1_Docks_Hound]]<</if>>
```

- **Insert new passage** directly after `Act1_Docks_Barge`:

```twee
:: Act1_Docks_Hound [nobr]
<<set $inScene = true>>
<<set $flags.recruitedHound = true>>
<<run setup.battle.recruit("ashmere:brine-hound")>>
<<run setup.domain.adjustNpcTrust(State.variables, "tamsin-rook", 1)>>
<p class="passage-kicker">Act I &middot; The Silt Docks</p>
<h1>Under the Ladder</h1>
<p class="has-dropcap">There's a dog in the water under the <em>Patience</em>. Or something built along those lines: long in the leg, slick-coated, grey as the estuary, with webbing between its toes and gill-slits that flutter when it breathes. It has a strip of peeled hull plate clamped in its jaws, and it will not let go.</p>
<p>"Brine-hound," Tamsin says. "Been guarding that plate since dawn. Went in after whatever took it and came back with the evidence." She doesn't sound surprised. "They pick a boat. Seems this one's picking you."</p>
<p>You hold out a hand. The hound considers it, then drops the plate at your feet, wet and cold and very slightly warm where its teeth were. It sits. It shakes. You are now also wet.</p>
<div class="callout-box is-success">Companion joined: <strong>Brine-Hound</strong> (Aquatic). Tamsin thinks a little better of you.</div>
<div class="choices">
  <a data-passage="Act1_Docks_Haul"><span>Take the line and haul <<checkTag "grit" 3>></span></a>
  <a data-passage="Act1_Docks_Hull"><span>Read the damage in the hull <<checkTag "insight" 3>></span></a>
</div>
```

> Tamsin's `+1` trust stacks with the `+1` from `Haul`/`Hull`. If you'd rather keep trust gains to one per storylet, cut that `<<run>>` line and trim the callout to match.

---

### 1.4 `ashmere:ash-wisp` — Magic

- **Target file:** `ashmere/src/03-passages/act1/40-optional-storylets.twee`
- **Anchor:** `Act1_Archive_Listen`. **Replace** its `<div class="choices">` block with:

```twee
<div class="choices">
  <<if !$flags.recruitedWisp>>[[Look at what followed you up through the grate|Act1_Archive_Wisp]]<</if>>
  [[Climb back up to the main walkway|Hub_SunkenArchive]]
</div>
```

- **Insert new passage** directly after `Act1_Archive_Listen`:

```twee
:: Act1_Archive_Wisp [nobr]
<<set $inScene = true>>
<<set $flags.recruitedWisp = true>>
<<run setup.battle.recruit("ashmere:ash-wisp")>>
<p class="passage-kicker">Act I &middot; The Sunken Archive</p>
<h1>What Came Up</h1>
<p class="has-dropcap">A flake of ash has followed you up from the grate. Then another. They gather at eye level, a slow grey eddy no bigger than a fist, and there's a light in the middle of it, the dull orange of a lantern seen through fog.</p>
<p>Vane goes very still. "An ash-wisp," he says. "A memory that came loose before the burners could press it into salt. They don't usually choose." He lifts a hand toward it. The wisp drifts sideways, out of his reach, and settles on your shoulder like a cat that has decided whose lap it is.</p>
<<if $stillness > 0>><p>It is warm. It smells faintly of someone else's kitchen. You have the distinct impression it knows your name better than you do this afternoon.</p><<else>><p>It is warm. It smells faintly of someone else's kitchen, and for a moment you remember a song you have never heard.</p><</if>>
<div class="callout-box is-success">Companion joined: <strong>Ash-Wisp</strong> (Magic).</div>
<div class="choices">
  [[Climb back up to the main walkway|Hub_SunkenArchive]]
</div>
```

---

## 2. Act I Battle Hooks

Each hook has four parts: **Lead-In → Battle Stub → `onWin` → `onLose`**.
All three `onLose` aftermaths **fail forward**. The story keeps moving, the player pays a narrative cost (trust, faction standing, Stillness, or a flag), and the main line never locks.

### 2.1 `ashmere:refinery-skirmish` — *Salt-Refinery Skirmish*

Encounter: arena `salt-refinery`, AI `wild`, enemies Cinder-Burner (Elemental) · Brine-Ooze (Aquatic) · Salt-Rat (Critter), **180 XP**.

- **Target file:** `ashmere/src/03-passages/act1/30-lead-refinery.twee`
- **Anchor:** `Act1_Refinery_Casks`. Add as the **first** choice in its `<div class="choices">`:

```twee
  <<if !$flags.refinerySkirmish>>[[Follow the hissing from the runoff channel|Act1_Refinery_SkirmishLeadIn]]<</if>>
```

- **Insert all four passages** after `Act1_Refinery_Casks`, at the end of the file:

```twee
:: Act1_Refinery_SkirmishLeadIn [nobr]
<<set $inScene = true>>
<p class="passage-kicker">Act I &middot; The Salt-Refinery</p>
<h1>The Runoff Channel</h1>
<p class="has-dropcap">Behind the cask shed, a stone gutter carries the vats' runoff down to the estuary. Tonight it isn't running. Something has backed it up: a grey, quivering slick that climbs the gutter walls the way bread dough climbs a bowl, with crusted salt-rats riding its back like gulls on a log.</p>
<p>Then the furnace door at the end of the yard swings open, and one of the burners walks out of it. Not a man. One of the slag-golems the night shift leaves to stoke the low vats, cinder-skinned, cracks glowing in its chest. It was not supposed to leave its post. It is walking toward the gutter, and toward you, and the ash on its shoulders is smoking.</p>
<p>A carter drops his handcart and runs. <<if $npcs["corvin-hale"].trust > 0>>Somewhere behind you, Hale is bellowing your name.<<else>>Nobody bellows your name. Nobody here would.<</if>></p>
<div class="choices">
  [[Stand your ground|Act1_Refinery_Skirmish]]
</div>

:: Act1_Refinery_Skirmish [nobr]
<<set $inScene = true>>
<p class="passage-kicker">Act I &middot; The Salt-Refinery &middot; Skirmish</p>
<h1>Salt-Refinery Skirmish</h1>
<div id="ab-mount" class="ab-mount"></div>
<<if window.AshmereBattlefield>>
  <<done>><<run window.AshmereBattlefield.start({ encounterId: "ashmere:refinery-skirmish", mount: "#ab-mount", onWin: "Act1_Refinery_SkirmishWon", onLose: "Act1_Refinery_SkirmishLost" })>><</done>>
<<else>>
  <div class="callout-box is-fail">The battle engine failed to load. Choose an outcome to continue.</div>
  <div class="choices">
    [[Win the fight|Act1_Refinery_SkirmishWon]]
    [[Lose the fight|Act1_Refinery_SkirmishLost]]
  </div>
<</if>>

:: Act1_Refinery_SkirmishWon [nobr]
<<set $inScene = true>>
<<set $flags.refinerySkirmish = "won">>
<<run setup.domain.adjustNpcTrust(State.variables, "corvin-hale", 1)>>
<p class="passage-kicker">Act I &middot; The Salt-Refinery</p>
<h1>Clean Gutter</h1>
<p class="has-dropcap">The slag-golem goes down in a hiss of steam, cracks dimming one by one like a street going to bed. The ooze slides back into the channel and away to the estuary, and the salt-rats scatter into the drains with their dignity in tatters.</p>
<p>Hale arrives with a bucket, too late to throw it. He looks at the cooling golem, then at you, for long enough that a lesser person would start explaining. "It walked off its post," he says at last. "They don't do that." He nudges it with his boot. "Not unless something down the channel called it."</p>
<p>He doesn't thank you. He does let you watch while he chalks a number on its back, and it's the same hand as <em>P. ward &mdash; vol.</em></p>
<div class="callout-box is-success">Hale's respect for you grows, grudgingly.</div>
<div class="choices">
  [[Leave the Refinery yard|Hub_SaltRefinery]]
  [[Go straight back to Lantern Square|Hub_LanternSquare]]
</div>

:: Act1_Refinery_SkirmishLost [nobr]
<<set $inScene = true>>
<<set $flags.refinerySkirmish = "lost">>
<<run setup.domain.adjustNpcTrust(State.variables, "corvin-hale", -1)>>
<p class="passage-kicker">Act I &middot; The Salt-Refinery</p>
<h1>Hale's Bucket</h1>
<p class="has-dropcap">You come round on wet flagstones with ash in your mouth. The golem is lying in the gutter, steaming, because Hale and four burners put it there with long iron hooks while you were busy being unconscious. The ooze is gone. One salt-rat sits on your chest, looks at you, and leaves.</p>
<p>"Regency," Hale says, as though the word explains everything that went wrong. He hauls you up by the collar. "This is a working yard. Next time something walks out of my furnace, you walk the other way." He turns. "Greaves at least had the sense to faint <em>before</em> the trouble."</p>
<div class="callout-box is-fail">Hale thinks less of you. You still saw where the golem was heading: down the channel, toward the sluice.</div>
<div class="choices">
  [[Limp out of the Refinery yard|Hub_SaltRefinery]]
  [[Go straight back to Lantern Square|Hub_LanternSquare]]
</div>
```

---

### 2.2 `ashmere:dock-rivals` — *Silt Docks Rival Crew*

Encounter: arena `silt-docks`, AI `tactical`, enemies Dock-Enforcer (Humanoid) · Dredge-Automaton (Mechanical) · Drowned Mariner (Undead), **270 XP**.

- **Target file:** `ashmere/src/03-passages/act1/40-optional-storylets.twee`
- **Anchor:** `Act1_Docks_Garrick`. Add as the **first** choice in its `<div class="choices">`:

```twee
  <<if !$flags.dockRivals>>[[Ask Garrick who the crew on the next pier is|Act1_Docks_RivalsLeadIn]]<</if>>
```

- **Insert all four passages** directly after `Act1_Docks_Garrick`:

```twee
:: Act1_Docks_RivalsLeadIn [nobr]
<<set $inScene = true>>
<p class="passage-kicker">Act I &middot; The Silt Docks</p>
<h1>The Other Crew</h1>
<p class="has-dropcap">Garrick follows your look to the fourth pier, where a flat-bottomed dredger is tied up with no lantern lit. A big man in a Guild-issue oilskin, no badge, is directing a dredge-automaton as it lowers a grab into the water beside the <em>Patience</em>.</p>
<p>"Salvage crew. Terrace money, no Guild paperwork," Garrick says. "They strip condemned hulls for scrap. Tamsin's hulls, lately, since they're the only ones floating." The grab comes up streaming. Something is caught in it: a man, or the shape of one, barnacled and grey, eyes like two coins left too long in a fountain. The big man chains it to the automaton's leg as though he's done it before.</p>
<p>"Drowned mariner. They use them to find the iron in the silt." Garrick spits. "Officially, you'd have to have a word."</p>
<div class="choices">
  [[Walk down the fourth pier and have a word|Act1_Docks_Rivals]]
</div>

:: Act1_Docks_Rivals [nobr]
<<set $inScene = true>>
<p class="passage-kicker">Act I &middot; The Silt Docks &middot; Skirmish</p>
<h1>Silt Docks Rival Crew</h1>
<div id="ab-mount" class="ab-mount"></div>
<<if window.AshmereBattlefield>>
  <<done>><<run window.AshmereBattlefield.start({ encounterId: "ashmere:dock-rivals", mount: "#ab-mount", onWin: "Act1_Docks_RivalsWon", onLose: "Act1_Docks_RivalsLost" })>><</done>>
<<else>>
  <div class="callout-box is-fail">The battle engine failed to load. Choose an outcome to continue.</div>
  <div class="choices">
    [[Win the fight|Act1_Docks_RivalsWon]]
    [[Lose the fight|Act1_Docks_RivalsLost]]
  </div>
<</if>>

:: Act1_Docks_RivalsWon [nobr]
<<set $inScene = true>>
<<set $flags.dockRivals = "won">>
<<run setup.domain.adjustFaction(State.variables, "siltBreakers", 1)>>
<<run setup.domain.adjustNpcTrust(State.variables, "garrick-fenner", 1)>>
<p class="passage-kicker">Act I &middot; The Silt Docks</p>
<h1>Off the Fourth Pier</h1>
<p class="has-dropcap">The automaton topples off the pier end with a noise like a dropped church bell. The big man follows it in, more or less on purpose, and swims for the dredger without looking back. The drowned mariner, free of its chain, simply stands there dripping. Then it walks into the estuary, unhurried, and doesn't come up.</p>
<p>Garrick has climbed down off his pilings to watch. He looks at you differently now, the way you'd look at a tool that turned out to be sharper than the label said. "Huh," he says. "Greaves never hit anyone."</p>
<p>Along the wharf, dockhands who were busy not watching go back to work, a little louder than before.</p>
<div class="callout-box is-success">The Silt-Breakers think better of you. Garrick is paying attention now.</div>
<div class="choices">
  [[Climb back up onto the wharf|Hub_SiltDocks]]
</div>

:: Act1_Docks_RivalsLost [nobr]
<<set $inScene = true>>
<<set $flags.dockRivals = "lost">>
<<run setup.domain.adjustFaction(State.variables, "siltBreakers", -1)>>
<p class="passage-kicker">Act I &middot; The Silt Docks</p>
<h1>A Word, Had</h1>
<p class="has-dropcap">The pier boards are very close to your face, and they smell of fish. Somewhere above you, the big man is laughing. The dredger casts off with the <em>Patience</em>'s spare plating stacked on its deck and the drowned mariner standing at the bow like a figurehead.</p>
<p>Garrick hauls you upright. He's not laughing, which is somehow worse. "That's the trouble with official words," he says. "Nobody has to listen to them." Tamsin's crew won't quite meet your eye as you limp past. You wanted to help. You've cost them a winter's worth of iron.</p>
<div class="callout-box is-fail">The Silt-Breakers think less of you. You saw the dredger's name, though: <em>Terrace Endeavour</em>.</div>
<div class="choices">
  [[Climb back up onto the wharf|Hub_SiltDocks]]
</div>
```

---

### 2.3 `ashmere:hull-peeler-boss` — *Act I Boss: The Hull-Peeler*

Encounter: arena `silt-docks`, AI `scripted`, a single Undead **Hull-Peeler** at Lv 3 (rank 1.3, 50% damage reduction). Turn 1 it casts *Sea-Fog* (`darkness`), then *Nocturnal Strike* every 3rd turn, and recasts the fog whenever it lifts. **450 XP.**

**Placement.** The Hull-Peeler is what has been peeling hull plates all Act; the wharf lantern guttering in `Act1_P2_Surge` is it coming ashore. The fight comes **after** the player's P2 pillar choice and **before** `Act2_Start`, so the pillar's outcome flavors the battle.

- **Target file:** `ashmere/src/03-passages/act1/50-pillars-and-handoff.twee`
- **Anchor edits:** in **each** of `Act1_P2_Divert`, `Act1_P2_Hold` and `Act1_P2_Rite`, replace

```twee
  [[Morning comes|Act2_Start]]
```

with

```twee
  [[Something is still out there on the water|Act1_Boss_LeadIn]]
```

- **Insert all four passages** directly before `:: Act2_Start`:

```twee
:: Act1_Boss_LeadIn [nobr]
<<set $inScene = true>>
<p class="passage-kicker">Act I &middot; The Silt Docks &middot; Bottleneck</p>
<h1>The Hull-Peeler</h1>
<<if $pillars.P2 === "hold">>
  <p class="has-dropcap">With the wharf lantern dark, there's nothing to hold it back. It comes up the third pier out of the fog.</p>
<<elseif $pillars.P2 === "rite">>
  <p class="has-dropcap">Olenna's rite has pushed the fog back to the waterline. One thing in it refuses to go. It comes up the third pier.</p>
<<else>>
  <p class="has-dropcap">The diverted salt has the wharf lantern burning hot and white, and the light has made something angry. It comes up the third pier.</p>
<</if>>
<p>It is the size of a barge-cabin, and most of it is other ships: plating, keel-ribs, a figurehead's carved face where a face should be, all held together by a grey drowned thing in the middle that wears them like a hermit crab wears a shell. Where it drags itself, the pier's iron nails let go of the boards with small, polite pops.</p>
<p>Tamsin is behind you with a boathook. "That's my hull plating," she says, flat. "That's three winters of my hull plating." The fog thickens around it.</p>
<div class="choices">
  [[Meet it on the pier|Act1_Boss_HullPeeler]]
</div>

:: Act1_Boss_HullPeeler [nobr]
<<set $inScene = true>>
<p class="passage-kicker">Act I &middot; The Silt Docks &middot; Boss</p>
<h1>Act I Boss: The Hull-Peeler</h1>
<div id="ab-mount" class="ab-mount"></div>
<<if window.AshmereBattlefield>>
  <<done>><<run window.AshmereBattlefield.start({ encounterId: "ashmere:hull-peeler-boss", mount: "#ab-mount", onWin: "Act1_Boss_Won", onLose: "Act1_Boss_Lost" })>><</done>>
<<else>>
  <div class="callout-box is-fail">The battle engine failed to load. Choose an outcome to continue.</div>
  <div class="choices">
    [[Win the fight|Act1_Boss_Won]]
    [[Lose the fight|Act1_Boss_Lost]]
  </div>
<</if>>

:: Act1_Boss_Won [nobr]
<<set $inScene = true>>
<<set $flags.hullPeeler = "won">>
<<run setup.domain.adjustNpcTrust(State.variables, "tamsin-rook", 1)>>
<p class="passage-kicker">Act I &middot; The Silt Docks</p>
<h1>Plating, Returned</h1>
<p class="has-dropcap">It comes apart the way it was put together, one stolen ship at a time. Plates slough off into the estuary. The figurehead's face goes over last, still smiling. What's left in the middle is small and grey and looks, for a moment, like a man in a Guild diver's harness. Then it's only fog, and the fog thins.</p>
<p>Tamsin wades into the shallows and comes back with a plate under each arm, stamped with condemned-hull marks. "These go back on the <em>Patience</em>," she says. She looks at you over them. "Greaves never did that."</p>
<p>On the pier boards, where it fell, lies a diver's tag on a rotted cord: <em>A. G. &mdash; sluice detail</em>.</p>
<div class="callout-box is-success">The Hull-Peeler is broken. Tamsin will not forget it.</div>
<div class="choices">
  [[Morning comes|Act2_Start]]
</div>

:: Act1_Boss_Lost [nobr]
<<set $inScene = true>>
<<set $flags.hullPeeler = "lost">>
<<run setup.domain.adjustStillness(State.variables, 1)>>
<p class="passage-kicker">Act I &middot; The Silt Docks</p>
<h1>Low Tide</h1>
<p class="has-dropcap">The last thing you remember is the fog closing over you like water over a dropped coin. The next thing is Tamsin's boathook in your collar and the cold of the pier under your back. The Hull-Peeler is gone. So is the end of the third pier, and the <em>Patience</em>'s new plating, and twenty feet of good iron rail.</p>
<p>"It went back down," Tamsin says. "Took what it came for." She sits on the boards next to you and doesn't say anything else for a while. You try to remember what you had for breakfast and can't, and decide not to mention it.</p>
<div class="callout-box is-fail">The Hull-Peeler escaped into the estuary. The Stillness has touched you.</div>
<div class="choices">
  [[Morning comes|Act2_Start]]
</div>
```

> **Act II hook:** `$flags.hullPeeler === "lost"` sets up a returning Hull-Peeler mini-encounter in Act II (see roadmap). `"won"` gives you the "A. G." diver's tag as a lead toward Greaves.

---

## 3. Rest & Recovery — *The Tallow & Tin*

- **Target file:** `ashmere/src/03-passages/01-hubs-skeleton.twee`
- **Anchor:** `Hub_LanternSquare`. Inside `<div class="choices">`, add directly **after** `<<hubStorylets "lantern-square">>`:

```twee
  [[Take a room at The Tallow & Tin and rest|Hub_TallowRest]]
```

- **Insert new passage** directly after `Hub_LanternSquare`:

```twee
:: Hub_TallowRest [nobr]
<<set $inScene = true>>
<<set _downed = setup.battle.downedCount()>>
<<run window.AshmereBattlefield && window.AshmereBattlefield.restCompendium()>>
<p class="passage-kicker">Lantern Square &middot; The Tallow &amp; Tin</p>
<h1>A Bed That Doesn't Move</h1>
<p class="has-dropcap">Nessa puts a bowl of something in front of you without asking what you wanted, which is just as well, because you would have asked for whatever this is. Eel, probably. Barley, certainly. The hearth draws badly and smokes a little, and it is the warmest you have been since the barge.</p>
<p><<if $flags.recruitedCrow>>The crow takes the curtain rail. <</if>><<if $flags.recruitedHound>>The hound takes the doorway. <</if>><<if $flags.recruitedJack>>The brass lamp-tender trims its own wick by the fire. <</if>><<if $flags.recruitedWisp>>The wisp settles in the hearth-smoke and hums. <</if>>Upstairs, the bed doesn't move with the tide. You sleep like a dropped anchor.</p>
<<if _downed > 0>><p>Nessa watches you carry the hurt ones in. "Greaves came home like that too, near the end," she says. "Every night a little more of him in bandages." She doesn't look away. "Rest them properly. The fog's patient. You don't have to be."</p><</if>>
<div class="callout-box is-success">Your companions are fully rested. Any Downed companions are back on their feet.</div>
<div class="choices">
  [[Step back out into Lantern Square|Hub_LanternSquare]]
</div>
```

> **Notes.**
> - `restCompendium()` runs on passage render, so Undo returns you to the hub *before* the rest. That's the same snapshot pattern as every other state change in the book. Add the bridge's own persistence write to the `campaign` save as part of Milestone 6.
> - The companion line is assembled from `$flags.recruited*`, so only companions who have actually joined appear.
> - Resting is **free and unlimited**. There's no cinder-salt cost or once-per-Act lock. In practice, the only cost is one tap.
