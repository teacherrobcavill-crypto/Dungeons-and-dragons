# Map: The Surveyor Saga — Overarching Arc & Multi-Adventure Framework

- **Label**: `wayfinder:map`

## Destination

Produce a canonical **Saga Bible & Carryover Spec** (`ashmere/docs/saga-bible.md`) — plus `ashmere/docs/GLOSSARY.md` updates and a post-climax **Ashmere Act IV Epilogue** blueprint — that locks:
1. A compelling overarching narrative for why the protagonist is thrust from adventure to adventure across wildly varied high-fantasy worlds, playing out a specific local identity/role in each world while carrying a deeper internal arc;
2. How **1 new speaking, people-like companion (Witness) per adventure** (starting with Nessa Kestrel from Ashmere) alongside animal/mechanical/elemental pet companions travel and participate across leaps via the Companion Log;
3. How an epilogue after Ashmere Act IV cleanly launches the saga from all four existing `P8` endings without rewriting Acts I–IV; and
4. A reusable **Adventure Blueprint** stress-tested against 2–3 wildly contrasting future adventure concepts.

## Notes

- **Genre ceiling (locked, revised)**: **High fantasy only, wildly varied flavors** — e.g. season-bound elven courts, a dwarven mountain-pact hold, sky-island kingdoms, a god-king desert empire, a dragon-tithed realm. Ashmere is the grim, low-magic Book 1 that opens into larger magic. (Supersedes the earlier full genre-hopping lock.)
- **Protagonist identity (locked)**: Keeps **player-chosen name, pronouns, and Calling** carried over from Ashmere (`GLOSSARY.md`). Each adventure casts the protagonist into a specific local identity/role they must play out, while their internal overarching identity and purpose persist across leaps.
- **Companions & no home base (locked)**: **1 new Witness** (human or people-like: elf, dwarf, centaur; never a pure animal) is gained per adventure (starting with **Nessa Kestrel** from Ashmere), alongside animal/mechanical/elemental pet companions. **No persistent physical home base / waystation** — companions are tracked as **Companion Log** entries rather than living in a between-leaps hub.
- **Ashmere untouched (locked)**: Acts I–IV of Ashmere remain completely untouched; the saga launches via a **post-climax Act IV Epilogue** hook.
- **No default world revisiting (locked)**: Past worlds (like Ashmere) are not revisited by default after a leap; returning happens only if vital to the overarching story arc.
- **Skills to consult**: `grilling` and `domain-modeling` (updating `ashmere/docs/GLOSSARY.md` inline as canonical saga terms crystallize), plus `prototype` for stress-testing future adventure concepts.
- **Standing design rule**: Restrict HITL grilling to narrative, UX, and player-visible experience; keep save-file/engine plumbing out of this map.

## Decisions so far

<!-- One line per resolved ticket: [Ticket Title](issues/NN-slug.md): one-line gist -->

- [Define the protagonist's overarching narrative and the Leap mechanism](issues/01-protagonist-premise-and-leap-mechanism.md): The Ledger of Compacts draws the Surveyor (own body, unexplained local Cover, no brief) through the Stillness to worlds with rotting Compacts; each adventure ends in a Reconciliation then a Leap; endgame audits the Ledger itself and recovers the Surveyor's forgotten Open Account. Genre relocked to varied high fantasy.
- [Decide who speaks for the Ledger: recurring guide, rival, or antagonist](issues/07-the-ledgers-face-guide-rival-antagonist.md): No in-world guide; **The Tallyman** (original Ledger-clerk) appears only between Leaps to stamp Reconciliations and leak fragments of the Open Account. **The Bailiff** (rival Surveyor serving the distant **Custodians**) escalates sparsely across worlds via ruthless **Foreclosure** while hunting the Surveyor's Open Account.
- [Design human and pet companion carryover across leaps (no home base)](issues/02-companion-carryover-and-companion-log.md): Active squad leaps in flesh and blood (Cover-veiled to locals); benched human **Witnesses** and pets rest dreamlessly in **The Margin** (no home base), stepping out for major story thresholds. Witnesses are speaking cross-world voices; pets are expressive non-speaking allies. Nessa always joins (Trust shapes *why*), all recruited pets carry over, and each Witness gets an epilogue handover with an endgame return promise.
- [Design the Ashmere Act IV Epilogue bridge into the overarching saga](issues/03-ashmere-act4-epilogue-bridge.md): Post-`Ending_FinalLedger` epilogue lets a season pass so all four `P8` endings genuinely hold (plinth releases in `seat`; fog-door opens from inside the grey room in `merge`), echoes Nessa's `40-endings.twee` beats for her handover and crossing, rolls-call recruited pets into the Margin, introduces **The Tallyman** stamping Ashmere + slipping the first **Open Account** fragment (holding **The Bailiff** for Book 2), and cuts on a high-fantasy Book II Cover hook.
- [Define player-facing cross-adventure progression and growing roster rules](issues/04-cross-adventure-progression-and-roster.md): Continuous vertical progression across books — combat levels climb by `+6` per book (with **Mastery Ranks** at Lv 7+ keeping the 3-move loadout clean, and **Margin** auto-scaling keeping benched/new units within 1 level) and Core Stats climb with a `+3` cap expansion per book alongside permanent **Reconciliation Marks**. Unlimited roster uses **Witnesses / Pets / This World / Pinned** tabs with 100% free-choice squad slots. Identity, Field Trinkets, Trust, Marks, and Open Account fragments carry over; Stillness Exposure and local world state reset per book.
- [Stress-test the saga premise with 2–3 contrasting adventure concepts and a Book 2+ blueprint](issues/05-future-worlds-stress-test-and-adventure-blueprint.md): Premise holds across an elven court, a dwarven hold, and sky isles. Locked the **Adventure Blueprint**; Cover is sensed-never-broken; pets work everywhere (flavour only); Witnesses may be any people-like folk; Bailiff debuts Book 2 and never skips two Books; Nessa is the only always-present voice; world echoes are **Rhymes**, not return triggers.
- [Run Pre-Spec Audit and assemble the Saga Bible & Carryover Spec](issues/06-pre-spec-audit-and-saga-bible-handoff.md): All 19 player-facing guardrails kept. Glossary completed. The canonical [Saga Bible & Carryover Spec](../saga-bible.md) is assembled and the destination is reached.

## Not yet specified

_None. The destination is reached._

## Out of scope

- **Rewriting Ashmere Acts I–IV**: Existing Acts I–IV prose, encounters, and `P1`–`P8` endings stay intact; only a post-climax Act IV Epilogue is in scope.
- **Persistent physical home base / between-leaps hub**: Ruled out; companions live as Companion Log entries.
- **Full Book 2 plotting, prose authoring, or implementation**: Reserved for the [Book 2 Wayfinder map](../book2-wayfinder/map.md).
- **Technical save-carryover & SugarCube multi-book engine plumbing**: Deferred to engineering when Book 2 is built.
- **Non-fantasy genres (sci-fi, noir, historical, clockpunk, etc.)**: Ruled out when the genre ceiling was relocked to high fantasy during [Define the protagonist's overarching narrative and the Leap mechanism](issues/01-protagonist-premise-and-leap-mechanism.md).
- **Arc-vital return conditions**: The story beat that could justify revisiting an earlier world (such as Ashmere) depends on mid-saga and endgame plotting, which this map's destination doesn't reach. It's deferred to the future Book 2+ / endgame planning map; until then the no-revisit default and Rhyme-only echoes hold.
