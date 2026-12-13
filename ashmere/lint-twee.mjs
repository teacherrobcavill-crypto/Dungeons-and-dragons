#!/usr/bin/env node
/**
 * Multi-file Twee 3 / SugarCube 2 CLI Linter
 *
 * Ports MythicBot's static graph validation (`validateAdventureGraph`) to
 * multi-file `.twee` projects. Zero external dependencies.
 *
 * Checks:
 *  1. Start passage existence (from StoryData.start or default "Start") and duplicate passages.
 *  2. Dead passage targets in [[links]], <<goto>>, <<include>>, 2-arg <<link>>/<<button>>,
 *     data-passage / data-map-passage attributes, and literal Story.get / Engine.play calls.
 *  3. Unreachable / orphan passages via BFS from Start, special UI passages, and literal script entrypoints.
 *  4. Undefined / misspelled SugarCube story variables ($var / State.variables.var) not declared in StoryInit.
 *  5. SugarCube macros (<<...>>) embedded inside HTML/SVG opening tags (silently ignored by SugarCube).
 *
 * Usage:
 *   node lint-twee.mjs [srcDir] [--json] [--allow-vars=foo,bar]
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SPECIAL_PASSAGES = new Set([
  'StoryTitle',
  'StoryData',
  'StoryInit',
  'StoryInterface',
  'StoryBanner',
  'StoryDisplayTitle',
  'StorySubtitle',
  'StoryAuthor',
  'StoryCaption',
  'StoryMenu',
  'StoryShare',
  'PassageHeader',
  'PassageFooter',
  'PassageReady',
  'PassageDone',
]);

// Special passages whose outgoing references (e.g. data-passage, <<include>>, [[links]])
// seed reachability for UI shells and header/footer fragments.
const REACHABILITY_ROOT_SPECIALS = new Set([
  'StoryInterface',
  'StoryBanner',
  'StoryCaption',
  'StoryMenu',
  'StoryShare',
  'PassageHeader',
  'PassageFooter',
  'PassageReady',
  'PassageDone',
]);

const NON_NARRATIVE_TAGS = new Set([
  'script',
  'stylesheet',
  'widget',
  'init',
  'orphan-ok',
]);

/**
 * Recursively collect all .twee / .tw files under a directory, sorted deterministically.
 */
export function findTweeFiles(rootDir) {
  const results = [];
  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    entries.sort((a, b) => a.name.localeCompare(b.name));
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist') {
          continue;
        }
        walk(fullPath);
      } else if (entry.isFile() && /\.(twee|tw)$/i.test(entry.name)) {
        results.push(fullPath);
      }
    }
  }
  walk(rootDir);
  return results;
}

/**
 * Parse a Twee 3 passage header line (everything after "::").
 * Format: Name [tag1 tag2] {"position":"100,100"}
 */
export function parsePassageHeader(rawHeader) {
  let rest = rawHeader.trim();

  // Strip optional trailing JSON metadata block: { ... }
  // Match a JSON object at the end of the line (starting with unescaped '{').
  const jsonMatch = rest.match(/(?:^|\s)(\{.*\})\s*$/);
  if (jsonMatch) {
    try {
      JSON.parse(jsonMatch[1]);
      rest = rest.slice(0, rest.length - jsonMatch[0].length).trim();
    } catch {
      // Not valid JSON metadata; leave as part of the header
    }
  }

  // Strip optional trailing [tag1 tag2] block
  const tags = new Set();
  const tagMatch = rest.match(/(?:^|\s)\[([^\]]*)\]\s*$/);
  if (tagMatch) {
    const tagList = tagMatch[1].trim().split(/\s+/).filter(Boolean);
    for (const t of tagList) tags.add(t);
    rest = rest.slice(0, rest.length - tagMatch[0].length).trim();
  }

  // Unescape Twee 3 header escapes
  const name = rest.replace(/\\([[\]{}\\])/g, '$1').trim();
  return { name, tags };
}

/**
 * Parse a single .twee file's text into passage objects.
 */
export function parseTweeContent(content, filePath = '<memory>') {
  const lines = content.split(/\r?\n/);
  const passages = [];
  let current = null;

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^::\s*/.test(line)) {
      if (current) {
        current.body = current.lines.join('\n');
        delete current.lines;
        passages.push(current);
      }
      const { name, tags } = parsePassageHeader(line.replace(/^::\s*/, ''));
      current = {
        name,
        tags,
        file: filePath,
        line: i + 1,
        lines: [],
        body: '',
      };
    } else if (current) {
      current.lines.push(line);
    }
  }

  if (current) {
    current.body = current.lines.join('\n');
    delete current.lines;
    passages.push(current);
  }

  return passages;
}

