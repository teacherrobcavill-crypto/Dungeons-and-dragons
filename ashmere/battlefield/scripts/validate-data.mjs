#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const CANONICAL_FAMILIES = new Set([
  "humanoid",
  "mechanical",
  "undead",
  "magic",
  "aquatic",
  "elemental",
  "beast",
  "critter",
  "flying",
  "dragonkin",
  "brass_automaton",
  "harvest_born",
  "hollowed_year",
  "court_clockwork",
  "glass_frozen",
  "unnamed_echo",
  "drag_wrought",
  "wind_born",
  "sky_beast",
  "assessor_clerk",
  "ledger_construct",
  "chalk_echo"
]);

const ABILITY_STYLES = new Set(["melee", "spell", "buff"]);
const STATUS_KINDS = new Set(["buff", "debuff", "dot", "hot"]);
const AI_PROFILES = new Set(["wild", "tactical", "scripted"]);
const EFFECT_TARGETS = new Set(["self", "enemy"]);

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isPositiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0;
}

function isPositiveInt(value) {
  return typeof value === "number" && Number.isInteger(value) && value > 0;
}

function isNonNegativeInt(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}

/**
 * Validate `assets/data/core.json`.
 * Returns `{ errors: string[], warnings: string[] }`.
 */
export function validateCoreData(core) {
  const errors = [];
  const warnings = [];

  if (!isPlainObject(core)) {
    return { errors: ["core.json: root must be a JSON object"], warnings };
  }

  if (core.schemaVersion !== 1) {
    errors.push(`core.json: schemaVersion must be 1 (got ${JSON.stringify(core.schemaVersion)})`);
  }

  // Validate statuses first so weathers and abilities can reference them
  const statusIds = new Set();
  if (!isPlainObject(core.statuses) || Object.keys(core.statuses).length === 0) {
    errors.push("core.json: statuses must be a non-empty object");
  } else {
    for (const [key, status] of Object.entries(core.statuses)) {
      const prefix = `core.json statuses["${key}"]`;
      if (!isPlainObject(status)) {
        errors.push(`${prefix}: must be an object`);
        continue;
      }
      if (status.id !== key) {
        errors.push(`${prefix}: id "${status.id}" does not match key "${key}"`);
      }
      if (!isNonEmptyString(status.name)) {
        errors.push(`${prefix}: name must be a non-empty string`);
      }
      if (!STATUS_KINDS.has(status.kind)) {
        errors.push(`${prefix}: invalid kind "${status.kind}"`);
      }
      if (!isNonEmptyString(status.description)) {
        errors.push(`${prefix}: description must be a non-empty string`);
      }
      statusIds.add(key);
    }
  }

  // Validate weathers
  const weatherIds = new Set();
  if (!isPlainObject(core.weathers) || Object.keys(core.weathers).length === 0) {
    errors.push("core.json: weathers must be a non-empty object");
  } else {
    for (const [key, weather] of Object.entries(core.weathers)) {
      const prefix = `core.json weathers["${key}"]`;
      if (!isPlainObject(weather)) {
        errors.push(`${prefix}: must be an object`);
        continue;
      }
      if (weather.id !== key) {
        errors.push(`${prefix}: id "${weather.id}" does not match key "${key}"`);
      }
      if (!isNonEmptyString(weather.name)) {
        errors.push(`${prefix}: name must be a non-empty string`);
      }
      if (!isPositiveInt(weather.duration)) {
        errors.push(`${prefix}: duration must be a positive integer`);
      }
      if (!isNonEmptyString(weather.description)) {
        errors.push(`${prefix}: description must be a non-empty string`);
      }
      if (weather.countsAsStatus !== undefined && !statusIds.has(weather.countsAsStatus)) {
        errors.push(`${prefix}: countsAsStatus "${weather.countsAsStatus}" not found in core.statuses`);
      }
      if (weather.endOfRoundDamage !== undefined) {
        if (!isPlainObject(weather.endOfRoundDamage)) {
          errors.push(`${prefix}: endOfRoundDamage must be an object`);
        } else {
          if (!CANONICAL_FAMILIES.has(weather.endOfRoundDamage.family)) {
            errors.push(`${prefix}: endOfRoundDamage.family "${weather.endOfRoundDamage.family}" is not a canonical family`);
          }
          if (!isPositiveNumber(weather.endOfRoundDamage.base)) {
            errors.push(`${prefix}: endOfRoundDamage.base must be a positive number`);
          }
        }
      }
      if (weather.familyDamageBonus !== undefined) {
        if (!isPlainObject(weather.familyDamageBonus)) {
          errors.push(`${prefix}: familyDamageBonus must be an object`);
        } else {
          for (const [fam, mult] of Object.entries(weather.familyDamageBonus)) {
            if (!CANONICAL_FAMILIES.has(fam)) {
              errors.push(`${prefix}: familyDamageBonus key "${fam}" is not a canonical family`);
            }
            if (typeof mult !== "number" || !Number.isFinite(mult)) {
              errors.push(`${prefix}: familyDamageBonus["${fam}"] must be a finite number`);
            }
          }
        }
      }
      weatherIds.add(key);
    }
  }

  // Validate abilities
  if (!isPlainObject(core.abilities) || Object.keys(core.abilities).length === 0) {
    errors.push("core.json: abilities must be a non-empty object");
  } else {
    for (const [key, ability] of Object.entries(core.abilities)) {
      const prefix = `core.json abilities["${key}"]`;
      if (!isPlainObject(ability)) {
        errors.push(`${prefix}: must be an object`);
        continue;
      }
      if (ability.id !== key) {
        errors.push(`${prefix}: id "${ability.id}" does not match key "${key}"`);
      }
      if (!isNonEmptyString(ability.name)) {
        errors.push(`${prefix}: name must be a non-empty string`);
      }
      if (!CANONICAL_FAMILIES.has(ability.family)) {
        errors.push(`${prefix}: invalid family "${ability.family}"`);
      }
      if (!ABILITY_STYLES.has(ability.style)) {
        errors.push(`${prefix}: invalid style "${ability.style}"`);
      }
      if (typeof ability.priority !== "number" || !Number.isInteger(ability.priority)) {
        errors.push(`${prefix}: priority must be an integer`);
      }
      if (typeof ability.accuracy !== "number" || !Number.isFinite(ability.accuracy) || ability.accuracy <= 0 || ability.accuracy > 100) {
        errors.push(`${prefix}: accuracy must be a number in (0, 100]`);
      }
      if (!isNonNegativeInt(ability.cooldown)) {
        errors.push(`${prefix}: cooldown must be a non-negative integer`);
      }
      if (!isNonEmptyString(ability.description)) {
        errors.push(`${prefix}: description must be a non-empty string`);
      }
      if (!Array.isArray(ability.effects) || ability.effects.length === 0) {
        errors.push(`${prefix}: effects must be a non-empty array`);
      } else {
        ability.effects.forEach((effect, idx) => {
          validateEffect(effect, `${prefix}.effects[${idx}]`, weatherIds, statusIds, errors);
        });
      }
    }
  }

  return { errors, warnings };
}

