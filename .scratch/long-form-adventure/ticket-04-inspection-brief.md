# Ticket 04 Inspection Brief: 5-Passage SugarCube 2 Mobile Vertical Slice

This document summarizes the completed **Map update** and **Ticket 04 (5-passage SugarCube 2 vertical-slice prototype)** for external review/inspection. It includes the full source of every `.twee`, `.css`, and build/serve script so it can be audited standalone.

---

## 1. Context & Map Update

Updated `.scratch/long-form-adventure/map.md` with an `Open tickets` section matching the `Final handoff spec` dependencies:

- `04` — **5-passage SugarCube 2 vertical-slice prototype** *(immediate next, in progress)*
- `05` — **Lightweight RPG-IF mechanics & map/save UX**
- `06` — **Creative direction** (setting, tone, premise, act outline)
- `07` — **Persistent consequences, storylet hubs, and ending matrix** *(architectural gate)*
- `08` — **AFK plumbing: Port `validateAdventureGraph` into a multi-file `.twee` CLI linter**

**Locked platform & constraints:**
- **Engine/Toolchain:** SugarCube 2 (`v2.37.3`) + multi-file Twee 3 + Tweego (`v2.1.1`)
- **Deployment target:** `local` (zero auth, zero tokens, LAN/Tailscale preview on iPhone Safari)
- **Viewport target:** iPhone (`390×844`), dark/bookish serif typography, one-handed tap targets (`>=44×44px`)
- **Scope:** Standalone prototype directory (`if-prototype/`), cleanly separated from MythicBot

---

## 2. Directory Layout & Toolchain

```text
if-prototype/
├── .gitignore                 # ignores .tools/ and dist/
├── .tools/                    # local Tweego v2.1.1 + SugarCube v2.37.3 storyformat
├── dist/
│   └── index.html             # compiled 626 KB single-file SugarCube 2 build
├── README.md
├── build.sh                   # single Tweego compile command
├── serve.sh                   # builds + serves dist/ on 0.0.0.0:4177 via python3
└── src/
    ├── 00-config/
    │   ├── interface.twee     # StoryInterface mobile shell
    │   └── story.twee         # StoryTitle, StoryData, StoryInit, StoryScript
    ├── 01-styles/
    │   └── theme.css          # dark/bookish mobile-first CSS & SVG map styling
    ├── 02-ui/
    │   └── hud-and-map.twee   # HudTop, HudBottom, clickable SVG RegionMap
    └── 03-passages/
        ├── 01-hub.twee        # Hub (Lantern Square)
        ├── 02-stat-check.twee # WatchtowerCheck (Grit / Wits check)
        ├── 03-item-pickup.twee# SunkenArchive (ASH-SEAL codeword pickup)
        ├── 04-gated-branch.twee# SealedVault (ASH-SEAL gated branch)
        └── 05-return-hub.twee # LanternReturn (return-to-hub transition)
```

---

## 3. Build & Local Phone Preview

```bash
# Compile only
./if-prototype/build.sh

# Compile and serve on 0.0.0.0:4177 for iPhone Safari over LAN/Tailscale
./if-prototype/serve.sh

# Optional custom port
PORT=8080 ./if-prototype/serve.sh
```

**Verified build output:**
- `if-prototype/dist/index.html` compiled cleanly via Tweego v2.1.1 with zero warnings (626 KB).
- Confirmed embedded `<meta name="viewport" content="width=device-width,initial-scale=1" />`, SugarCube `2.37.3`, `Config.saves.tryDiskOnMobile = true`, `Config.saves.maxSlotSaves = 6`, and all 10 passages/UI fragments.

---

## 4. Verification Status & Known Caveats

1. **Automated `390×844` browser verification was blocked locally:** Chrome DevTools MCP failed with `ENOENT` on `/Users/robcavill/Library/Application Support/Google/Chrome/DevToolsActivePort` (Chrome was not running with remote debugging enabled), and Playwright is not installed locally. Live interactive testing in iPhone Safari or Chrome DevTools at `390×844` is still needed.
2. **In-passage DOM updates vs. SugarCube History snapshots:**
   - In `WatchtowerCheck` and `SunkenArchive`, choices use `<<link>>` + `<<replace>>` to show outcomes inline and refresh `#hud-top` immediately (`$("#hud-top").empty().wiki(Story.get("HudTop").processText())`).
   - Because SugarCube 2 snapshots History/Autosave only on passage transitions, clicking **Undo** immediately after an inline `<<replace>>` rewinds to the *previous* passage rather than undoing just the inline choice. If mid-passage choices should be individually undoable, outcomes should transition to dedicated passages instead of using `<<replace>>`.
