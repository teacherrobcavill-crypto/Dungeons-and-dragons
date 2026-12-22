/**
 * What moves in each painted battle backdrop.
 *
 * Coordinates are fractions of the 16:9 painting (0,0 top-left). A phone in portrait only
 * shows roughly u 0.35–0.65, so every scene keeps something alive near the middle.
 */

/** Bends the painting itself: foliage rustles, cloth waves, water ripples, sky churns. */
export interface WarpZone {
  kind: "leaves" | "cloth" | "water" | "sky";
  u: number;
  v: number;
  ru: number;
  rv: number;
}

export type BackdropEffect =
  | { kind: "fire"; u: number; v: number; green?: boolean; size?: number }
  | { kind: "lamp"; u: number; v: number; size?: number }
  | { kind: "smoke"; u: number; v: number; dark?: boolean; size?: number }
  | { kind: "mist"; v: number; alpha: number }
  | { kind: "fall"; what: "snow" | "rain" | "leaves" | "ash" | "pages"; count: number }
  | { kind: "motes" | "glint" | "drip" | "embers"; u: number; v: number; w: number; h: number; count: number }
  | { kind: "lightning"; u: number; v: number };

export interface BackdropScene {
  warps: WarpZone[];
  effects: BackdropEffect[];
}

type Point = readonly [number, number];

export const fires = (...at: Point[]): BackdropEffect[] => at.map(([u, v]) => ({ kind: "fire", u, v }));
export const greenFires = (...at: Point[]): BackdropEffect[] =>
  at.map(([u, v]) => ({ kind: "fire", u, v, green: true }));
export const distantFires = (...at: Point[]): BackdropEffect[] =>
  at.map(([u, v]) => ({ kind: "fire", u, v, size: 0.5 }));
export const darkSmoke = (...at: Point[]): BackdropEffect[] =>
  at.map(([u, v]) => ({ kind: "smoke", u, v, dark: true }));
export const lamps = (...at: Point[]): BackdropEffect[] => at.map(([u, v]) => ({ kind: "lamp", u, v }));
export const smoke = (...at: Point[]): BackdropEffect[] => at.map(([u, v]) => ({ kind: "smoke", u, v }));
export const mist = (v: number, alpha = 0.1): BackdropEffect => ({ kind: "mist", v, alpha });
export const fall = (what: "snow" | "rain" | "leaves" | "ash" | "pages", count: number): BackdropEffect => ({
  kind: "fall",
  what,
  count
});
export const area = (
  kind: "motes" | "glint" | "drip" | "embers",
  u: number,
  v: number,
  w: number,
  h: number,
  count: number
): BackdropEffect => ({ kind, u, v, w, h, count });
export const lightning = (u: number, v: number): BackdropEffect => ({ kind: "lightning", u, v });

const warp = (kind: WarpZone["kind"]) => (u: number, v: number, ru: number, rv: number): WarpZone => ({
  kind,
  u,
  v,
  ru,
  rv
});
export const leaves = warp("leaves");
export const cloth = warp("cloth");
export const water = warp("water");
export const sky = warp("sky");

export const scene = (warps: WarpZone[], ...effects: (BackdropEffect | BackdropEffect[])[]): BackdropScene => ({
  warps,
  effects: effects.flat()
});