function validateEffect(effect, prefix, weatherIds, statusIds, errors) {
  if (!isPlainObject(effect) || !isNonEmptyString(effect.kind)) {
    errors.push(`${prefix}: effect must be an object with a string kind`);
    return;
  }

  switch (effect.kind) {
    case "damage":
    case "heal":
      if (!isPositiveNumber(effect.base)) {
        errors.push(`${prefix}: ${effect.kind} requires positive number base`);
      }
      break;
    case "multiHit":
      if (!isPositiveNumber(effect.base)) {
        errors.push(`${prefix}: multiHit requires positive number base`);
      }
      if (!isPositiveInt(effect.minHits) || !isPositiveInt(effect.maxHits) || effect.maxHits < effect.minHits) {
        errors.push(`${prefix}: multiHit requires integer minHits >= 1 and maxHits >= minHits`);
      }
      break;
    case "dot":
    case "hot":
      if (!isPositiveNumber(effect.base)) {
        errors.push(`${prefix}: ${effect.kind} requires positive number base`);
      }
      if (!isPositiveInt(effect.duration)) {
        errors.push(`${prefix}: ${effect.kind} requires positive integer duration`);
      }
      if (!statusIds.has(effect.statusId)) {
        errors.push(`${prefix}: ${effect.kind} statusId "${effect.statusId}" not found in core.statuses`);
      }
      break;
    case "deflect":
      break;
    case "setWeather":
      if (!weatherIds.has(effect.weatherId)) {
        errors.push(`${prefix}: setWeather weatherId "${effect.weatherId}" not found in core.weathers`);
      }
      if (!isPositiveInt(effect.duration)) {
        errors.push(`${prefix}: setWeather requires positive integer duration`);
      }
      break;
    case "applyStatus":
      if (!statusIds.has(effect.statusId)) {
        errors.push(`${prefix}: applyStatus statusId "${effect.statusId}" not found in core.statuses`);
      }
      if (!EFFECT_TARGETS.has(effect.target)) {
        errors.push(`${prefix}: applyStatus target must be "self" or "enemy"`);
      }
      if (!isPositiveInt(effect.duration)) {
        errors.push(`${prefix}: applyStatus requires positive integer duration`);
      }
      if (effect.hitsAllAllies && effect.target !== "self") {
        errors.push(`${prefix}: applyStatus hitsAllAllies requires target "self"`);
      }
      break;
    case "extendStatus":
      if (!statusIds.has(effect.statusId)) {
        errors.push(`${prefix}: extendStatus statusId "${effect.statusId}" not found in core.statuses`);
      }
      if (!EFFECT_TARGETS.has(effect.target)) {
        errors.push(`${prefix}: extendStatus target must be "self" or "enemy"`);
      }
      if (!isPositiveInt(effect.by)) {
        errors.push(`${prefix}: extendStatus requires positive integer by`);
      }
      break;
    case "ramp":
      if (!isPositiveNumber(effect.base) || !isPositiveNumber(effect.stepBase) || !isPositiveInt(effect.maxStacks)) {
        errors.push(`${prefix}: ramp requires positive base, stepBase, and integer maxStacks`);
      }
      break;
    case "delayedHit":
      if (!isPositiveNumber(effect.base) || !isPositiveInt(effect.delayRounds)) {
        errors.push(`${prefix}: delayedHit requires positive base and integer delayRounds`);
      }
      break;
    case "cleanse":
      if (!isPositiveInt(effect.count)) {
        errors.push(`${prefix}: cleanse requires positive integer count`);
      }
      break;
    case "dispel":
      if (!isPositiveInt(effect.count)) {
        errors.push(`${prefix}: dispel requires positive integer count`);
      }
      break;
    case "conditionalBonus":
      if (!isPositiveNumber(effect.base) || !isPositiveNumber(effect.bonusBase)) {
        errors.push(`${prefix}: conditionalBonus requires positive base and bonusBase`);
      }
      if (!isPlainObject(effect.requires)) {
        errors.push(`${prefix}: conditionalBonus requires a requires object`);
      } else {
        if (effect.requires.weather !== undefined && !weatherIds.has(effect.requires.weather)) {
          errors.push(`${prefix}: conditionalBonus requires.weather "${effect.requires.weather}" not found in core.weathers`);
        }
        if (effect.requires.targetStatus !== undefined && !statusIds.has(effect.requires.targetStatus)) {
          errors.push(`${prefix}: conditionalBonus requires.targetStatus "${effect.requires.targetStatus}" not found in core.statuses`);
        }
        if (
          effect.requires.selfHpBelowPct !== undefined &&
          !(isPositiveNumber(effect.requires.selfHpBelowPct) && effect.requires.selfHpBelowPct <= 100)
        ) {
          errors.push(`${prefix}: conditionalBonus requires.selfHpBelowPct must be in (0, 100]`);
        }
        for (const flag of ["targetHasBuff", "targetSlower"]) {
          if (effect.requires[flag] !== undefined && effect.requires[flag] !== true) {
            errors.push(`${prefix}: conditionalBonus requires.${flag} must be true when set`);
          }
        }
        if (
          effect.requires.weather === undefined &&
          effect.requires.targetStatus === undefined &&
          effect.requires.selfHpBelowPct === undefined &&
          effect.requires.targetHasBuff === undefined &&
          effect.requires.targetSlower === undefined
        ) {
          errors.push(`${prefix}: conditionalBonus requires must specify weather, targetStatus, selfHpBelowPct, targetHasBuff, or targetSlower`);
        }
      }
      break;
    default:
      errors.push(`${prefix}: unknown effect kind "${effect.kind}"`);
  }
}