3. **iOS Safari disk-bundle saves (`Config.saves.tryDiskOnMobile = true`):**
   - Enabled in `StoryScript` to expose SugarCube v2.37.3's disk export/import UI on mobile Safari (mitigating iOS Safari `localStorage` eviction). Needs real-device verification on iPhone Safari to confirm the Files app download/upload flow works cleanly.
4. **Top/Bottom sticky HUD & `safe-area-inset-*`:**
   - Uses `position: sticky` with `env(safe-area-inset-top/bottom)` and `100dvh` on `#app-shell`. Worth checking on real iOS Safari with the collapsing URL bar and notch/home-indicator safe areas (and whether `viewport-fit=cover` should be injected via Tweego `--head` for full-bleed notched iPhones).

---

## 5. Complete Source Files for Inspection

### `if-prototype/src/00-config/story.twee`
```twee
:: StoryTitle
The Ash-Lantern District (Vertical Slice)

:: StoryData
{
  "ifid": "7D9E4A12-6B5C-4F08-9E21-3A8C5F4D1B7E",
  "format": "SugarCube",
  "format-version": "2.37.3",
  "start": "Hub"
}

:: StoryInit
<<set $grit = 2>>
<<set $wits = 2>>
<<set $resolve = 1>>
<<set $codeword = "">>
<<set $watchtowerChecked = false>>
<<set $watchtowerSucceeded = false>>
<<set $archiveVisited = false>>
<<set $vaultOpened = false>>
<<set $hubVisits = 0>>
<<set $lastNote = "Dusk settles over the Lantern Square.">>

:: StoryScript [script]
// SugarCube v2.37.3+ Saves & History Configuration
Config.saves.maxSlotSaves = 6;
Config.saves.maxAutoSaves = 1;
Config.saves.tryDiskOnMobile = true;
Config.saves.descriptions = function () {
  var title = passage();
  var cw = State.variables.codeword ? " [" + State.variables.codeword + "]" : "";
  return title + " — G:" + State.variables.grit + " W:" + State.variables.wits + " R:" + State.variables.resolve + cw;
};

Config.history.controls = true;
Config.history.maxStates = 40;
Config.passages.nobr = false;

// Clickable SVG hub map navigation (delegated so it works in both passages and dialogs)
$(document).on("click keydown", "[data-map-passage]", function (ev) {
  if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") {
    return;
  }
  ev.preventDefault();
  var $node = $(this);
  if ($node.attr("aria-disabled") === "true") {
    var reason = $node.attr("data-lock-reason") || "Locked.";
    var $status = $node.closest(".map-card").find(".map-status");
    if ($status.length) {
      $status.text(reason);
    }
    return;
  }
  var target = $node.attr("data-map-passage");
  if (!target || target === passage()) {
    if (Dialog.isOpen()) {
      Dialog.close();
    }
    return;
  }
  if (Dialog.isOpen()) {
    Dialog.close();
  }
  Engine.play(target);
});

// Helper to open the Region Map inside SugarCube's built-in Dialog from the bottom HUD
setup.openMapDialog = function () {
  Dialog.create("District Map", "map-dialog");
  Dialog.wiki(Story.get("RegionMap").processText());
  Dialog.open();
};
```

### `if-prototype/src/00-config/interface.twee`
```twee
:: StoryInterface
<div id="app-shell">
  <header id="hud-top" data-passage="HudTop" aria-label="Character status"></header>
  <main id="reader-main">
    <div id="passages" role="main"></div>
  </main>
  <nav id="hud-bottom" data-passage="HudBottom" aria-label="Story controls"></nav>
</div>
```

