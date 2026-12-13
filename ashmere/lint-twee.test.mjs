import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  parseTweeContent,
  lintPassages,
  lintTweeDirectory,
} from './lint-twee.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function lintInline(tweeText, options = {}) {
  const passages = parseTweeContent(tweeText, 'inline.twee');
  return lintPassages(passages, options);
}

describe('lint-twee', () => {
  it('passes cleanly on the ashmere campaign source', () => {
    const result = lintTweeDirectory(path.join(__dirname, 'src'));
    assert.equal(result.valid, true, JSON.stringify(result.errors, null, 2));
    assert.equal(result.startPassage, 'Title');
    assert.ok(result.passageCount >= 10);
    assert.ok(result.declaredVarCount >= 10);
  });

  it('catches dead [[link]], <<goto>>, <<include>>, and data-passage / data-map-passage targets', () => {
    const result = lintInline(`
:: StoryData
{ "start": "Start" }

:: StoryInit
<<set $ok = true>>

:: Start
[[Go nowhere|MissingLink]]
<<goto "MissingGoto">>
<<include "MissingInclude">>
<<link "Click" "MissingTwoArg">><</link>>
<div data-passage="MissingHud"></div>
<g data-map-passage="MissingSpoke"></g>
    `);

    assert.equal(result.valid, false);
    const deadTargets = result.errors
      .filter((e) => e.code === 'DEAD_LINK')
      .map((e) => e.target)
      .sort();

    assert.deepEqual(deadTargets, [
      'MissingGoto',
      'MissingHud',
      'MissingInclude',
      'MissingLink',
      'MissingSpoke',
      'MissingTwoArg',
    ]);
  });

  it('supports ->, <-, setter links, and ignores external URLs and dynamic targets', () => {
    const result = lintInline(`
:: StoryData
{ "start": "Hub" }

:: StoryInit
<<set $next = "End">>

:: Hub
[[Arrow forward->Mid]]
[[End<-Arrow back]]
[[With setter|Mid][$next = "Mid"]]
[[External|https://example.com]]
[[Dynamic|$next]]

:: Mid
[[Finish|End]]

:: End
Done.
    `);

    assert.equal(result.valid, true, JSON.stringify(result.errors, null, 2));
  });

  it('catches unreachable orphan passages while exempting special passages and non-narrative tags', () => {
    const result = lintInline(`
:: StoryTitle
Test

:: StoryData
{ "start": "Hub" }

:: StoryInit
<<set $a = 1>>

:: StoryInterface
<div data-passage="HudTop"></div>

:: HudTop [nobr]
HUD

:: Helpers [widget]
<<widget "noop">><</widget>>

:: Styles [stylesheet]
body { color: #eee; }

:: Hub
[[Go|Spoke]]

:: Spoke
Done.

:: ForgottenRoom
Nobody can reach me.
    `);

    assert.equal(result.valid, false);
    const orphans = result.errors
      .filter((e) => e.code === 'ORPHAN_PASSAGE')
      .map((e) => e.passage);

    assert.deepEqual(orphans, ['ForgottenRoom']);
  });

  it('catches undeclared or misspelled $variables in passages and State.variables in [script]', () => {
    const result = lintInline(`
:: StoryData
{ "start": "Hub" }

:: StoryInit
<<set $grit = 2>>

:: StoryScript [script]
var $jqueryEl = $(".foo");
console.log(State.variables.grit, State.variables.grittTypo);

:: Hub
Grit is $grit, but $girt is misspelled. Cost is $5.
/* Commented $ignoredVar should not error */
    `);

    assert.equal(result.valid, false);
    const undeclared = result.errors
      .filter((e) => e.code === 'UNDECLARED_VAR')
      .map((e) => e.variable)
      .sort();

    assert.deepEqual(undeclared, ['$girt', '$grittTypo']);
  });

  it('respects allowVars option for externally declared variables', () => {
    const result = lintInline(
      `
:: StoryData
{ "start": "Hub" }

:: StoryInit
<<set $grit = 2>>

:: Hub
Grit: $grit, Debug: $debugFlag
      `,
      { allowVars: ['debugFlag'] }
    );

    assert.equal(result.valid, true, JSON.stringify(result.errors, null, 2));
  });

  it('catches SugarCube macros embedded inside HTML/SVG opening tags', () => {
    const result = lintInline(`
:: StoryData
{ "start": "Hub" }

:: StoryInit
<<set $ok = true>>

:: Hub
<div class="callout-box <<if $ok>>is-success<</if>>">Broken</div>
<<set _cls = $ok ? "is-success" : "is-fail">>
<div @class="_cls">Valid</div>
    `);

    assert.equal(result.valid, false);
    const macroTagErrors = result.errors.filter((e) => e.code === 'MACRO_IN_HTML_TAG');
    assert.equal(macroTagErrors.length, 1);
  });

  it('catches duplicate passage names across files', () => {
    const p1 = parseTweeContent(':: StoryData\n{"start":"Hub"}\n:: StoryInit\n:: Hub\nHi', 'a.twee');
    const p2 = parseTweeContent(':: Hub\nDuplicate', 'b.twee');
    const result = lintPassages([...p1, ...p2]);

    assert.equal(result.valid, false);
    assert.ok(result.errors.some((e) => e.code === 'DUPLICATE_PASSAGE' && e.passage === 'Hub'));
  });

  it('enforces cross-seam hard errors (spotting, NPC/district/item IDs) and non-blocking warnings (unspotted)', () => {
    const result = lintInline(
      `
:: StoryData
{ "start": "Hub" }

:: StoryInit
<<set $items = []>>

:: Hub
<<districtBanner "typo-ward">>
<<npcChip "ghost-npc">>
<<run setup.domain.gainItem(State.variables, "bogus-item")>>
[[Next|UnspottedScene]]

:: UnspottedScene
Hello.
      `,
      {
        context: {
          registries: {
            districts: { 'lantern-square': { passage: 'Hub' } },
            npcs: { 'maren-voss': { portrait: 'assets/art/portraits/maren-voss.webp' } },
            items: { 'regency-writ': { name: 'Writ' } },
            storylets: [{ id: 's1', district: 'lantern-square', passage: 'MissingStorylet' }],
            audioTracks: { 'bed-lantern-square': { url: 'assets/audio/web/beds/bed-lantern-square.m4a', loop: true } },
            spotting: {
              Hub: { bed: 'missing-track', cue: null },
              DeletedPassage: { bed: 'bed-lantern-square', cue: null },
            },
          },
          assetsDir: null,
        },
      }
    );

    assert.equal(result.valid, false);
    const errCodes = new Set(result.errors.map((e) => e.code));
    assert.ok(errCodes.has('UNKNOWN_DISTRICT_ID'));
    assert.ok(errCodes.has('UNKNOWN_NPC_ID'));
    assert.ok(errCodes.has('UNKNOWN_ITEM_ID'));
    assert.ok(errCodes.has('DEAD_STORYLET_PASSAGE'));
    assert.ok(errCodes.has('DEAD_SPOTTING_PASSAGE'));
    assert.ok(errCodes.has('UNKNOWN_AUDIO_TRACK'));
    assert.ok(result.warnings.some((w) => w.code === 'UNSPOTTED_PASSAGE' && w.passage === 'UnspottedScene'));
  });

  it('catches @data-passage= dynamic link trap', () => {
    const result = lintInline(`
:: StoryData
{ "start": "Hub" }

:: StoryInit

:: Hub
<<set _t = "Hub">>
<a @data-passage="_t">Broken</a>
    `);

    assert.equal(result.valid, false);
    assert.ok(result.errors.some((e) => e.code === 'DYNAMIC_DATA_PASSAGE'));
  });
});