/**
 * Validate a book pack (`assets/data/<bookId>.json`) against `core.json`.
 * If `ashmereRoot` is provided, checks asset paths on disk and emits non-fatal warnings if missing.
 */
export function validateBookData(book, core, { expectedBookId, ashmereRoot } = {}) {
  const errors = [];
  const warnings = [];
  const label = expectedBookId ? `${expectedBookId}.json` : "book.json";

  if (!isPlainObject(book)) {
    return { errors: [`${label}: root must be a JSON object`], warnings };
  }

  if (book.schemaVersion !== 1) {
    errors.push(`${label}: schemaVersion must be 1 (got ${JSON.stringify(book.schemaVersion)})`);
  }
  if (!isNonEmptyString(book.bookId)) {
    errors.push(`${label}: bookId must be a non-empty string`);
  } else if (expectedBookId && book.bookId !== expectedBookId) {
    errors.push(`${label}: bookId "${book.bookId}" does not match filename "${expectedBookId}"`);
  }
  if (!isNonEmptyString(book.title)) {
    errors.push(`${label}: title must be a non-empty string`);
  }

  const weatherIds = new Set(Object.keys(core?.weathers ?? {}));
  const abilityIds = new Set(Object.keys(core?.abilities ?? {}));

  if (book.weatherDisplayNames !== undefined) {
    if (!isPlainObject(book.weatherDisplayNames)) {
      errors.push(`${label}: weatherDisplayNames must be an object`);
    } else {
      for (const [wId, displayName] of Object.entries(book.weatherDisplayNames)) {
        if (!weatherIds.has(wId)) {
          errors.push(`${label}: weatherDisplayNames["${wId}"] not found in core.weathers`);
        }
        if (!isNonEmptyString(displayName)) {
          errors.push(`${label}: weatherDisplayNames["${wId}"] must be a non-empty string`);
        }
      }
    }
  }

  if (book.familyDisplayNames !== undefined) {
    if (!isPlainObject(book.familyDisplayNames)) {
      errors.push(`${label}: familyDisplayNames must be an object`);
    } else {
      for (const [fam, displayName] of Object.entries(book.familyDisplayNames)) {
        if (!CANONICAL_FAMILIES.has(fam)) {
          errors.push(`${label}: familyDisplayNames["${fam}"] is not a canonical family`);
        }
        if (!isNonEmptyString(displayName)) {
          errors.push(`${label}: familyDisplayNames["${fam}"] must be a non-empty string`);
        }
      }
    }
  }

  if (book.levelCap !== undefined && (!isPositiveInt(book.levelCap) || book.levelCap > 30)) {
    errors.push(`${label}: levelCap must be an integer between 1 and 30`);
  }

  if (book.trinkets !== undefined) {
    if (!isPlainObject(book.trinkets)) {
      errors.push(`${label}: trinkets must be an object`);
    } else {
      for (const [tKey, trinket] of Object.entries(book.trinkets)) {
        const tPrefix = `${label} trinkets["${tKey}"]`;
        if (!isPlainObject(trinket)) {
          errors.push(`${tPrefix}: must be an object`);
          continue;
        }
        if (trinket.id !== tKey) {
          errors.push(`${tPrefix}: id "${trinket.id}" does not match key "${tKey}"`);
        }
        if (!isNonEmptyString(trinket.name)) {
          errors.push(`${tPrefix}: name must be a non-empty string`);
        }
        if (!isNonEmptyString(trinket.description)) {
          errors.push(`${tPrefix}: description must be a non-empty string`);
        }
      }
    }
  }

  // Arenas
  const arenaIds = new Set();
  if (!isPlainObject(book.arenas) || Object.keys(book.arenas).length === 0) {
    errors.push(`${label}: arenas must be a non-empty object`);
  } else {
    for (const [key, arena] of Object.entries(book.arenas)) {
      const prefix = `${label} arenas["${key}"]`;
      if (!isPlainObject(arena)) {
        errors.push(`${prefix}: must be an object`);
        continue;
      }
      if (arena.id !== key) {
        errors.push(`${prefix}: id "${arena.id}" does not match key "${key}"`);
      }
      if (!isNonEmptyString(arena.name)) {
        errors.push(`${prefix}: name must be a non-empty string`);
      }
      if (!isNonEmptyString(arena.backdrop)) {
        errors.push(`${prefix}: backdrop must be a non-empty string`);
      } else if (ashmereRoot && !fs.existsSync(path.join(ashmereRoot, arena.backdrop))) {
        warnings.push(`${prefix}: backdrop file not found at "${arena.backdrop}"`);
      }
      if (arena.foregroundLayer !== undefined) {
        if (!isNonEmptyString(arena.foregroundLayer)) {
          errors.push(`${prefix}: foregroundLayer must be a non-empty string when provided`);
        } else if (ashmereRoot && !fs.existsSync(path.join(ashmereRoot, arena.foregroundLayer))) {
          warnings.push(`${prefix}: foregroundLayer file not found at "${arena.foregroundLayer}"`);
        }
      }
      for (const mapKey of ["phaseBackdrops", "weatherBackdrops"]) {
        if (arena[mapKey] !== undefined) {
          if (!isPlainObject(arena[mapKey])) {
            errors.push(`${prefix}: ${mapKey} must be an object`);
          } else {
            for (const [k, url] of Object.entries(arena[mapKey])) {
              if (!isNonEmptyString(url)) {
                errors.push(`${prefix}.${mapKey}["${k}"]: must be a non-empty string`);
              } else if (ashmereRoot && !fs.existsSync(path.join(ashmereRoot, url))) {
                warnings.push(`${prefix}.${mapKey}["${k}"]: file not found at "${url}"`);
              }
            }
          }
        }
      }
      arenaIds.add(key);
    }
  }

  // Units
  const unitMap = new Map();
  if (!isPlainObject(book.units) || Object.keys(book.units).length === 0) {
    errors.push(`${label}: units must be a non-empty object`);
  } else {
    for (const [key, unit] of Object.entries(book.units)) {
      const prefix = `${label} units["${key}"]`;
      if (!isPlainObject(unit)) {
        errors.push(`${prefix}: must be an object`);
        continue;
      }
      if (unit.id !== key) {
        errors.push(`${prefix}: id "${unit.id}" does not match key "${key}"`);
      }
      if (!isNonEmptyString(unit.name)) {
        errors.push(`${prefix}: name must be a non-empty string`);
      }
      if (!CANONICAL_FAMILIES.has(unit.family)) {
        errors.push(`${prefix}: invalid family "${unit.family}"`);
      }
      if (!isPlainObject(unit.baseStats)) {
        errors.push(`${prefix}: baseStats must be an object`);
      } else {
        for (const stat of ["hp", "power", "speed"]) {
          if (!isPositiveNumber(unit.baseStats[stat])) {
            errors.push(`${prefix}: baseStats.${stat} must be a positive number`);
          }
        }
      }
      if (!Array.isArray(unit.abilities) || unit.abilities.length !== 3) {
        errors.push(`${prefix}: abilities must be an array of exactly 3 ability IDs`);
      } else {
        unit.abilities.forEach((abId, idx) => {
          if (!abilityIds.has(abId)) {
            errors.push(`${prefix}: abilities[${idx}] "${abId}" not found in core.abilities`);
          }
        });
      }
      if (unit.abilityPool !== undefined) {
        if (!Array.isArray(unit.abilityPool) || unit.abilityPool.length < 3) {
          errors.push(`${prefix}: abilityPool must be an array of at least 3 entries`);
        } else {
          unit.abilityPool.forEach((entry, pIdx) => {
            if (!isPlainObject(entry) || !abilityIds.has(entry.id) || !isPositiveInt(entry.unlockLevel)) {
              errors.push(`${prefix}: abilityPool[${pIdx}] must have valid core ability id and positive integer unlockLevel`);
            }
          });
        }
      }
      if (unit.sprite !== undefined) {
        if (!isNonEmptyString(unit.sprite)) {
          errors.push(`${prefix}: sprite must be a non-empty string when provided`);
        } else if (ashmereRoot && !fs.existsSync(path.join(ashmereRoot, unit.sprite))) {
          warnings.push(`${prefix}: sprite file not found at "${unit.sprite}" (placeholder standee will be used)`);
        }
      }
      if (unit.scale !== undefined && !isPositiveNumber(unit.scale)) {
        errors.push(`${prefix}: scale must be a positive number when provided`);
      }
      unitMap.set(key, unit);
    }
  }

  // Encounters
  if (!isPlainObject(book.encounters) || Object.keys(book.encounters).length === 0) {
    errors.push(`${label}: encounters must be a non-empty object`);
  } else {
    for (const [key, encounter] of Object.entries(book.encounters)) {
      const prefix = `${label} encounters["${key}"]`;
      if (!isPlainObject(encounter)) {
        errors.push(`${prefix}: must be an object`);
        continue;
      }
      if (encounter.id !== key) {
        errors.push(`${prefix}: id "${encounter.id}" does not match key "${key}"`);
      }
      if (!isNonEmptyString(encounter.title)) {
        errors.push(`${prefix}: title must be a non-empty string`);
      }
      if (!arenaIds.has(encounter.arenaId)) {
        errors.push(`${prefix}: arenaId "${encounter.arenaId}" not found in book.arenas`);
      }
      if (!AI_PROFILES.has(encounter.aiProfile)) {
        errors.push(`${prefix}: invalid aiProfile "${encounter.aiProfile}"`);
      }
      if (!isNonNegativeInt(encounter.xpReward)) {
        errors.push(`${prefix}: xpReward must be a non-negative integer`);
      }
      if (encounter.isBoss !== undefined && typeof encounter.isBoss !== "boolean") {
        errors.push(`${prefix}: isBoss must be a boolean`);
      }
      if (
        encounter.objectiveCount !== undefined &&
        (!isPositiveInt(encounter.objectiveCount) || encounter.objectiveCount > 10)
      ) {
        errors.push(`${prefix}: objectiveCount must be an integer between 1 and 10`);
      }
      if (encounter.objectiveLabel !== undefined && !isNonEmptyString(encounter.objectiveLabel)) {
        errors.push(`${prefix}: objectiveLabel must be a non-empty string`);
      }
      if (
        encounter.bossDamageReduction !== undefined &&
        (typeof encounter.bossDamageReduction !== "number" ||
          !Number.isFinite(encounter.bossDamageReduction) ||
          encounter.bossDamageReduction < 0 ||
          encounter.bossDamageReduction >= 1)
      ) {
        errors.push(`${prefix}: bossDamageReduction must be a number in [0, 1)`);
      }
      if (!Array.isArray(encounter.enemies) || encounter.enemies.length === 0 || encounter.enemies.length > 3) {
        errors.push(`${prefix}: enemies must be an array of 1 to 3 enemy entries`);
      } else {
        encounter.enemies.forEach((enemy, idx) => {
          const ePrefix = `${prefix}.enemies[${idx}]`;
          if (!isPlainObject(enemy)) {
            errors.push(`${ePrefix}: must be an object`);
            return;
          }
          if (!unitMap.has(enemy.unitId)) {
            errors.push(`${ePrefix}: unitId "${enemy.unitId}" not found in book.units`);
          }
          if (!isPositiveInt(enemy.level) || enemy.level > 30) {
            errors.push(`${ePrefix}: level must be an integer between 1 and 30`);
          }
          if (!isPositiveNumber(enemy.rank)) {
            errors.push(`${ePrefix}: rank must be a positive number`);
          }
          if (enemy.invulnerable !== undefined && typeof enemy.invulnerable !== "boolean") {
            errors.push(`${ePrefix}: invulnerable must be a boolean`);
          }
          if (enemy.isObjectiveTarget !== undefined && typeof enemy.isObjectiveTarget !== "boolean") {
            errors.push(`${ePrefix}: isObjectiveTarget must be a boolean`);
          }
          if (enemy.aiProfile !== undefined && !AI_PROFILES.has(enemy.aiProfile)) {
            errors.push(`${ePrefix}: invalid aiProfile "${enemy.aiProfile}"`);
          }
          if (enemy.script !== undefined) {
            if (!Array.isArray(enemy.script)) {
              errors.push(`${ePrefix}: script must be an array`);
            } else {
              const unit = unitMap.get(enemy.unitId);
              const unitAbilities = new Set(unit?.abilities ?? []);
              enemy.script.forEach((rule, rIdx) => {
                const rPrefix = `${ePrefix}.script[${rIdx}]`;
                if (!isPlainObject(rule) || !isPlainObject(rule.when) || !isPlainObject(rule.action)) {
                  errors.push(`${rPrefix}: rule must have when and action objects`);
                  return;
                }
                if (rule.when.weather !== undefined && !weatherIds.has(rule.when.weather)) {
                  errors.push(`${rPrefix}: when.weather "${rule.when.weather}" not found in core.weathers`);
                }
                if (rule.when.weatherNot !== undefined && !weatherIds.has(rule.when.weatherNot)) {
                  errors.push(`${rPrefix}: when.weatherNot "${rule.when.weatherNot}" not found in core.weathers`);
                }
                if (rule.action.type === "ABILITY") {
                  if (!abilityIds.has(rule.action.abilityId)) {
                    errors.push(`${rPrefix}: action.abilityId "${rule.action.abilityId}" not found in core.abilities`);
                  } else if (unit && !unitAbilities.has(rule.action.abilityId) && !encounter.isBoss) {
                    errors.push(`${rPrefix}: action.abilityId "${rule.action.abilityId}" is not in unit "${enemy.unitId}" abilities`);
                  }
                } else if (rule.action.type === "TELEGRAPH") {
                  if (!abilityIds.has(rule.action.abilityId)) {
                    errors.push(`${rPrefix}: TELEGRAPH abilityId "${rule.action.abilityId}" not found in core.abilities`);
                  }
                } else if (rule.action.type !== "SWAP" && rule.action.type !== "PASS") {
                  errors.push(`${rPrefix}: invalid action.type "${rule.action.type}"`);
                }
              });
            }
          }
          if (enemy.phases !== undefined) {
            if (!Array.isArray(enemy.phases)) {
              errors.push(`${ePrefix}: phases must be an array`);
            } else {
              enemy.phases.forEach((phase, pIdx) => {
                const pPrefix = `${ePrefix}.phases[${pIdx}]`;
                if (!isPlainObject(phase) || !isNonEmptyString(phase.id) || !isNonEmptyString(phase.banner)) {
                  errors.push(`${pPrefix}: phase must have string id and banner`);
                  return;
                }
                const lockPhase = Number.isInteger(phase.objectivesBrokenAtLeast) && phase.objectivesBrokenAtLeast > 0;
                if (!lockPhase && (typeof phase.hpBelowPct !== "number" || phase.hpBelowPct <= 0 || phase.hpBelowPct > 100)) {
                  errors.push(`${pPrefix}: hpBelowPct must be a number in (0, 100]`);
                }
                if (phase.ensureWeather !== undefined && !weatherIds.has(phase.ensureWeather)) {
                  errors.push(`${pPrefix}: ensureWeather "${phase.ensureWeather}" not found in core.weathers`);
                }
                if (phase.backdrop !== undefined && !isNonEmptyString(phase.backdrop)) {
                  errors.push(`${pPrefix}: backdrop must be a non-empty string when provided`);
                }
                if (phase.sprite !== undefined) {
                  if (!isNonEmptyString(phase.sprite)) {
                    errors.push(`${pPrefix}: sprite must be a non-empty string when provided`);
                  } else if (ashmereRoot && !fs.existsSync(path.join(ashmereRoot, phase.sprite))) {
                    warnings.push(`${pPrefix}: sprite file not found at "${phase.sprite}"`);
                  }
                }
                if (phase.script !== undefined && Array.isArray(phase.script)) {
                  phase.script.forEach((rule, rIdx) => {
                    const rPrefix = `${pPrefix}.script[${rIdx}]`;
                    if (!isPlainObject(rule) || !isPlainObject(rule.when) || !isPlainObject(rule.action)) {
                      errors.push(`${rPrefix}: rule must have when and action objects`);
                      return;
                    }
                    if (
                      (rule.action.type === "ABILITY" || rule.action.type === "TELEGRAPH") &&
                      !abilityIds.has(rule.action.abilityId)
                    ) {
                      errors.push(`${rPrefix}: action.abilityId "${rule.action.abilityId}" not found in core.abilities`);
                    }
                  });
                }
              });
            }
          }
        });
      }
    }
  }

  return { errors, warnings };
}