### `if-prototype/src/02-ui/hud-and-map.twee`
```twee
:: HudTop [nobr]
<div class="hud-top-inner">
  <div class="hud-stats" aria-label="Core stats">
    <span class="stat-pill"><span class="stat-label">Grit</span><span class="stat-value">$grit</span></span>
    <span class="stat-pill"><span class="stat-label">Wits</span><span class="stat-value">$wits</span></span>
    <span class="stat-pill"><span class="stat-label">Resolve</span><span class="stat-value">$resolve</span></span>
  </div>
  <div class="hud-codeword">
    <<if $codeword !== "">>
      <span class="codeword-badge is-active" title="Key codeword">$codeword</span>
    <<else>>
      <span class="codeword-badge is-empty" title="No key item yet">No Seal</span>
    <</if>>
  </div>
</div>

:: HudBottom [nobr]
<div class="hud-bottom-inner">
  <<if State.length > 1>>
    <span class="hud-btn-wrap" id="btn-undo-wrap">
      <<button "&#8617; Undo">><<run Engine.backward()>><</button>>
    </span>
  <<else>>
    <span class="hud-btn-wrap is-disabled" id="btn-undo-wrap">
      <button type="button" disabled aria-label="Undo unavailable">&#8617; Undo</button>
    </span>
  <</if>>

  <span class="hud-btn-wrap" id="btn-map-wrap">
    <<button "&#9678; Map">><<run setup.openMapDialog()>><</button>>
  </span>

  <span class="hud-btn-wrap" id="btn-saves-wrap">
    <<button "&#9733; Saves">><<run UI.saves()>><</button>>
  </span>
</div>

:: RegionMap [nobr]
<<set _cur = passage()>>
<<set _vaultUnlocked = ($codeword === "ASH-SEAL")>>
<div class="map-card">
  <div class="map-header">
    <span class="map-title">Lantern District</span>
    <span class="map-legend">Tap a node to travel</span>
  </div>

  <svg class="hub-svg-map" viewBox="0 0 340 210" role="img" aria-label="Clickable map of Lantern District">
    <!-- Connecting roads -->
    <line x1="170" y1="108" x2="72" y2="56" class="map-road" />
    <line x1="170" y1="108" x2="268" y2="56" class="map-road" />
    <line x1="170" y1="108" x2="170" y2="176" class="map-road <<if !_vaultUnlocked>>is-locked<</if>>" />

    <!-- Node 1: Hub (Center) -->
    <g class="map-node <<if _cur === 'Hub' || _cur === 'LanternReturn'>>is-current<</if>>"
       role="button" tabindex="0"
       data-map-passage="Hub"
       aria-label="Lantern Square (Hub)">
      <circle cx="170" cy="108" r="28" class="node-hitbox" />
      <circle cx="170" cy="108" r="16" class="node-ring" />
      <circle cx="170" cy="108" r="7" class="node-core" />
      <text x="170" y="84" text-anchor="middle" class="node-label">Lantern Square</text>
    </g>

    <!-- Node 2: Ruined Watchtower (Stat Check) -->
    <g class="map-node <<if _cur === 'WatchtowerCheck'>>is-current<</if>> <<if $watchtowerChecked>>is-visited<</if>>"
       role="button" tabindex="0"
       data-map-passage="WatchtowerCheck"
       aria-label="Ruined Watchtower">
      <circle cx="72" cy="56" r="28" class="node-hitbox" />
      <circle cx="72" cy="56" r="15" class="node-ring" />
      <circle cx="72" cy="56" r="6" class="node-core" />
      <text x="72" y="28" text-anchor="middle" class="node-label">Watchtower</text>
    </g>

    <!-- Node 3: Sunken Archive (Item/Codeword Pickup) -->
    <g class="map-node <<if _cur === 'SunkenArchive'>>is-current<</if>> <<if $archiveVisited>>is-visited<</if>>"
       role="button" tabindex="0"
       data-map-passage="SunkenArchive"
       aria-label="Sunken Archive">
      <circle cx="268" cy="56" r="28" class="node-hitbox" />
      <circle cx="268" cy="56" r="15" class="node-ring" />
      <circle cx="268" cy="56" r="6" class="node-core" />
      <text x="268" y="28" text-anchor="middle" class="node-label">Sunken Archive</text>
    </g>

    <!-- Node 4: Sealed Vault (Locked until ASH-SEAL codeword) -->
    <g class="map-node <<if _cur === 'SealedVault'>>is-current<</if>> <<if !_vaultUnlocked>>is-locked<<else>>is-unlocked<</if>> <<if $vaultOpened>>is-visited<</if>>"
       role="button" tabindex="0"
       data-map-passage="SealedVault"
       <<if !_vaultUnlocked>>aria-disabled="true" data-lock-reason="Locked: requires the ASH-SEAL from the Sunken Archive."<</if>>
       aria-label="Sealed Vault <<if !_vaultUnlocked>>(Locked)<<else>>(Unlocked)<</if>>">
      <circle cx="170" cy="176" r="28" class="node-hitbox" />
      <circle cx="170" cy="176" r="15" class="node-ring" />
      <circle cx="170" cy="176" r="6" class="node-core" />
      <text x="170" y="203" text-anchor="middle" class="node-label">
        <<if !_vaultUnlocked>>Sealed Vault (Locked)<<else>>Sealed Vault<</if>>
      </text>
    </g>
  </svg>

  <p class="map-status" aria-live="polite">
    <<if _cur === "Hub" || _cur === "LanternReturn">>
      You are at Lantern Square.
    <<elseif _cur === "WatchtowerCheck">>
      You are at the Ruined Watchtower.
    <<elseif _cur === "SunkenArchive">>
      You are in the Sunken Archive.
    <<elseif _cur === "SealedVault">>
      You are at the Sealed Vault.
    <</if>>
    <<if !_vaultUnlocked>> The Vault below remains sealed.<</if>>
  </p>
</div>
```

