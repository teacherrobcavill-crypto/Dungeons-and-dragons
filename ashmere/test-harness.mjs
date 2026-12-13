import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));

/**
 * Loads one or more Tweego-compiled JS files from src/00-config/ with
 * injected SugarCube globals (setup, State) in the same JS realm so
 * pure modules are exercised cleanly in node:test.
 */
export function loadAshmereScripts(relPaths, initialState = {}) {
  const setup = {};
  const State = { variables: initialState };
  for (const rel of relPaths) {
    const abs = path.resolve(HERE, rel);
    const code = fs.readFileSync(abs, "utf8");
    const fn = new Function("setup", "State", code);
    fn(setup, State);
  }
  return { setup, State };
}