/**
 * Validate `core.json` and all `<bookId>.json` files inside `dataDir`.
 */
export function validateDataDir(dataDir, { ashmereRoot } = {}) {
  const errors = [];
  const warnings = [];
  const filesChecked = [];

  if (!fs.existsSync(dataDir)) {
    return {
      errors: [`Data directory not found: ${dataDir}`],
      warnings,
      filesChecked
    };
  }

  const corePath = path.join(dataDir, "core.json");
  if (!fs.existsSync(corePath)) {
    return {
      errors: [`Missing required core.json at ${corePath}`],
      warnings,
      filesChecked
    };
  }

  let core;
  try {
    core = JSON.parse(fs.readFileSync(corePath, "utf8"));
  } catch (err) {
    return {
      errors: [`core.json: failed to parse JSON (${err.message})`],
      warnings,
      filesChecked
    };
  }

  filesChecked.push("core.json");
  const coreResult = validateCoreData(core);
  errors.push(...coreResult.errors);
  warnings.push(...coreResult.warnings);

  const entries = fs.readdirSync(dataDir).filter((f) => f.endsWith(".json") && f !== "core.json").sort();
  if (entries.length === 0) {
    warnings.push("No book data packs (<bookId>.json) found in assets/data/");
  }

  for (const filename of entries) {
    const filePath = path.join(dataDir, filename);
    const expectedBookId = path.basename(filename, ".json");
    let book;
    try {
      book = JSON.parse(fs.readFileSync(filePath, "utf8"));
    } catch (err) {
      errors.push(`${filename}: failed to parse JSON (${err.message})`);
      continue;
    }
    filesChecked.push(filename);
    const bookResult = validateBookData(book, core, { expectedBookId, ashmereRoot });
    errors.push(...bookResult.errors);
    warnings.push(...bookResult.warnings);
  }

  return { errors, warnings, filesChecked };
}

function runCli() {
  const scriptDir = path.dirname(fileURLToPath(import.meta.url));
  const ashmereRoot = path.resolve(scriptDir, "../..");
  const dataDir = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ashmereRoot, "assets/data");

  const { errors, warnings, filesChecked } = validateDataDir(dataDir, { ashmereRoot });

  for (const warning of warnings) {
    console.warn(`[validate-data] WARN: ${warning}`);
  }

  if (errors.length > 0) {
    console.error(`[validate-data] FAILED with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(`[validate-data] OK (${filesChecked.join(", ")})`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  runCli();
}