### `if-prototype/src/03-passages/01-hub.twee`
```twee
:: Hub
<<set $hubVisits += 1>>\
<p class="passage-kicker">Hub &middot; Visit $hubVisits</p>
<h1>The Lantern Square</h1>

<<if $hubVisits === 1>>\
Rain beads on the ironwork of the old oil-lamps. From this cobblestone square, narrow alleys fan out toward the district's three landmarks: the leaning Watchtower, the flood-stained Sunken Archive, and the iron stair descending to the Sealed Vault.
<<else>>\
You stand once more beneath the humming oil-lamps of the square. $lastNote
<</if>>

<<include "RegionMap">>

<div class="choices">
  [[Climb to the Ruined Watchtower (Stat Check)|WatchtowerCheck]]
  [[Descend into the Sunken Archive (Item Pickup)|SunkenArchive]]
  <<if $codeword === "ASH-SEAL">>\
    [[Unlock the Sealed Vault (Gated Branch)|SealedVault]]
  <<else>>\
    <div class="choice-locked"><span>The Sealed Vault</span><span>Requires ASH-SEAL</span></div>
  <</if>>
</div>
```

### `if-prototype/src/03-passages/02-stat-check.twee`
```twee
:: WatchtowerCheck
<p class="passage-kicker">Stat Check</p>
<h1>The Ruined Watchtower</h1>

A rusted winch blocks the belfry stairs, its iron teeth wedged tight with salt-crust. Carved beside the mechanism is a faded brass dial showing three counterweights.

<<if !$watchtowerChecked>>\
  <div id="watchtower-outcome">
    <p>Choose how to clear the way — your stats shape the outcome:</p>
    <div class="choices">
      <<link "Heave the rusted winch by force (Grit check, target 3)">>
        <<set _rolled = $grit>>
        <<set $watchtowerChecked = true>>
        <<if _rolled >= 3>>
          <<set $watchtowerSucceeded = true>>
          <<set $resolve += 1>>
          <<set $lastNote = "You forced the watchtower winch and steadied your nerves (+1 Resolve).">>
          <<replace "#watchtower-outcome">>
            <div class="callout-box is-success">
              <strong>Grit Check Passed (_rolled &ge; 3):</strong> The pin shears cleanly. From the parapet you spot the Archive's dry stairwell. <strong>+1 Resolve.</strong>
            </div>
            <div class="choices">
              [[Head back toward the square|LanternReturn]]
            </div>
          <</replace>>
        <<else>>
          <<set $watchtowerSucceeded = false>>
          <<set $grit += 1>>
          <<set $lastNote = "The watchtower winch held fast, bruising your shoulder (+1 Grit from the strain).">>
          <<replace "#watchtower-outcome">>
            <div class="callout-box is-fail">
              <strong>Grit Check Short (_rolled &lt; 3):</strong> The iron groans and locks tighter, wrenching your shoulder — though you learn its leverage for next time. <strong>+1 Grit.</strong>
            </div>
            <div class="choices">
              [[Head back toward the square|LanternReturn]]
            </div>
          <</replace>>
        <</if>>
        <<run $("#hud-top").empty().wiki(Story.get("HudTop").processText())>>
      <</link>>

      <<link "Read the brass counterweights (Wits check, target 2)">>
        <<set _rolled = $wits>>
        <<set $watchtowerChecked = true>>
        <<if _rolled >= 2>>
          <<set $watchtowerSucceeded = true>>
          <<set $resolve += 1>>
          <<set $wits += 1>>
          <<set $lastNote = "You tripped the watchtower counterweights cleanly (+1 Wits, +1 Resolve).">>
          <<replace "#watchtower-outcome">>
            <div class="callout-box is-success">
              <strong>Wits Check Passed (_rolled &ge; 2):</strong> You slip the middle pawl and the drum unwinds without a sound. Inside the housing lies a surveyor's rubbing of the square. <strong>+1 Wits, +1 Resolve.</strong>
            </div>
            <div class="choices">
              [[Head back toward the square|LanternReturn]]
            </div>
          <</replace>>
        <<else>>
          <<set $watchtowerSucceeded = false>>
          <<set $lastNote = "The brass dial made little sense in the gloom.">>
          <<replace "#watchtower-outcome">>
            <div class="callout-box is-fail">
              <strong>Wits Check Short (_rolled &lt; 2):</strong> The markings blur in the rain-light and the winch stays jammed.
            </div>
            <div class="choices">
              [[Head back toward the square|LanternReturn]]
            </div>
          <</replace>>
        <</if>>
        <<run $("#hud-top").empty().wiki(Story.get("HudTop").processText())>>
      <</link>>
    </div>
  </div>
<<else>>\
  <div class="callout-box <<if $watchtowerSucceeded>>is-success<<else>>is-fail<</if>>">
    <<if $watchtowerSucceeded>>\
      The belfry winch stands open, its counterweights neatly pinned.
    <<else>>\
      The rusted winch remains wedged, though the climb sharpened your grip.
    <</if>>
  </div>
  <div class="choices">
    [[Head back toward the square|LanternReturn]]
  </div>
<</if>>
```