/**
 * Strip comments while preserving newlines so line offsets remain accurate.
 */
function stripCommentsPreserveLines(text) {
  const blank = (m) => m.replace(/[^\n]/g, ' ');
  return text
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/\/%[\s\S]*?%\//g, blank)
    .replace(/<!--[\s\S]*?-->/g, blank);
}

/**
 * Strip <<script>>...<</script>> blocks while preserving newlines.
 */
function stripScriptMacrosPreserveLines(text) {
  return text.replace(/<<script\b[^>]*>>[\s\S]*?<<\/script>>/gi, (m) => m.replace(/[^\n]/g, ' '));
}

/**
 * Compute 1-based line number within a passage's file given an offset into passage.body.
 */
function lineAtOffset(passage, offset) {
  const prefix = passage.body.slice(0, offset);
  const newlines = (prefix.match(/\n/g) || []).length;
  // passage.line is the ":: Header" line; body starts on passage.line + 1
  return passage.line + 1 + newlines;
}

function isExternalTarget(target) {
  return /^(https?:\/\/|mailto:|tel:|#)/i.test(target);
}

/**
 * Parse a SugarCube wiki link inner content:
 *   [[Target]]
 *   [[Text|Target]]
 *   [[Text->Target]]
 *   [[Target<-Text]]
 * Returns target string or null if dynamic/external.
 */
function extractWikiLinkTarget(inner) {
  let target;
  if (inner.includes('|')) {
    target = inner.split('|').slice(1).join('|').trim();
  } else if (inner.includes('->')) {
    target = inner.split('->').slice(1).join('->').trim();
  } else if (inner.includes('<-')) {
    target = inner.split('<-')[0].trim();
  } else {
    target = inner.trim();
  }
  if (!target || isExternalTarget(target)) return null;
  // Ignore dynamic variable targets like [[Go|$nextPassage]] or [[Go|_next]]
  if (/^[$_]/.test(target)) return null;
  return target;
}

/**
 * Extract all static outgoing passage references from a passage.
 */
export function extractReferences(passage) {
  const refs = [];
  const isScript = passage.tags.has('script');
  const isStylesheet = passage.tags.has('stylesheet');
  if (isStylesheet || passage.name === 'StoryTitle' || passage.name === 'StoryData') {
    return refs;
  }

  const cleaned = stripCommentsPreserveLines(passage.body);

  if (isScript) {
    // Check literal Story.get("Target") / Engine.play("Target")
    const jsRefRe = /\b(?:Story\.get|Engine\.play)\(\s*(['"])([^'"\\]+)\1\s*\)/g;
    let m;
    while ((m = jsRefRe.exec(cleaned)) !== null) {
      refs.push({
        target: m[2].trim(),
        kind: 'script',
        line: lineAtOffset(passage, m.index),
      });
    }
    return refs;
  }

  // 1. Wiki links: [[...]] (optional trailing setter [...])
  // Ignore images [img[...]] by ensuring not preceded by [img
  const wikiRe = /(?<!\[img)\[\[([^\[\]]+)\]\](?:\[[^\]]*\])?/g;
  let m;
  while ((m = wikiRe.exec(cleaned)) !== null) {
    const target = extractWikiLinkTarget(m[1]);
    if (target) {
      refs.push({
        target,
        kind: 'link',
        line: lineAtOffset(passage, m.index),
      });
    }
  }

  // 2. <<goto "Target">> and <<include "Target">> (literal quoted strings)
  const macroSingleRe = /<<(goto|include)\s+(['"])([^'"\\]+)\2\s*>>/gi;
  while ((m = macroSingleRe.exec(cleaned)) !== null) {
    refs.push({
      target: m[3].trim(),
      kind: `<<${m[1].toLowerCase()}>>`,
      line: lineAtOffset(passage, m.index),
    });
  }

  // 3. 2-arg <<link "Text" "Target">> or <<button "Text" "Target">>
  const macroTwoArgRe = /<<(link|button)\s+(?:'[^'\\]*'|"[^"\\]*")\s+(['"])([^'"\\]+)\2\s*>>/gi;
  while ((m = macroTwoArgRe.exec(cleaned)) !== null) {
    refs.push({
      target: m[3].trim(),
      kind: `<<${m[1].toLowerCase()}>>`,
      line: lineAtOffset(passage, m.index),
    });
  }

  // 3b. <<battleEncounter "encounterId" "WinPassage" "LosePassage" ...>>
  const battleEncounterRe = /<<battleEncounter\s+(?:'[^'\\]*'|"[^"\\]*")\s+(['"])([^'"\\]+)\1\s+(['"])([^'"\\]+)\3[^>]*>>/gi;
  while ((m = battleEncounterRe.exec(cleaned)) !== null) {
    const line = lineAtOffset(passage, m.index);
    refs.push({ target: m[2].trim(), kind: "<<battleEncounter>>", line });
    refs.push({ target: m[4].trim(), kind: "<<battleEncounter>>", line });
  }

  // 4. HTML/SVG data-passage="..." and data-map-passage="..."
  const attrRe = /\b(data-(?:map-)?passage)\s*=\s*(['"])([^'"\\]+)\2/gi;
  while ((m = attrRe.exec(cleaned)) !== null) {
    refs.push({
      target: m[3].trim(),
      kind: m[1].toLowerCase(),
      line: lineAtOffset(passage, m.index),
    });
  }

  return refs;
}

/**
 * Extract declared story variables from StoryInit and [init]/[script] State.variables assignments.
 */
export function extractDeclaredVariables(passages, allowVars = []) {
  const declared = new Set(allowVars);

  for (const p of passages) {
    const cleaned = stripCommentsPreserveLines(p.body);

    if (p.name === 'StoryInit' || p.tags.has('init')) {
      // Any $var referenced inside StoryInit (e.g. <<set $grit = 2>>, <<set $a = 1, $b = 2>>)
      const varRe = /(?<![\\$])\$([A-Za-z_][A-Za-z0-9_]*)/g;
      let m;
      while ((m = varRe.exec(cleaned)) !== null) {
        declared.add(m[1]);
      }
      // Also State.variables.foo = ...
      const stateAssignRe = /\bState\.variables\.([A-Za-z_][A-Za-z0-9_]*)\s*=/g;
      while ((m = stateAssignRe.exec(cleaned)) !== null) {
        declared.add(m[1]);
      }
    } else if (p.tags.has('script')) {
      // Allow State.variables.foo = ... declarations in [script] passages
      const stateAssignRe = /\bState\.variables\.([A-Za-z_][A-Za-z0-9_]*)\s*=/g;
      let m;
      while ((m = stateAssignRe.exec(cleaned)) !== null) {
        declared.add(m[1]);
      }
    }
  }

  return declared;
}

/**
 * Extract story variable references from a passage.
 */
export function extractVariableUses(passage) {
  const uses = [];
  if (
    passage.tags.has('stylesheet') ||
    passage.name === 'StoryTitle' ||
    passage.name === 'StoryData' ||
    passage.name === 'StoryInit' ||
    passage.tags.has('init')
  ) {
    return uses;
  }

  const cleaned = stripCommentsPreserveLines(passage.body);

  if (passage.tags.has('script')) {
    const stateRe = /\bState\.variables\.([A-Za-z_][A-Za-z0-9_]*)/g;
    let m;
    while ((m = stateRe.exec(cleaned)) !== null) {
      uses.push({ name: m[1], line: lineAtOffset(passage, m.index) });
    }
    return uses;
  }

  // Check State.variables.foo inside <<script>> blocks first
  const scriptBlockRe = /<<script\b[^>]*>>([\s\S]*?)<<\/script>>/gi;
  let sm;
  while ((sm = scriptBlockRe.exec(cleaned)) !== null) {
    const stateRe = /\bState\.variables\.([A-Za-z_][A-Za-z0-9_]*)/g;
    let vm;
    while ((vm = stateRe.exec(sm[1])) !== null) {
      uses.push({ name: vm[1], line: lineAtOffset(passage, sm.index + vm.index) });
    }
  }

  // Check $var outside <<script>> blocks
  const withoutScripts = stripScriptMacrosPreserveLines(cleaned);
  const varRe = /(?<![\\$])\$([A-Za-z_][A-Za-z0-9_]*)/g;
  let m;
  while ((m = varRe.exec(withoutScripts)) !== null) {
    uses.push({ name: m[1], line: lineAtOffset(passage, m.index) });
  }

  return uses;
}

/**
 * Detect SugarCube macros (<<...>>) placed inside HTML/SVG opening tags,
 * e.g. <div class="box <<if $ok>>is-ok<</if>>">.
 */
export function findMacrosInHtmlTags(passage) {
  if (
    passage.tags.has('script') ||
    passage.tags.has('stylesheet') ||
    passage.name === 'StoryTitle' ||
    passage.name === 'StoryData'
  ) {
    return [];
  }

  const cleaned = stripScriptMacrosPreserveLines(stripCommentsPreserveLines(passage.body));
  const issues = [];

  // Match an HTML/SVG opening tag that contains a SugarCube macro `<<` before its closing `>`
  // Walks character-by-character so nested `<<...>>` inside quoted attributes are handled cleanly.
  for (let i = 0; i < cleaned.length; i += 1) {
    if (cleaned[i] === '<' && /[A-Za-z]/.test(cleaned[i + 1] || '')) {
      // Ensure this isn't the second '<' of a '<<macro>>'
      if (i > 0 && cleaned[i - 1] === '<') continue;

      let j = i + 1;
      let inQuote = null;
      let foundMacro = false;

      while (j < cleaned.length) {
        const ch = cleaned[j];
        if (inQuote) {
          if (ch === '\\') {
            j += 2;
            continue;
          }
          if (ch === '<' && cleaned[j + 1] === '<') {
            foundMacro = true;
          }
          if (ch === inQuote) {
            inQuote = null;
          }
        } else {
          if (ch === '"' || ch === "'") {
            inQuote = ch;
          } else if (ch === '<' && cleaned[j + 1] === '<') {
            foundMacro = true;
          } else if (ch === '>') {
            // Skip past '>>' if we're inside a macro inside the tag
            if (cleaned[j + 1] === '>') {
              j += 2;
              continue;
            }
            break;
          }
        }
        j += 1;
      }

      if (foundMacro) {
        const tagSnippet = cleaned.slice(i, Math.min(j + 1, i + 80)).replace(/\s+/g, ' ');
        issues.push({
          line: lineAtOffset(passage, i),
          snippet: tagSnippet,
        });
      }
      i = j;
    }
  }

  return issues;
}

/**
 * Load pure JS project registries from srcDir/00-config/ if present.
 */
export function loadProjectContext(srcDir, options = {}) {
  const absDir = path.resolve(srcDir);
  const configDir = path.join(absDir, '00-config');
  const pureFiles = ['01-domain.js', '03-audio-tracks.js', '04-audio-resolver.js'];
  const setup = {};
  const State = { variables: {} };
  let loadedAny = false;

  for (const name of pureFiles) {
    const filePath = path.join(configDir, name);
    if (!fs.existsSync(filePath)) continue;
    const code = fs.readFileSync(filePath, 'utf8');
    const fn = new Function('setup', 'State', code);
    fn(setup, State);
    loadedAny = true;
  }

  const assetsDir = options.assetsDir ?? path.join(path.dirname(absDir), 'assets');
  if (!loadedAny) {
    return { registries: null, assetsDir: fs.existsSync(assetsDir) ? assetsDir : null };
  }

  return {
    registries: {
      districts: setup.domain ? setup.domain.DISTRICTS : null,
      npcs: setup.domain ? setup.domain.NPCS : null,
      items: setup.domain ? setup.domain.ITEMS : null,
      storylets: setup.domain ? setup.domain.STORYLETS : null,
      audioTracks: setup.AUDIO_TRACKS || null,
      spotting: setup.audioResolver ? setup.audioResolver.SPOTTING : null,
    },
    assetsDir: fs.existsSync(assetsDir) ? assetsDir : null,
  };
}

/**
 * Extract cross-seam ID and art references from a passage body.
 */
function extractCrossSeamRefs(passage) {
  const refs = { npcs: [], districts: [], items: [], plates: [] };
  if (passage.tags.has('script') || passage.tags.has('stylesheet') || passage.tags.has('widget')) {
    return refs;
  }
  const lines = passage.body.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineNum = passage.line + 1 + i;

    for (const m of line.matchAll(/<<npcChip\s+["']([^"']+)["']\s*>>/g)) {
      refs.npcs.push({ id: m[1], line: lineNum });
    }
    for (const m of line.matchAll(/<<(?:districtBanner|hubStorylets)\s+["']([^"']+)["']\s*>>/g)) {
      refs.districts.push({ id: m[1], line: lineNum });
    }
    for (const m of line.matchAll(/<<plate\s+["']([^"']+)["']/g)) {
      refs.plates.push({ path: m[1], line: lineNum });
    }
    for (const m of line.matchAll(/(?:\$items\.includes|\$items\.push|\$items\.delete|(?:gainItem|consumeItem|hasItem)\s*\(\s*State\.variables\s*,)\s*["']([^"']+)["']/g)) {
      refs.items.push({ id: m[1], line: lineNum });
    }
  }
  return refs;
}

/**
 * Lint a list of parsed passages (pure function for easy unit testing).
 */
export function lintPassages(passages, options = {}) {
  const errors = [];
  const warnings = [];
  const allowVars = options.allowVars || [];
  const context = options.context || null;
  const registries = context && context.registries ? context.registries : null;
  const assetsDir = context && context.assetsDir ? context.assetsDir : null;

  if (!passages || passages.length === 0) {
    return {
      valid: false,
      passageCount: 0,
      declaredVarCount: 0,
      errors: [{ code: 'NO_PASSAGES', message: 'No passages found.' }],
      warnings,
    };
  }

  // 1. Index passages & detect duplicates
  const passageMap = new Map();
  for (const p of passages) {
    if (!p.name) {
      errors.push({
        code: 'EMPTY_PASSAGE_NAME',
        file: p.file,
        line: p.line,
        message: `${p.file}:${p.line} Passage header has an empty name.`,
      });
      continue;
    }
    if (passageMap.has(p.name)) {
      const first = passageMap.get(p.name);
      errors.push({
        code: 'DUPLICATE_PASSAGE',
        file: p.file,
        line: p.line,
        passage: p.name,
        message: `${p.file}:${p.line} Duplicate passage "${p.name}" (first defined at ${first.file}:${first.line}).`,
      });
    } else {
      passageMap.set(p.name, p);
    }
  }

  // 2. Determine start passage from StoryData
  let startPassage = 'Start';
  const storyData = passageMap.get('StoryData');
  if (storyData) {
    try {
      const parsed = JSON.parse(storyData.body);
      if (parsed && typeof parsed.start === 'string' && parsed.start.trim()) {
        startPassage = parsed.start.trim();
      }
    } catch (err) {
      errors.push({
        code: 'INVALID_STORY_DATA',
        file: storyData.file,
        line: storyData.line,
        message: `${storyData.file}:${storyData.line} StoryData contains invalid JSON: ${err.message}`,
      });
    }
  }

  if (!passageMap.has(startPassage)) {
    errors.push({
      code: 'MISSING_START',
      message: `Start passage "${startPassage}" does not exist.`,
    });
  }

  // 3. Extract references & check dead targets
  const adjacency = new Map();
  const scriptRoots = new Set();

  for (const p of passageMap.values()) {
    const refs = extractReferences(p);
    const targets = [];

    for (const ref of refs) {
      if (!passageMap.has(ref.target)) {
        errors.push({
          code: 'DEAD_LINK',
          file: p.file,
          line: ref.line,
          passage: p.name,
          target: ref.target,
          message: `${p.file}:${ref.line} Passage "${p.name}" (${ref.kind}) points to missing passage "${ref.target}".`,
        });
      } else {
        targets.push(ref.target);
        if (p.tags.has('script')) {
          scriptRoots.add(ref.target);
        }
      }
    }
    adjacency.set(p.name, targets);
  }

  // 3b. Cross-seam registry & spotting graph integration
  if (registries) {
    if (registries.districts) {
      for (const [did, d] of Object.entries(registries.districts)) {
        if (!d.passage) continue;
        if (!passageMap.has(d.passage)) {
          errors.push({
            code: 'DEAD_DISTRICT_PASSAGE',
            target: d.passage,
            message: `01-domain.js District "${did}" points to missing passage "${d.passage}".`,
          });
        } else {
          scriptRoots.add(d.passage);
        }
      }
    }

    if (registries.storylets && registries.districts) {
      for (const s of registries.storylets) {
        if (!passageMap.has(s.passage)) {
          errors.push({
            code: 'DEAD_STORYLET_PASSAGE',
            target: s.passage,
            message: `01-domain.js Storylet "${s.id}" points to missing passage "${s.passage}".`,
          });
          continue;
        }
        const hub = registries.districts[s.district];
        if (!hub) {
          errors.push({
            code: 'UNKNOWN_DISTRICT_ID',
            message: `01-domain.js Storylet "${s.id}" references unknown district "${s.district}".`,
          });
        } else if (adjacency.has(hub.passage)) {
          adjacency.get(hub.passage).push(s.passage);
        }
      }
    }

    if (registries.spotting) {
      for (const [pName, spec] of Object.entries(registries.spotting)) {
        if (!passageMap.has(pName)) {
          errors.push({
            code: 'DEAD_SPOTTING_PASSAGE',
            target: pName,
            message: `04-audio-resolver.js SPOTTING references missing passage "${pName}".`,
          });
        }
        if (registries.audioTracks) {
          for (const ch of ['bed', 'cue', 'stinger']) {
            if (spec[ch] && !registries.audioTracks[spec[ch]]) {
              errors.push({
                code: 'UNKNOWN_AUDIO_TRACK',
                message: `04-audio-resolver.js SPOTTING["${pName}"].${ch} references unknown track "${spec[ch]}".`,
              });
            }
          }
        }
      }
    }
  }

  // 4. BFS reachability (orphan detection)
  // Also scan 00-config/*.js for literal Story.get("Target") / Engine.play("Target") roots
  const cfgRootDir = options.srcDir;
  if (cfgRootDir) {
    const cfgDir = path.join(cfgRootDir, '00-config');
    if (fs.existsSync(cfgDir)) {
      const jsFiles = fs.readdirSync(cfgDir).filter((f) => f.endsWith('.js'));
      const jsNavRe = /\b(?:Story\.get|Engine\.play)\(\s*(['"])([^'"\\]+)\1\s*\)/g;
      for (const jsFile of jsFiles) {
        const jsText = fs.readFileSync(path.join(cfgDir, jsFile), 'utf8');
        let jm;
        while ((jm = jsNavRe.exec(jsText)) !== null) {
          scriptRoots.add(jm[2].trim());
        }
      }
    }
  }

  const visited = new Set();
  const queue = [];

  function enqueue(name) {
    if (passageMap.has(name) && !visited.has(name)) {
      visited.add(name);
      queue.push(name);
    }
  }

  enqueue(startPassage);
  for (const special of REACHABILITY_ROOT_SPECIALS) {
    enqueue(special);
  }
  for (const root of scriptRoots) {
    enqueue(root);
  }

  while (queue.length > 0) {
    const curr = queue.shift();
    for (const next of adjacency.get(curr) || []) {
      enqueue(next);
    }
  }

  for (const p of passageMap.values()) {
    if (visited.has(p.name)) continue;
    if (SPECIAL_PASSAGES.has(p.name)) continue;
    if ([...p.tags].some((t) => NON_NARRATIVE_TAGS.has(t))) continue;

    errors.push({
      code: 'ORPHAN_PASSAGE',
      file: p.file,
      line: p.line,
      passage: p.name,
      message: `${p.file}:${p.line} Orphan passage "${p.name}" is unreachable from "${startPassage}".`,
    });
  }

  // 5. Undefined / misspelled SugarCube story variables ($var)
  const declaredVars = extractDeclaredVariables([...passageMap.values()], allowVars);
  const hasStoryInit = passageMap.has('StoryInit');
  if (!hasStoryInit) {
    warnings.push({
      code: 'MISSING_STORY_INIT',
      message: 'No StoryInit passage found; any $variable usage will be flagged as undeclared unless allowlisted.',
    });
  }

  for (const p of passageMap.values()) {
    const uses = extractVariableUses(p);
    const seenInPassage = new Set();
    for (const use of uses) {
      if (!declaredVars.has(use.name)) {
        const dedupeKey = `${use.name}:${use.line}`;
        if (seenInPassage.has(dedupeKey)) continue;
        seenInPassage.add(dedupeKey);
        errors.push({
          code: 'UNDECLARED_VAR',
          file: p.file,
          line: use.line,
          passage: p.name,
          variable: `$${use.name}`,
          message: `${p.file}:${use.line} Passage "${p.name}" references undeclared variable "$${use.name}" (not initialized in StoryInit).`,
        });
      }
    }
  }

  // 5b. Ban raw window.AshmereBattlefield access inside .twee passages (must go through setup.battle / <<battleEncounter>>)
  for (const p of passageMap.values()) {
    if (p.tags.has('script')) continue;
    const rawBfRe = /\bwindow\.AshmereBattlefield\b/g;
    let bm;
    while ((bm = rawBfRe.exec(p.body)) !== null) {
      const line = lineAtOffset(p, bm.index);
      errors.push({
        code: 'RAW_BATTLEFIELD_LEAK',
        file: p.file,
        line,
        passage: p.name,
        message: `${p.file}:${line} Passage "${p.name}" accesses window.AshmereBattlefield directly; use setup.battle or <<battleEncounter>> instead.`,
      });
    }
  }

  // 6. Macros inside HTML/SVG opening tags & @data-passage trap
  for (const p of passageMap.values()) {
    const tagIssues = findMacrosInHtmlTags(p);
    for (const issue of tagIssues) {
      errors.push({
        code: 'MACRO_IN_HTML_TAG',
        file: p.file,
        line: issue.line,
        passage: p.name,
        message: `${p.file}:${issue.line} Passage "${p.name}" embeds a SugarCube <<macro>> inside an HTML/SVG opening tag (use @attribute directive instead): ${issue.snippet}`,
      });
    }
    if (!p.tags.has('script') && !p.tags.has('stylesheet')) {
      const lines = p.body.split(/\r?\n/);
      for (let i = 0; i < lines.length; i++) {
        if (/@data-passage\s*=/.test(lines[i])) {
          errors.push({
            code: 'DYNAMIC_DATA_PASSAGE',
            file: p.file,
            line: p.line + 1 + i,
            passage: p.name,
            message: `${p.file}:${p.line + 1 + i} Passage "${p.name}" uses @data-passage= (SugarCube does not bind dynamic passage links via @data-passage; use <<link _text _target>> instead).`,
          });
        }
      }
    }
  }

  // 7. Cross-seam ID validation (hard errors) & disk asset / spotting coverage (warnings only)
  if (registries) {
    const seenMissingAssets = new Set();
    const warnMissingAsset = (code, relPath, detail) => {
      if (seenMissingAssets.has(relPath)) return;
      seenMissingAssets.add(relPath);
      warnings.push({ code, message: detail });
    };

    for (const p of passageMap.values()) {
      const xref = extractCrossSeamRefs(p);
      if (registries.npcs) {
        for (const ref of xref.npcs) {
          if (!registries.npcs[ref.id]) {
            errors.push({
              code: 'UNKNOWN_NPC_ID',
              file: p.file,
              line: ref.line,
              passage: p.name,
              message: `${p.file}:${ref.line} Passage "${p.name}" <<npcChip "${ref.id}">> is not in NPCS registry.`,
            });
          }
        }
      }
      if (registries.districts) {
        for (const ref of xref.districts) {
          if (!registries.districts[ref.id]) {
            errors.push({
              code: 'UNKNOWN_DISTRICT_ID',
              file: p.file,
              line: ref.line,
              passage: p.name,
              message: `${p.file}:${ref.line} Passage "${p.name}" references unknown district "${ref.id}".`,
            });
          } else if (assetsDir) {
            const bannerRel = registries.districts[ref.id].art || `assets/art/districts/${ref.id}.webp`;
            const bannerFile = path.join(path.dirname(assetsDir), bannerRel);
            if (!fs.existsSync(bannerFile)) {
              warnMissingAsset(
                'MISSING_ART_ASSET',
                bannerFile,
                `Missing district banner art: ${bannerRel}`
              );
            }
          }
        }
      }
      if (registries.items) {
        for (const ref of xref.items) {
          if (!registries.items[ref.id]) {
            errors.push({
              code: 'UNKNOWN_ITEM_ID',
              file: p.file,
              line: ref.line,
              passage: p.name,
              message: `${p.file}:${ref.line} Passage "${p.name}" references unknown Key Item "${ref.id}".`,
            });
          }
        }
      }
      if (assetsDir) {
        for (const ref of xref.plates) {
          const plateFile = path.join(assetsDir, 'art', ref.path);
          if (!fs.existsSync(plateFile)) {
            warnMissingAsset(
              'MISSING_ART_ASSET',
              plateFile,
              `${p.file}:${ref.line} Missing plate art: assets/art/${ref.path}`
            );
          }
        }
      }

      // Unspotted playable passage warning (non-blocking; skip UI shell passages in 02-ui/)
      if (
        registries.spotting &&
        !SPECIAL_PASSAGES.has(p.name) &&
        ![...p.tags].some((t) => NON_NARRATIVE_TAGS.has(t)) &&
        !/(?:^|\/)02-ui\//.test(p.file) &&
        !Object.prototype.hasOwnProperty.call(registries.spotting, p.name)
      ) {
        warnings.push({
          code: 'UNSPOTTED_PASSAGE',
          file: p.file,
          line: p.line,
          passage: p.name,
          message: `${p.file}:${p.line} Playable passage "${p.name}" has no entry in 04-audio-resolver.js SPOTTING.`,
        });
      }
    }

    if (assetsDir) {
      const projectRoot = path.dirname(assetsDir);
      if (registries.npcs) {
        for (const [nid, npc] of Object.entries(registries.npcs)) {
          if (npc.portrait && !fs.existsSync(path.join(projectRoot, npc.portrait))) {
            warnMissingAsset(
              'MISSING_ART_ASSET',
              npc.portrait,
              `NPC "${nid}" portrait missing on disk: ${npc.portrait}`
            );
          }
        }
      }
      if (registries.audioTracks) {
        for (const [tid, track] of Object.entries(registries.audioTracks)) {
          if (track.url && !fs.existsSync(path.join(projectRoot, track.url))) {
            warnMissingAsset(
              'MISSING_AUDIO_ASSET',
              track.url,
              `Audio track "${tid}" missing on disk: ${track.url}`
            );
          }
        }
      }
    }
  }

  return {
    valid: errors.length === 0,
    startPassage,
    passageCount: passageMap.size,
    declaredVarCount: declaredVars.size,
    errors,
    warnings,
  };
}

/**
 * Parse and lint all .twee files under a directory.
 */
export function lintTweeDirectory(srcDir, options = {}) {
  const absDir = path.resolve(srcDir);
  if (!fs.existsSync(absDir)) {
    return {
      valid: false,
      passageCount: 0,
      declaredVarCount: 0,
      errors: [{ code: 'MISSING_DIR', message: `Directory not found: ${absDir}` }],
      warnings: [],
    };
  }

  const files = findTweeFiles(absDir);
  const passages = [];
  for (const file of files) {
    const rel = path.relative(process.cwd(), file) || file;
    const content = fs.readFileSync(file, 'utf8');
    passages.push(...parseTweeContent(content, rel));
  }

  const context = options.context ?? loadProjectContext(absDir, options);

  return {
    ...lintPassages(passages, { ...options, context, srcDir: absDir }),
    fileCount: files.length,
  };
}

// CLI entrypoint
const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  const args = process.argv.slice(2);
  let targetDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'src');
  let jsonOutput = false;
  let allowVars = [];

  for (const arg of args) {
    if (arg === '--json') {
      jsonOutput = true;
    } else if (arg.startsWith('--allow-vars=')) {
      allowVars = arg
        .slice('--allow-vars='.length)
        .split(',')
        .map((v) => v.trim().replace(/^\$/, ''))
        .filter(Boolean);
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node lint-twee.mjs [srcDir] [--json] [--allow-vars=var1,var2]');
      process.exit(0);
    } else if (!arg.startsWith('-')) {
      targetDir = arg;
    }
  }

  const result = lintTweeDirectory(targetDir, { allowVars });

  if (jsonOutput) {
    console.log(JSON.stringify(result, null, 2));
  } else if (result.valid) {
    console.log(
      `[twee-lint] PASS — ${result.fileCount} files, ${result.passageCount} passages, ${result.declaredVarCount} declared $vars (start: "${result.startPassage}")`
    );
    for (const w of result.warnings) {
      console.warn(`[twee-lint] WARN [${w.code}] ${w.message}`);
    }
  } else {
    console.error(
      `[twee-lint] FAIL — ${result.errors.length} error(s) across ${result.fileCount ?? 0} file(s), ${result.passageCount} passage(s):`
    );
    for (const err of result.errors) {
      console.error(`  ✖ [${err.code}] ${err.message}`);
    }
    for (const w of result.warnings) {
      console.warn(`  ⚠ [${w.code}] ${w.message}`);
    }
  }

  process.exit(result.valid ? 0 : 1);
}
