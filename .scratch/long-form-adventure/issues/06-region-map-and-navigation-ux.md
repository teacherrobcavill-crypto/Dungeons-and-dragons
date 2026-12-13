# Design clickable hub/region map and session navigation UX

Type: grilling
Status: resolved
Assignee: robcavill
Blocked by: 04

## Question

Grounded in the hub and region concept from [Define adventure premise, setting, tone, and multi-act structure](04-creative-direction-and-act-structure.md), define the player-facing navigation and session UX:

1. **Clickable region/hub map**: What does the map show (discovered locations, active leads/rumors, locked/changed areas, current location), and when can the player open it?
2. **World progression**: How does returning to a hub or earlier location show that time has passed or previous choices changed the world (e.g., act phases, day/time-slot progression, or event flags)?
3. **Saves & undo/rewind**: How should multi-slot saves, autosave, and step-by-step undo/rewind work for a 10–20+ hour story (including whether undo is always unrestricted or bounded)?

## Answer

- **Clickable Region/Hub Map (Modal SVG)**:
  - **Always viewable, free-roam travel**: The **Map** button is always openable as a read-only orientation reference (even mid-scene or during Act IV in the Drowned Vaults). Fast-travel is active only during free-roam; mid-scene or Act IV shows a brief in-world note (e.g., *"Finish what's before you first"* / *"The way back is sealed"*) instead of a Travel button.
  - **Discovery & visual cues**: **Lantern Square + all 6 spoke districts** are visible on the town chart from arrival (differentiating **Unvisited/Muted** vs. **Visited**), with only **The Sealed Sluice / Drowned Vaults** hidden until uncovered in Act III. Each node shows three minimal visual cues: (1) **Current Location** marker, (2) **Active Lead / New Scene** warm pip when something new awaits there, and (3) **Ward Lantern Status** (*Lit / Rationed / Dark*).
  - **Mobile tap-to-inspect card**: Tapping a node selects it and reveals a compact 2-line footer card inside the map modal (District name, Ward Lantern status, 1-line lead/rumor reminder or hazard warning, and an explicit `Travel here` button) to prevent accidental fat-finger travel on mobile.
  - **Direct travel & *Dark* districts**: Players travel **directly between any unlocked districts** (no mandatory "return to Lantern Square first" click-tax, unless a specific story beat intercepts the road). Districts whose Ward Lantern goes **Dark** in Act II/III remain **enterable as hazardous zones**—the inspect card warns *"Lantern out — entering risks Stillness Exposure"*, letting the player spend 1 Cinder-Salt to stay Clear or accept Stillness Exposure. Only genuinely barred areas (e.g., Drowned Vaults before Act III) are hard-locked.
- **World Progression & Revisiting Districts**:
  - **Act Phase + Event Flags only**: No artificial day/night or Watch clock. Returning to Lantern Square or a spoke reflects concrete world state (Act phase, curfew checkpoints, extinguished lanterns, faction shifts).
  - **First-visit vs. routine revisit prose**: Full evocative arrival prose on first visit and on the first visit after an Act or major world shift; routine revisits show a **short 1–2 sentence state-aware ambient vignette**. Choices clearly distinguish **new/unread leads** from already-exhausted background actions, and quietly signal when a district currently has nothing new to uncover.
  - **Act Bottleneck signposting**: Bottleneck choices carry a clear inline tag (e.g., `[Advances to Act II]`) plus an in-prose cue if other leads remain—with **no modal confirmation popup** (avoiding extra tap friction; `Undo` already lets the player step back).
- **Saves, Autosave, Undo/Rewind & Bottom Bar**:
  - **Saves modal**: **1 silent Autosave** (updated on every passage transition, with `Continue` on launch) + **8 manual save slots** (auto-labeled `Act · Location`, optionally renameable) + one-tap **Export / Import Save File** buttons (with a quiet, non-blocking nudge at Act breaks to back up to iPhone Files against iOS Safari `localStorage` eviction).
  - **Always-on rolling Undo**: Unrestricted **30–40 step rolling Undo** (never artificially disabled during tense scenes).
  - **Minimal 3-button bottom bar**: Strictly **`Undo`**, **`Map`**, and **`Saves`** by default; a quiet **`Redo`** button appears next to `Undo` *only* when forward history exists, and `Restart` is tucked inside the `Saves` modal.