### `if-prototype/src/03-passages/03-item-pickup.twee`
```twee
:: SunkenArchive
<<set $archiveVisited = true>>\
<p class="passage-kicker">Item &amp; Codeword Pickup</p>
<h1>The Sunken Archive</h1>

Knee-deep cistern water laps against collapsed oak shelving. Above the waterline, a wax-sealed tin box rests in a dry niche beside a ledger of district keys.

<<if $codeword !== "ASH-SEAL">>\
  <div id="archive-pickup">
    <p>Inside the tin sits a blackened brass signet stamped with an ash-leaf crest — the wardens' <strong>ASH-SEAL</strong>.</p>
    <div class="choices">
      <<link "Claim the ASH-SEAL signet (+1 Wits, unlocks Sealed Vault)">>
        <<set $codeword = "ASH-SEAL">>
        <<set $wits += 1>>
        <<set $lastNote = "The brass ASH-SEAL rests warm in your coat pocket.">>
        <<replace "#archive-pickup">>
          <div class="callout-box is-success">
            <strong>Codeword Gained: ASH-SEAL</strong> &middot; <strong>+1 Wits.</strong><br>
            The Sealed Vault node on your district map is now unlocked.
          </div>
          <div class="choices">
            [[Proceed directly to the Sealed Vault|SealedVault]]
            [[Carry the seal back to the square|LanternReturn]]
          </div>
        <</replace>>
        <<run $("#hud-top").empty().wiki(Story.get("HudTop").processText())>>
      <</link>>
      [[Leave it for now and return|LanternReturn]]
    </div>
  </div>
<<else>>\
  <div class="callout-box is-success">
    The dry niche is empty; the <strong>ASH-SEAL</strong> is already in your possession.
  </div>
  <div class="choices">
    [[Proceed to the Sealed Vault|SealedVault]]
    [[Return to Lantern Square|LanternReturn]]
  </div>
<</if>>
```