/** Keyed by backdrop file name without extension. */
export const BACKDROP_SCENES: Readonly<Record<string, BackdropScene>> = {
  // Book 1
  "salt-refinery-battle": scene(
    [water(0.5, 0.515, 0.075, 0.032), sky(0.5, 0.38, 0.03, 0.065), sky(0.5, 0.03, 0.3, 0.05)],
    fires([0.2, 0.47], [0.8, 0.47]),
    lamps([0.166, 0.425], [0.833, 0.425]),
    smoke([0.09, 0.09], [0.29, 0.21], [0.91, 0.08], [0.72, 0.2]),
    mist(0.54, 0.14)
  ),
  "silt-docks-battle": scene(
    [water(0.5, 0.54, 0.17, 0.06), sky(0.5, 0.32, 0.038, 0.13)],
    lamps([0.142, 0.125], [0.858, 0.125], [0.216, 0.417], [0.784, 0.417]),
    mist(0.5, 0.13),
    area("glint", 0.38, 0.5, 0.24, 0.08, 10)
  ),
  "lantern-square-battle": scene(
    [sky(0.39, 0.07, 0.12, 0.09), sky(0.66, 0.05, 0.07, 0.06)],
    lamps([0.242, 0.344], [0.759, 0.344], [0.075, 0.42], [0.923, 0.42], [0.37, 0.46], [0.63, 0.46]),
    mist(0.54, 0.14),
    fall("rain", 45)
  ),
  "high-terrace-battle": scene(
    [water(0.5, 0.495, 0.14, 0.045), sky(0.63, 0.1, 0.15, 0.13)],
    fires([0.203, 0.475], [0.797, 0.475]),
    mist(0.46, 0.09)
  ),
  "sunken-archive-battle": scene(
    [water(0.5, 0.52, 0.15, 0.03)],
    fires([0.2, 0.47], [0.8, 0.47]),
    lamps([0.144, 0.4], [0.855, 0.4], [0.167, 0.333], [0.831, 0.333]),
    greenFires([0.447, 0.345], [0.553, 0.345]),
    mist(0.53, 0.13),
    area("drip", 0.3, 0.12, 0.4, 0.4, 6),
    area("motes", 0.3, 0.2, 0.4, 0.35, 18)
  ),
  "cloister-of-ash-battle": scene(
    [sky(0.45, 0.1, 0.12, 0.1)],
    fires([0.203, 0.475], [0.797, 0.475]),
    fall("ash", 22),
    mist(0.52, 0.11)
  ),
  "drowned-vaults-battle": scene(
    [water(0.5, 0.54, 0.12, 0.06), water(0.5, 0.08, 0.05, 0.1)],
    greenFires([0.2, 0.47], [0.8, 0.47]),
    area("drip", 0.28, 0.42, 0.03, 0.15, 14),
    area("drip", 0.69, 0.42, 0.03, 0.15, 14),
    area("drip", 0.34, 0.1, 0.32, 0.4, 7),
    mist(0.53, 0.14)
  ),
  // Book 2
  "greenwood-battle": scene(
    [
      leaves(0.1, 0.07, 0.18, 0.17),
      leaves(0.9, 0.07, 0.18, 0.17),
      leaves(0.31, 0.06, 0.12, 0.13),
      leaves(0.69, 0.06, 0.12, 0.13),
      leaves(0.5, 0.04, 0.14, 0.08)
    ],
    lamps([0.153, 0.344], [0.31, 0.378], [0.695, 0.39], [0.847, 0.344]),
    fall("leaves", 11),
    mist(0.5, 0.07),
    area("motes", 0.3, 0.2, 0.4, 0.37, 16)
  ),
  "old-harrow-manor-battle": scene(
    [leaves(0.09, 0.06, 0.13, 0.13), leaves(0.91, 0.06, 0.13, 0.13), sky(0.44, 0.05, 0.14, 0.06)],
    fires([0.2, 0.47], [0.8, 0.47]),
    lamps([0.15, 0.375], [0.85, 0.375]),
    fall("leaves", 9),
    mist(0.51, 0.1)
  ),
  "granary-mill-battle": scene(
    [leaves(0.395, 0.47, 0.08, 0.05), sky(0.4, 0.1, 0.11, 0.1), water(0.695, 0.45, 0.03, 0.07)],
    lamps([0.158, 0.34], [0.842, 0.34]),
    area("drip", 0.685, 0.4, 0.02, 0.1, 9),
    area("motes", 0.25, 0.3, 0.5, 0.27, 34)
  ),
  "tourney-ground-battle": scene(
    [
      cloth(0.155, 0.045, 0.04, 0.06),
      cloth(0.85, 0.05, 0.04, 0.06),
      cloth(0.32, 0.25, 0.035, 0.035),
      cloth(0.41, 0.27, 0.03, 0.03),
      cloth(0.6, 0.25, 0.035, 0.035),
      cloth(0.11, 0.2, 0.11, 0.06),
      cloth(0.89, 0.2, 0.11, 0.06),
      cloth(0.2, 0.58, 0.05, 0.075),
      cloth(0.8, 0.58, 0.05, 0.075),
      sky(0.5, 0.13, 0.22, 0.15)
    ],
    fires([0.063, 0.49], [0.94, 0.49], [0.33, 0.455], [0.67, 0.455]),
    area("motes", 0.25, 0.32, 0.5, 0.25, 22)
  ),
  "gaunts-keep-battle": scene(
    [sky(0.63, 0.09, 0.16, 0.11), sky(0.22, 0.06, 0.08, 0.07)],
    fires([0.203, 0.475], [0.797, 0.475]),
    fall("rain", 75),
    lightning(0.42, 0.1),
    mist(0.5, 0.11)
  ),
  "scorched-ring-battle": scene(
    [sky(0.5, 0.1, 0.33, 0.12)],
    fires([0.2, 0.47], [0.8, 0.47]),
    distantFires([0.336, 0.366], [0.657, 0.366], [0.968, 0.385], [0.03, 0.44]),
    darkSmoke([0.36, 0.33], [0.675, 0.33], [0.455, 0.39]),
    area("embers", 0.05, 0.3, 0.9, 0.27, 16),
    fall("ash", 12)
  ),
  "inside-the-hill-battle": scene(
    [],
    fires([0.2, 0.47], [0.8, 0.47]),
    lamps([0.36, 0.35], [0.64, 0.35]),
    area("motes", 0.25, 0.15, 0.5, 0.42, 30),
    mist(0.53, 0.11)
  ),
  "living-hoard-battle": scene(
    [],
    { kind: "lamp", u: 0.5, v: 0.4, size: 3.4 },
    fires([0.2, 0.47], [0.8, 0.47]),
    area("glint", 0.02, 0.55, 0.28, 0.2, 14),
    area("glint", 0.7, 0.55, 0.28, 0.2, 14),
    area("glint", 0.34, 0.45, 0.32, 0.12, 12),
    area("motes", 0.3, 0.2, 0.4, 0.37, 26)
  ),
  // Book 3
  "solstice-concourse": scene(
    [],
    fires([0.106, 0.51], [0.216, 0.69], [0.32, 0.625], [0.62, 0.725], [0.81, 0.625]),
    area("glint", 0.12, 0.05, 0.76, 0.17, 20),
    fall("snow", 30)
  ),
  "crystal-palace": scene(
    [],
    lamps([0.219, 0.547], [0.78, 0.547], [0.32, 0.59], [0.68, 0.59], [0.5, 0.355]),
    area("glint", 0.2, 0.1, 0.6, 0.55, 26),
    area("motes", 0.3, 0.2, 0.4, 0.37, 18)
  ),
  "thaw-border-camp-battle": scene(
    [
      cloth(0.2, 0.075, 0.06, 0.055),
      cloth(0.12, 0.17, 0.11, 0.045),
      cloth(0.84, 0.17, 0.11, 0.045),
      cloth(0.16, 0.26, 0.03, 0.1),
      cloth(0.83, 0.26, 0.03, 0.1),
      cloth(0.36, 0.22, 0.05, 0.06),
      cloth(0.66, 0.2, 0.05, 0.06)
    ],
    fires([0.06, 0.43], [0.198, 0.375], [0.945, 0.43], [0.8, 0.375], [0.356, 0.33], [0.65, 0.35]),
    smoke([0.62, 0.11], [0.42, 0.12]),
    fall("snow", 20)
  ),
  alderwick: scene(
    [],
    smoke([0.117, 0.47], [0.28, 0.4], [0.555, 0.41], [0.685, 0.385]),
    lamps([0.36, 0.56], [0.45, 0.55], [0.6, 0.66], [0.3, 0.7]),
    fall("snow", 34)
  ),
  "season-gates-battle": scene(
    [sky(0.5, 0.45, 0.06, 0.08)],
    fires([0.203, 0.475], [0.797, 0.475]),
    fall("snow", 30),
    mist(0.51, 0.13)
  ),
  "season-gates-cracked-battle": scene(
    [sky(0.5, 0.45, 0.06, 0.08)],
    fires([0.2, 0.47], [0.8, 0.47]),
    lamps([0.4, 0.135], [0.6, 0.135], [0.42, 0.33], [0.58, 0.33], [0.48, 0.82], [0.56, 0.88]),
    area("embers", 0.25, 0.3, 0.5, 0.27, 12),
    fall("snow", 26)
  ),
  "unnamed-hamlet-battle": scene(
    [leaves(0.06, 0.07, 0.08, 0.1), leaves(0.86, 0.06, 0.08, 0.08), leaves(0.33, 0.24, 0.05, 0.09)],
    fall("snow", 36),
    mist(0.49, 0.14)
  ),
  "bell-vault": scene(
    [],
    lamps([0.58, 0.625]),
    area("motes", 0.3, 0.2, 0.45, 0.37, 30),
    area("glint", 0.08, 0.36, 0.25, 0.45, 10),
    area("glint", 0.62, 0.45, 0.2, 0.25, 6)
  ),
  "solstice-dais-battle": scene(
    [],
    lamps([0.152, 0.478], [0.41, 0.49], [0.59, 0.49], [0.72, 0.478], [0.85, 0.478]),
    area("glint", 0.2, 0.04, 0.6, 0.24, 18),
    fall("snow", 22),
    mist(0.56, 0.11)
  ),
  // Book 4
  "gannet-reach-battle": scene(
    [sky(0.33, 0.14, 0.11, 0.13), sky(0.67, 0.14, 0.11, 0.13), sky(0.3, 0.45, 0.1, 0.06), sky(0.7, 0.45, 0.1, 0.06), cloth(0.09, 0.26, 0.07, 0.14), cloth(0.91, 0.26, 0.07, 0.14)],
    lamps([0.27, 0.425], [0.73, 0.425]),
    mist(0.47, 0.16),
    area("motes", 0.3, 0.1, 0.4, 0.4, 12)
  ),
  "chainhead-pier-battle": scene(
    [sky(0.33, 0.09, 0.12, 0.1), sky(0.67, 0.09, 0.12, 0.1), cloth(0.094, 0.28, 0.1, 0.07), cloth(0.9, 0.3, 0.09, 0.07)],
    lamps([0.216, 0.33], [0.786, 0.33]),
    mist(0.51, 0.14)
  ),
  "merrow-lark-battle": scene(
    [cloth(0.09, 0.16, 0.11, 0.2), cloth(0.91, 0.16, 0.11, 0.2), sky(0.36, 0.39, 0.1, 0.08), sky(0.64, 0.39, 0.1, 0.08)],
    lamps([0.25, 0.43], [0.75, 0.43]),
    mist(0.44, 0.2),
    mist(0.2, 0.12)
  ),
  "admiralty-yards-battle": scene(
    [sky(0.5, 0.18, 0.2, 0.17), sky(0.5, 0.45, 0.15, 0.11), cloth(0.33, 0.18, 0.08, 0.1), cloth(0.67, 0.09, 0.08, 0.05)],
    lamps([0.18, 0.31], [0.847, 0.294], [0.62, 0.275], [0.69, 0.41]),
    fall("rain", 80),
    lightning(0.52, 0.2),
    mist(0.55, 0.09)
  ),
  "ballast-exchange-vaults-battle": scene(
    [],
    lamps([0.225, 0.48], [0.9, 0.5]),
    area("motes", 0.45, 0.2, 0.22, 0.37, 40),
    area("glint", 0.18, 0.5, 0.08, 0.24, 7),
    area("glint", 0.85, 0.5, 0.11, 0.24, 7)
  ),
  "chain-wright-gantries-battle": scene(
    [sky(0.34, 0.24, 0.1, 0.14), sky(0.66, 0.24, 0.1, 0.14), cloth(0.255, 0.18, 0.025, 0.14), cloth(0.745, 0.24, 0.025, 0.12), cloth(0.6, 0.13, 0.02, 0.14)],
    lamps([0.196, 0.44], [0.804, 0.44]),
    mist(0.52, 0.15)
  ),
  "long-reckoning-battle": scene(
    [sky(0.5, 0.2, 0.22, 0.17), cloth(0.265, 0.165, 0.07, 0.07), cloth(0.735, 0.23, 0.07, 0.07)],
    lamps([0.3, 0.38], [0.7, 0.38]),
    fall("rain", 85),
    lightning(0.34, 0.18),
    lightning(0.66, 0.2)
  ),
  "undercloud-chain-battle": scene(
    [sky(0.33, 0.2, 0.11, 0.17), sky(0.67, 0.2, 0.11, 0.17)],
    lamps([0.217, 0.367], [0.78, 0.367]),
    fall("rain", 70),
    area("drip", 0.45, 0.25, 0.1, 0.35, 18),
    mist(0.62, 0.16)
  ),
  "salvage-nets-battle": scene(
    [cloth(0.31, 0.19, 0.1, 0.15), cloth(0.67, 0.19, 0.1, 0.15)],
    lamps([0.2, 0.29], [0.8, 0.29]),
    fall("rain", 55),
    mist(0.52, 0.12)
  ),
  "master-anchor-battle": scene(
    [sky(0.62, 0.14, 0.13, 0.11), sky(0.63, 0.42, 0.08, 0.05)],
    lamps([0.033, 0.35], [0.23, 0.46], [0.767, 0.46], [0.945, 0.34]),
    mist(0.52, 0.16),
    mist(0.3, 0.08)
  ),
  // Book 5
  "chalk-pier-battle": scene(
    [water(0.06, 0.515, 0.07, 0.045), water(0.94, 0.515, 0.07, 0.045), water(0.5, 0.38, 0.11, 0.04), sky(0.5, 0.05, 0.2, 0.06)],
    lamps([0.286, 0.267], [0.71, 0.267]),
    mist(0.43, 0.16),
    area("motes", 0.25, 0.32, 0.5, 0.25, 26)
  ),
  "lantern-ward-battle": scene(
    [],
    lamps([0.053, 0.43], [0.316, 0.497], [0.8, 0.48], [0.39, 0.5]),
    mist(0.54, 0.14),
    fall("rain", 38)
  ),
  "sluice-vault-battle": scene(
    [water(0.5, 0.4, 0.055, 0.2), water(0.24, 0.58, 0.06, 0.05), water(0.76, 0.58, 0.06, 0.05)],
    lamps([0.033, 0.356], [0.21, 0.37], [0.79, 0.37], [0.967, 0.356]),
    area("drip", 0.47, 0.18, 0.06, 0.42, 28),
    area("drip", 0.28, 0.1, 0.44, 0.45, 6),
    mist(0.61, 0.14)
  ),
  "chalk-galleries-battle": scene(
    [],
    lamps([0.055, 0.56], [0.216, 0.556], [0.31, 0.57], [0.69, 0.57], [0.78, 0.56], [0.945, 0.56]),
    area("motes", 0.3, 0.1, 0.4, 0.47, 36),
    mist(0.6, 0.07)
  ),
  "surety-vaults-battle": scene(
    [],
    lamps([0.25, 0.2], [0.75, 0.2], [0.35, 0.32], [0.65, 0.32]),
    area("motes", 0.3, 0.15, 0.4, 0.42, 30),
    mist(0.56, 0.11)
  ),
  "unwritten-margin-battle": scene(
    [cloth(0.38, 0.36, 0.13, 0.17), cloth(0.6, 0.32, 0.13, 0.17), sky(0.5, 0.52, 0.2, 0.1)],
    lamps([0.28, 0.186], [0.74, 0.186]),
    fall("pages", 7),
    mist(0.52, 0.13)
  ),
  "seat-of-the-ledger-battle": scene(
    [cloth(0.13, 0.24, 0.045, 0.22), cloth(0.95, 0.24, 0.045, 0.22)],
    lamps([0.6, 0.03]),
    area("motes", 0.46, 0.06, 0.24, 0.5, 44)
  )
};