### `if-prototype/src/03-passages/04-gated-branch.twee`
```twee
:: SealedVault
<p class="passage-kicker">Gated Branch</p>
<h1>The Sealed Vault</h1>

<<if $codeword !== "ASH-SEAL">>\
  <div class="callout-box is-fail">
    <strong>Sealed Gate:</strong> An ash-leaf recess sits empty at the center of the iron door. Without the <strong>ASH-SEAL</strong> from the Sunken Archive, the tumblers will not budge.
  </div>
  <div class="choices">
    [[Step back toward Lantern Square|LanternReturn]]
  </div>
<<else>>\
  <<if !$vaultOpened>>\
    <<set $vaultOpened = true>>
    <<set $resolve += 1>>
    <<set $lastNote = "The Sealed Vault stands open beneath the square; its ledger is yours.">>
  <</if>>
  You press the blackened <strong>ASH-SEAL</strong> into the door's recess. Iron tumblers fall in three measured clicks, and the vault door swings inward on oiled hinges.

  <div class="callout-box is-success">
    <strong>Gated Branch Unlocked:</strong> Inside the dry stone chamber sits the district's original charter map and a brass oil-flask that still burns blue. <strong>Resolve is now $resolve.</strong>
  </div>

  <p>With the charter secured, the vertical-slice loop is complete — test <strong>Undo</strong>, open <strong>Saves</strong> to try a slot or disk-bundle export, or return to the hub to verify persisted state.</p>

  <div class="choices">
    [[Return to Lantern Square with the charter|LanternReturn]]
  </div>
<</if>>
```

### `if-prototype/src/03-passages/05-return-hub.twee`
```twee
:: LanternReturn
<p class="passage-kicker">Return Transition</p>
<h1>The Rain-Slicked Alley</h1>

The alley climbs gently back toward the warm amber pools of Lantern Square. As you walk, you take stock of what has changed since dusk:

<div class="callout-box">
  <strong>Current State</strong><br>
  Grit: <strong>$grit</strong> &middot; Wits: <strong>$wits</strong> &middot; Resolve: <strong>$resolve</strong><br>
  Key Seal: <strong><<if $codeword !== "">>$codeword<<else>>None<</if>></strong><br>
  Watchtower: <strong><<if $watchtowerChecked>><<if $watchtowerSucceeded>>Cleared<<else>>Attempted<</if>><<else>>Unvisited<</if>></strong> &middot;
  Vault: <strong><<if $vaultOpened>>Opened<<else>>Sealed<</if>></strong>
</div>

<p><em>Passage transitions snapshot SugarCube's History and Autosave state automatically.</em></p>

<div class="choices">
  [[Step back into Lantern Square|Hub]]
</div>
```

### `if-prototype/src/01-styles/theme.css`
```css
/* Dark / Bookish Mobile-First Theme (390x844 iPhone viewport target) */

:root {
  --bg-page: #13110f;
  --bg-surface: #1c1916;
  --bg-elevated: #26221d;
  --border-subtle: #352f27;
  --border-accent: #7a5c32;
  --text-primary: #eae0d0;
  --text-muted: #a99d8b;
  --accent-gold: #d4a657;
  --accent-gold-soft: rgba(212, 166, 87, 0.16);
  --accent-emerald: #6da882;
  --accent-crimson: #c76b5c;
  --font-serif: "Iowan Old Style", "Palatino Linotype", Georgia, "Times New Roman", serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --hud-top-h: 54px;
  --hud-bottom-h: 62px;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-family: var(--font-serif);
  font-size: 17px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  -webkit-text-size-adjust: 100%;
  min-height: 100%;
}

#app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  max-width: 680px;
  margin: 0 auto;
  background-color: var(--bg-page);
}

#hud-top {
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(19, 17, 15, 0.94);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border-subtle);
  padding: calc(8px + env(safe-area-inset-top, 0px)) 14px 8px;
}

.hud-top-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 36px;
}

.hud-stats {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: nowrap;
}

.stat-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 8px;
  border-radius: 6px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  font-family: var(--font-sans);
  font-size: 12px;
  line-height: 1.2;
}

.stat-label {
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 10px;
}

.stat-value {
  color: var(--accent-gold);
  font-weight: 700;
  font-size: 13px;
}

.codeword-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 9px;
  border-radius: 999px;
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
}

.codeword-badge.is-active {
  background: var(--accent-gold-soft);
  border: 1px solid var(--accent-gold);
  color: var(--accent-gold);
}

.codeword-badge.is-empty {
  background: var(--bg-surface);
  border: 1px dashed var(--border-subtle);
  color: var(--text-muted);
}

#reader-main {
  flex: 1 0 auto;
  padding: 20px 18px 28px;
}

#passages {
  max-width: 100%;
  margin: 0;
}

.passage {
  transition: opacity 0.2s ease;
}

.passage-kicker {
  font-family: var(--font-sans);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-gold);
  margin: 0 0 4px;
}

.passage h1,
.passage h2 {
  font-family: var(--font-serif);
  font-weight: 600;
  color: #f5ede0;
  line-height: 1.25;
  margin: 0 0 14px;
  font-size: 1.5rem;
}

.passage p {
  margin: 0 0 14px;
}

.callout-box {
  background: var(--bg-surface);
  border-left: 3px solid var(--accent-gold);
  border-radius: 0 8px 8px 0;
  padding: 12px 14px;
  margin: 14px 0 18px;
  font-size: 0.95rem;
  color: #dcd1bf;
}

.callout-box.is-success {
  border-left-color: var(--accent-emerald);
}

.callout-box.is-fail {
  border-left-color: var(--accent-crimson);
}

.choices {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
}

.choices a.link-internal,
.choices button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 48px;
  padding: 12px 15px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 10px;
  color: var(--text-primary);
  text-decoration: none;
  font-family: var(--font-serif);
  font-size: 1rem;
  line-height: 1.35;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.08s ease;
  -webkit-tap-highlight-color: transparent;
}

.choices a.link-internal::after {
  content: "\203A";
  font-family: var(--font-sans);
  font-size: 1.3rem;
  color: var(--accent-gold);
  margin-left: 12px;
  flex-shrink: 0;
}

.choices a.link-internal:hover,
.choices a.link-internal:focus-visible,
.choices button:hover,
.choices button:focus-visible {
  background: var(--bg-elevated);
  border-color: var(--accent-gold);
  color: #fff8ec;
  outline: none;
}

.choices a.link-internal:active,
.choices button:active {
  transform: scale(0.99);
}

.choice-locked {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
  padding: 12px 15px;
  background: rgba(28, 25, 22, 0.55);
  border: 1px dashed var(--border-subtle);
  border-radius: 10px;
  color: var(--text-muted);
  font-size: 0.95rem;
}

#hud-bottom {
  position: sticky;
  bottom: 0;
  z-index: 20;
  background: rgba(19, 17, 15, 0.96);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-top: 1px solid var(--border-subtle);
  padding: 8px 14px calc(10px + env(safe-area-inset-bottom, 0px));
}

.hud-bottom-inner {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.hud-btn-wrap {
  display: block;
}

.hud-btn-wrap button {
  width: 100%;
  min-height: 44px;
  padding: 8px 10px;
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 9px;
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  -webkit-tap-highlight-color: transparent;
}

.hud-btn-wrap button:hover:not(:disabled),
.hud-btn-wrap button:focus-visible:not(:disabled) {
  background: var(--bg-elevated);
  border-color: var(--accent-gold);
  color: #fff8ec;
  outline: none;
}

.hud-btn-wrap button:disabled,
.hud-btn-wrap.is-disabled button {
  opacity: 0.4;
  cursor: not-allowed;
}

.map-card {
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 12px 12px 10px;
  margin: 16px 0 18px;
}

.map-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 6px;
}

.map-title {
  font-family: var(--font-sans);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--accent-gold);
}

.map-legend {
  font-family: var(--font-sans);
  font-size: 11px;
  color: var(--text-muted);
}

.hub-svg-map {
  display: block;
  width: 100%;
  height: auto;
  background: radial-gradient(circle at 50% 52%, #24201a 0%, #151310 100%);
  border-radius: 8px;
  border: 1px solid #2b2620;
  touch-action: manipulation;
}

.map-road {
  stroke: #5b4d3b;
  stroke-width: 2.5;
  stroke-linecap: round;
}

.map-road.is-locked {
  stroke: #3c352d;
  stroke-dasharray: 5 5;
}

.map-node {
  cursor: pointer;
  outline: none;
}

.map-node .node-hitbox {
  fill: transparent;
}

.map-node .node-ring {
  fill: #1c1916;
  stroke: #8f7754;
  stroke-width: 2;
  transition: stroke 0.15s ease, fill 0.15s ease;
}

.map-node .node-core {
  fill: #a99d8b;
  transition: fill 0.15s ease;
}

.map-node .node-label {
  font-family: var(--font-sans);
  font-size: 11.5px;
  font-weight: 600;
  fill: #dfd5c4;
  pointer-events: none;
}

.map-node.is-visited .node-core {
  fill: var(--accent-emerald);
}

.map-node.is-unlocked .node-ring {
  stroke: var(--accent-gold);
}

.map-node.is-unlocked .node-core {
  fill: var(--accent-gold);
}

.map-node.is-current .node-ring {
  fill: var(--accent-gold-soft);
  stroke: var(--accent-gold);
  stroke-width: 2.75;
}

.map-node.is-current .node-core {
  fill: var(--accent-gold);
}

.map-node.is-locked {
  cursor: not-allowed;
}

.map-node.is-locked .node-ring {
  stroke: #494138;
  stroke-dasharray: 3 3;
}

.map-node.is-locked .node-core {
  fill: #494138;
}

.map-node.is-locked .node-label {
  fill: #7d7366;
}

.map-node:not(.is-locked):hover .node-ring,
.map-node:not(.is-locked):focus-visible .node-ring {
  stroke: #f0c77c;
  fill: rgba(212, 166, 87, 0.24);
}

.map-status {
  margin: 8px 2px 0;
  font-family: var(--font-sans);
  font-size: 12px;
  line-height: 1.4;
  color: var(--text-muted);
}

#ui-overlay {
  background-color: rgba(8, 7, 6, 0.78);
}

#ui-dialog {
  max-width: min(94vw, 440px);
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--border-subtle);
  box-shadow: 0 18px 48px rgba(0, 0, 0, 0.65);
}

#ui-dialog-titlebar {
  background-color: var(--bg-elevated);
  border-bottom: 1px solid var(--border-subtle);
  color: #f5ede0;
}

#ui-dialog-title {
  font-family: var(--font-serif);
  font-size: 1.05rem;
}

#ui-dialog-close {
  min-width: 44px;
  min-height: 44px;
  color: var(--text-muted);
}

#ui-dialog-body {
  background-color: var(--bg-page);
  color: var(--text-primary);
  font-family: var(--font-sans);
  font-size: 14px;
  padding: 14px;
}

#ui-dialog-body button {
  min-height: 40px;
  padding: 6px 12px;
  border-radius: 8px;
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  color: var(--text-primary);
}

#ui-dialog-body button:hover:not(:disabled) {
  background-color: var(--bg-elevated);
  border-color: var(--accent-gold);
}

#ui-dialog-body.saves ul.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

#ui-dialog-body.saves ul.buttons li {
  margin: 0;
}
```

### `if-prototype/build.sh`
```bash
#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TWEEGO_BIN="${TWEEGO_BIN:-$DIR/.tools/tweego}"
FORMATS_DIR="${TWEEGO_PATH:-$DIR/.tools/storyformats}"

if [[ ! -x "$TWEEGO_BIN" ]]; then
  echo "Error: tweego binary not found at $TWEEGO_BIN" >&2
  exit 1
fi

mkdir -p "$DIR/dist"
TWEEGO_PATH="$FORMATS_DIR" "$TWEEGO_BIN" -f sugarcube-2 -o "$DIR/dist/index.html" "$DIR/src"
echo "Built $DIR/dist/index.html"
```

### `if-prototype/serve.sh`
```bash
#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-4177}"

"$DIR/build.sh"

LAN_IP="$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || true)"
TS_IP="$(command -v tailscale >/dev/null 2>&1 && tailscale ip -4 2>/dev/null | head -n 1 || true)"

echo ""
echo "Serving IF vertical slice (bound to 0.0.0.0:$PORT):"
echo "  Local:     http://127.0.0.1:$PORT"
if [[ -n "$LAN_IP" ]]; then
  echo "  LAN:       http://$LAN_IP:$PORT"
fi
if [[ -n "$TS_IP" ]]; then
  echo "  Tailscale: http://$TS_IP:$PORT"
fi
echo ""

exec python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$DIR/dist"
```

---

## 6. Suggested Review Checklist for Gemini

1. **SugarCube v2.37.3 idioms:** Are `Config.saves.*`, `StoryInterface` `[data-passage]` regions, `Dialog.create`/`Dialog.wiki`, and `Engine.backward()` / `Engine.play()` used cleanly without v2.36 deprecations?
2. **State & Undo semantics:** Should `WatchtowerCheck` and `SunkenArchive` keep inline `<<replace>>` + manual `#hud-top` refresh, or switch to passage transitions so every stat check / item pickup gets its own History/Undo moment?
3. **iPhone Safari UX (`390×844`):** Any pitfalls with the inline SVG `<g role="button">` tap handling, `100dvh` + sticky HUDs, or SugarCube's `#ui-dialog` Saves modal on iOS Safari?
4. **Scale-readiness for Tickets 05–08:** Is this multi-file Twee 3 folder layout clean enough to scale to a 10–20+ hour campaign and be linted by the upcoming multi-file `.twee` CLI linter (`Ticket 08`)?
