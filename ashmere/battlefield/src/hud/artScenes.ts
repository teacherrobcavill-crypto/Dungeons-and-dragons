/**
 * What moves in each story illustration (district banners and plates; not portraits).
 *
 * Coordinates are fractions of the painting (0,0 top-left). Keyed by path under
 * assets/art without extension, because books reuse file names.
 */

import {
  area,
  cloth,
  darkSmoke,
  distantFires,
  fall,
  fires,
  lamps,
  leaves,
  lightning,
  mist,
  scene,
  sky,
  smoke,
  water,
  type BackdropEffect,
  type BackdropScene
} from "./backdropScenes.js";

type Point = readonly [number, number];

/** Small or far-off lanterns, candles and braziers. */
const glows = (...at: Point[]): BackdropEffect[] => at.map(([u, v]) => ({ kind: "lamp", u, v, size: 0.55 }));

export const ART_SCENES: Readonly<Record<string, BackdropScene>> = {
  // Book 1: Ashmere
  "districts/cloister-of-ash": scene(
    [water(0.86, 0.6, 0.1, 0.22), water(0.76, 0.26, 0.14, 0.05)],
    glows([0.22, 0.73], [0.3, 0.69], [0.37, 0.57], [0.45, 0.66], [0.53, 0.68], [0.6, 0.66], [0.42, 0.72]),
    mist(0.8, 0.09)
  ),
  "districts/drowned-vaults": scene(
    [water(0.47, 0.87, 0.3, 0.1)],
    lamps([0.1, 0.4], [0.9, 0.4], [0.83, 0.27]),
    glows([0.26, 0.54], [0.42, 0.52], [0.67, 0.29], [0.7, 0.54], [0.91, 0.54]),
    mist(0.68, 0.11),
    area("glint", 0.3, 0.8, 0.4, 0.15, 7),
    area("drip", 0.25, 0.1, 0.5, 0.45, 5)
  ),
  "districts/high-terrace": scene(
    [sky(0.2, 0.2, 0.2, 0.18)],
    glows([0.64, 0.29], [0.72, 0.23], [0.86, 0.36], [0.87, 0.34], [0.36, 0.68], [0.51, 0.53]),
    smoke([0.05, 0.52], [0.56, 0.08], [0.9, 0.04]),
    mist(0.72, 0.1),
    fall("leaves", 5)
  ),
  "districts/lantern-square": scene(
    [sky(0.18, 0.1, 0.05, 0.1)],
    lamps([0.37, 0.23]),
    glows([0.37, 0.56], [0.72, 0.29], [0.79, 0.49], [0.65, 0.47], [0.87, 0.47]),
    mist(0.8, 0.1),
    fall("rain", 40)
  ),
  "districts/salt-refinery": scene(
    [water(0.09, 0.75, 0.09, 0.08), sky(0.12, 0.12, 0.11, 0.11)],
    fires([0.76, 0.72]),
    distantFires([0.64, 0.73], [0.59, 0.72], [0.43, 0.7]),
    glows([0.91, 0.2], [0.72, 0.56]),
    smoke([0.37, 0.09], [0.54, 0.12], [0.67, 0.07], [0.81, 0.3], [0.27, 0.34]),
    mist(0.82, 0.08),
    area("embers", 0.55, 0.45, 0.25, 0.28, 10)
  ),
  "districts/silt-docks": scene(
    [water(0.7, 0.6, 0.07, 0.07), water(0.55, 0.57, 0.08, 0.06)],
    lamps([0.17, 0.34]),
    glows([0.74, 0.41], [0.92, 0.38], [0.39, 0.5]),
    smoke([0.23, 0.31]),
    mist(0.55, 0.11),
    area("glint", 0.62, 0.55, 0.2, 0.2, 9)
  ),
  "districts/sunken-archive": scene(
    [water(0.46, 0.9, 0.22, 0.09)],
    lamps([0.285, 0.2], [0.279, 0.58], [0.83, 0.49]),
    glows([0.43, 0.57], [0.52, 0.63], [0.86, 0.61]),
    mist(0.74, 0.11),
    area("drip", 0.3, 0.1, 0.45, 0.5, 6),
    area("motes", 0.25, 0.2, 0.5, 0.45, 16)
  ),
  "districts/watchtower": scene(
    [sky(0.14, 0.22, 0.15, 0.2), sky(0.74, 0.2, 0.22, 0.18), water(0.7, 0.68, 0.18, 0.06), water(0.17, 0.66, 0.1, 0.04)],
    fires([0.335, 0.08]),
    glows([0.37, 0.56], [0.37, 0.63]),
    smoke([0.39, 0.05]),
    mist(0.68, 0.11),
    area("glint", 0.5, 0.65, 0.35, 0.15, 7)
  ),
  "plates/title-ashmere": scene(
    [water(0.62, 0.84, 0.14, 0.13), water(0.83, 0.86, 0.14, 0.1), sky(0.2, 0.14, 0.18, 0.12), sky(0.82, 0.12, 0.14, 0.1)],
    lamps([0.62, 0.12]),
    smoke([0.66, 0.2], [0.36, 0.36]),
    mist(0.66, 0.13),
    area("glint", 0.55, 0.75, 0.16, 0.2, 8)
  ),
  "plates/act-1-missing-ledger": scene(
    [],
    lamps([0.773, 0.3]),
    glows([0.554, 0.38], [0.344, 0.22]),
    area("motes", 0.5, 0.15, 0.45, 0.5, 18),
    area("drip", 0.08, 0.02, 0.4, 0.3, 7)
  ),
  "plates/act-2-the-rationing": scene(
    [sky(0.62, 0.14, 0.12, 0.12)],
    distantFires([0.605, 0.74]),
    glows([0.545, 0.54]),
    smoke([0.62, 0.68]),
    mist(0.6, 0.09),
    fall("rain", 55),
    area("embers", 0.55, 0.5, 0.1, 0.22, 7)
  ),
  "plates/act-3-the-long-dark": scene(
    [sky(0.3, 0.14, 0.2, 0.13), sky(0.92, 0.3, 0.09, 0.14), water(0.9, 0.93, 0.1, 0.06)],
    lamps([0.722, 0.16]),
    smoke([0.8, 0.14]),
    mist(0.76, 0.12),
    fall("rain", 45),
    area("embers", 0.7, 0.04, 0.25, 0.18, 8)
  ),
  "plates/act-4-drowned-vaults": scene(
    [water(0.5, 0.87, 0.28, 0.12)],
    glows([0.444, 0.73]),
    mist(0.58, 0.12),
    area("drip", 0.15, 0.1, 0.65, 0.55, 8),
    area("glint", 0.3, 0.8, 0.45, 0.16, 7)
  ),

  // Book 2: The Wyrmtithe Marches
  "wyrmtithe/districts/gaunts-keep": scene(
    [cloth(0.47, 0.18, 0.04, 0.07), cloth(0.545, 0.17, 0.04, 0.07), sky(0.13, 0.13, 0.09, 0.07), sky(0.78, 0.11, 0.12, 0.07), leaves(0.9, 0.65, 0.05, 0.09)],
    smoke([0.353, 0.24]),
    area("motes", 0.1, 0.6, 0.8, 0.35, 14)
  ),
  "wyrmtithe/districts/granary-mill": scene(
    [water(0.17, 0.72, 0.16, 0.09), sky(0.16, 0.2, 0.11, 0.07), sky(0.72, 0.16, 0.12, 0.07)],
    area("glint", 0.05, 0.66, 0.3, 0.12, 9),
    area("motes", 0.25, 0.4, 0.55, 0.4, 14)
  ),
  "wyrmtithe/districts/greenwood": scene(
    [leaves(0.13, 0.49, 0.1, 0.15), leaves(0.34, 0.45, 0.11, 0.17), leaves(0.57, 0.52, 0.08, 0.12), leaves(0.76, 0.53, 0.11, 0.13), leaves(0.91, 0.55, 0.08, 0.13), sky(0.17, 0.16, 0.12, 0.08), sky(0.72, 0.13, 0.13, 0.08)],
    fall("leaves", 9),
    area("motes", 0.1, 0.4, 0.8, 0.35, 14)
  ),
  "wyrmtithe/districts/inside-the-hill": scene(
    [],
    mist(0.72, 0.13),
    area("motes", 0.15, 0.15, 0.7, 0.6, 22),
    area("glint", 0.2, 0.06, 0.6, 0.16, 5)
  ),
  "wyrmtithe/districts/living-hoard": scene(
    [],
    area("glint", 0.05, 0.62, 0.3, 0.32, 12),
    area("glint", 0.66, 0.62, 0.3, 0.32, 12),
    area("motes", 0.2, 0.2, 0.6, 0.5, 18),
    mist(0.62, 0.09)
  ),
  "wyrmtithe/districts/old-harrow-manor": scene(
    [leaves(0.34, 0.45, 0.05, 0.09), leaves(0.2, 0.83, 0.16, 0.11), leaves(0.8, 0.83, 0.16, 0.11), sky(0.23, 0.15, 0.14, 0.08), sky(0.7, 0.13, 0.15, 0.08), sky(0.85, 0.25, 0.09, 0.06)],
    fall("leaves", 6),
    area("motes", 0.1, 0.5, 0.8, 0.4, 14)
  ),
  "wyrmtithe/districts/pips-hideout": scene(
    [leaves(0.11, 0.38, 0.13, 0.22), leaves(0.29, 0.3, 0.12, 0.13), leaves(0.71, 0.33, 0.12, 0.13), leaves(0.89, 0.38, 0.13, 0.22), water(0.5, 0.83, 0.08, 0.06), sky(0.3, 0.07, 0.12, 0.05)],
    smoke([0.465, 0.5]),
    fall("leaves", 8),
    area("motes", 0.2, 0.45, 0.6, 0.35, 16)
  ),
  "wyrmtithe/districts/scorched-ring": scene(
    [sky(0.2, 0.15, 0.2, 0.1), sky(0.8, 0.14, 0.18, 0.1)],
    darkSmoke([0.22, 0.52], [0.14, 0.64]),
    smoke([0.64, 0.38], [0.65, 0.57], [0.78, 0.55], [0.4, 0.68]),
    fall("ash", 14),
    area("embers", 0.1, 0.55, 0.8, 0.25, 9)
  ),
  "wyrmtithe/districts/tithe-stone-shrine": scene(
    [sky(0.15, 0.13, 0.11, 0.07), sky(0.72, 0.1, 0.12, 0.07), leaves(0.91, 0.66, 0.05, 0.09), leaves(0.18, 0.86, 0.15, 0.08)],
    area("motes", 0.28, 0.3, 0.45, 0.45, 20),
    area("glint", 0.46, 0.25, 0.08, 0.3, 4)
  ),
  "wyrmtithe/districts/tourney-ground": scene(
    [cloth(0.11, 0.57, 0.11, 0.05), cloth(0.88, 0.57, 0.11, 0.05), cloth(0.4, 0.54, 0.09, 0.05), cloth(0.62, 0.54, 0.09, 0.05), sky(0.17, 0.14, 0.12, 0.07), sky(0.72, 0.11, 0.13, 0.07)],
    smoke([0.497, 0.14]),
    area("motes", 0.25, 0.6, 0.5, 0.35, 12)
  ),
  "wyrmtithe/districts/wyrmsfoot": scene(
    [cloth(0.57, 0.68, 0.06, 0.07), sky(0.17, 0.14, 0.12, 0.07), sky(0.72, 0.11, 0.13, 0.07)],
    smoke([0.497, 0.14], [0.22, 0.58], [0.78, 0.6]),
    area("motes", 0.1, 0.55, 0.8, 0.4, 14)
  ),
  "wyrmtithe/plates/title-wyrmtithe": scene(
    [sky(0.15, 0.17, 0.12, 0.07), sky(0.75, 0.14, 0.16, 0.08), leaves(0.9, 0.57, 0.06, 0.1), leaves(0.5, 0.88, 0.4, 0.1)],
    smoke([0.357, 0.18]),
    mist(0.6, 0.07),
    area("motes", 0.1, 0.6, 0.8, 0.35, 16)
  ),

  // Book 3: The Thornwinter Court
  "thornwinter/districts/alderwick": scene(
    [],
    glows([0.34, 0.62], [0.41, 0.6], [0.43, 0.7], [0.62, 0.8], [0.74, 0.74]),
    smoke([0.22, 0.45], [0.55, 0.44], [0.68, 0.44], [0.11, 0.6]),
    fall("snow", 30),
    area("glint", 0.2, 0.05, 0.6, 0.12, 6)
  ),
  "thornwinter/districts/alderwick-glazed": scene(
    [],
    smoke([0.22, 0.45], [0.68, 0.44]),
    fall("snow", 12),
    area("glint", 0.15, 0.35, 0.7, 0.45, 18),
    mist(0.75, 0.09)
  ),
  "thornwinter/districts/bell-vault": scene(
    [],
    lamps([0.58, 0.68]),
    area("motes", 0.25, 0.25, 0.55, 0.5, 18),
    area("glint", 0.08, 0.3, 0.3, 0.5, 8)
  ),
  "thornwinter/districts/blank-gallery": scene(
    [],
    glows([0.34, 0.4], [0.33, 0.55]),
    fall("snow", 26),
    mist(0.78, 0.08)
  ),
  "thornwinter/districts/crystal-palace": scene(
    [],
    glows([0.22, 0.56], [0.32, 0.61], [0.68, 0.61], [0.78, 0.56], [0.5, 0.29], [0.33, 0.74], [0.66, 0.74], [0.41, 0.72], [0.59, 0.72]),
    area("glint", 0.2, 0.1, 0.6, 0.55, 14),
    area("motes", 0.25, 0.2, 0.5, 0.5, 14)
  ),
  "thornwinter/districts/crystal-palace-glazed": scene(
    [],
    distantFires([0.33, 0.77], [0.65, 0.73]),
    glows([0.49, 0.68], [0.53, 0.64], [0.63, 0.66]),
    area("glint", 0.15, 0.1, 0.7, 0.75, 22),
    mist(0.76, 0.09)
  ),
  "thornwinter/districts/season-gates": scene(
    [],
    fires([0.475, 0.72]),
    distantFires([0.315, 0.27], [0.625, 0.19]),
    glows([0.49, 0.62], [0.45, 0.86], [0.8, 0.17]),
    fall("snow", 30),
    area("embers", 0.4, 0.45, 0.18, 0.4, 14)
  ),
  "thornwinter/districts/season-gates-cracked": scene(
    [],
    fires([0.475, 0.72], [0.48, 0.58]),
    distantFires([0.362, 0.2], [0.63, 0.13]),
    darkSmoke([0.48, 0.5]),
    fall("snow", 40),
    area("embers", 0.36, 0.35, 0.26, 0.5, 22)
  ),
  "thornwinter/districts/season-gates-hushed": scene(
    [],
    fall("snow", 12),
    mist(0.84, 0.13),
    smoke([0.475, 0.82]),
    area("glint", 0.15, 0.3, 0.7, 0.4, 12)
  ),
  "thornwinter/districts/solstice-concourse": scene(
    [],
    distantFires([0.11, 0.6], [0.215, 0.58], [0.21, 0.74], [0.32, 0.7], [0.615, 0.76], [0.81, 0.66], [0.675, 0.69]),
    glows([0.33, 0.55], [0.4, 0.5], [0.62, 0.53], [0.72, 0.56]),
    fall("snow", 26)
  ),
  "thornwinter/districts/solstice-concourse-glazed": scene(
    [],
    glows([0.37, 0.4], [0.64, 0.42]),
    fall("snow", 10),
    area("glint", 0.1, 0.3, 0.8, 0.5, 20),
    mist(0.72, 0.08)
  ),
  "thornwinter/districts/solstice-dais": scene(
    [],
    distantFires([0.22, 0.66], [0.78, 0.66]),
    glows([0.405, 0.62], [0.595, 0.62], [0.29, 0.62], [0.71, 0.62]),
    area("motes", 0.25, 0.1, 0.5, 0.6, 20),
    area("glint", 0.28, 0.03, 0.44, 0.25, 8),
    fall("snow", 10)
  ),
  "thornwinter/districts/thaw-border-camp": scene(
    [cloth(0.23, 0.16, 0.07, 0.07), cloth(0.495, 0.3, 0.025, 0.08), cloth(0.375, 0.27, 0.025, 0.05), cloth(0.84, 0.4, 0.035, 0.05), sky(0.7, 0.13, 0.2, 0.11)],
    fires([0.385, 0.7]),
    distantFires([0.555, 0.63], [0.647, 0.59], [0.774, 0.52]),
    smoke([0.39, 0.62], [0.776, 0.47]),
    fall("snow", 30),
    area("embers", 0.3, 0.4, 0.4, 0.3, 12)
  ),
  "thornwinter/districts/unnamed-hamlet": scene(
    [],
    fall("snow", 30),
    mist(0.66, 0.11),
    smoke([0.27, 0.17], [0.84, 0.13])
  ),
  "thornwinter/plates/act1-cracked-weir": scene(
    [],
    glows([0.465, 0.84], [0.5, 0.66], [0.36, 0.68], [0.62, 0.66]),
    smoke([0.46, 0.82]),
    fall("snow", 36),
    area("embers", 0.28, 0.45, 0.45, 0.4, 18)
  ),
  "thornwinter/plates/act1-frost-strangers": scene(
    [],
    lamps([0.443, 0.54]),
    fall("snow", 28),
    mist(0.86, 0.09)
  ),
  "thornwinter/plates/act1-frozen-causeway": scene(
    [sky(0.2, 0.14, 0.18, 0.12)],
    lamps([0.277, 0.32]),
    glows([0.73, 0.52]),
    fall("snow", 24),
    mist(0.62, 0.11),
    area("glint", 0.55, 0.62, 0.35, 0.2, 10),
    area("motes", 0.35, 0.3, 0.2, 0.2, 10)
  ),
  "thornwinter/plates/act1-glass-freeze": scene(
    [],
    distantFires([0.195, 0.29], [0.365, 0.33], [0.52, 0.34], [0.845, 0.33]),
    area("glint", 0.1, 0.05, 0.8, 0.6, 22),
    area("motes", 0.3, 0.1, 0.4, 0.5, 14)
  ),
  "thornwinter/plates/act1-thaw-ultimatum": scene(
    [cloth(0.13, 0.17, 0.035, 0.05)],
    fires([0.066, 0.55]),
    distantFires([0.46, 0.55]),
    smoke([0.07, 0.47], [0.45, 0.49]),
    fall("snow", 28),
    area("embers", 0.02, 0.3, 0.3, 0.3, 9)
  ),
  "thornwinter/plates/act2-bell-vault": scene(
    [],
    fires([0.845, 0.46]),
    distantFires([0.655, 0.47]),
    smoke([0.85, 0.38]),
    mist(0.6, 0.1),
    fall("snow", 14),
    area("glint", 0.05, 0.1, 0.3, 0.45, 9)
  ),
  "thornwinter/plates/act2-trial-hospitality": scene(
    [cloth(0.355, 0.24, 0.07, 0.14), cloth(0.08, 0.3, 0.03, 0.04)],
    fires([0.208, 0.52], [0.802, 0.56]),
    distantFires([0.705, 0.53]),
    smoke([0.21, 0.45], [0.8, 0.48]),
    fall("snow", 34),
    area("embers", 0.25, 0.15, 0.55, 0.35, 16)
  ),
  "thornwinter/plates/act2-wren-stepout": scene(
    [],
    lamps([0.599, 0.25], [0.801, 0.18]),
    smoke([0.05, 0.5], [0.1, 0.72], [0.86, 0.4]),
    fall("snow", 26),
    mist(0.72, 0.09)
  ),
  "thornwinter/plates/act3-blank-gallery": scene(
    [],
    area("motes", 0.15, 0.15, 0.25, 0.55, 22),
    area("motes", 0.45, 0.25, 0.4, 0.45, 10),
    smoke([0.17, 0.62])
  ),
  "thornwinter/plates/act3-crystal-coup": scene(
    [],
    distantFires([0.172, 0.29], [0.44, 0.38], [0.9, 0.31]),
    glows([0.595, 0.42], [0.688, 0.44], [0.87, 0.39]),
    fall("snow", 16),
    area("glint", 0.08, 0.3, 0.55, 0.4, 20),
    mist(0.7, 0.09)
  ),
  "thornwinter/plates/act3-spoken-name": scene(
    [],
    lamps([0.447, 0.52]),
    distantFires([0.62, 0.68]),
    area("motes", 0.35, 0.3, 0.2, 0.35, 20),
    area("glint", 0.55, 0.2, 0.4, 0.45, 9)
  ),
  "thornwinter/plates/act4-founding-ring": scene(
    [],
    lamps([0.594, 0.58]),
    fall("snow", 16),
    area("motes", 0.25, 0.3, 0.55, 0.5, 14)
  ),
  "thornwinter/plates/act4-solstice-dais": scene(
    [sky(0.5, 0.33, 0.08, 0.18)],
    distantFires([0.092, 0.57], [0.232, 0.57], [0.907, 0.57]),
    smoke([0.5, 0.52]),
    area("motes", 0.3, 0.1, 0.4, 0.6, 26),
    fall("snow", 10)
  ),

  // Book 4: The Tethered Isles
  "book4/districts/admiralty-yards": scene(
    [cloth(0.875, 0.085, 0.035, 0.04), sky(0.12, 0.2, 0.11, 0.14), sky(0.1, 0.85, 0.11, 0.13)],
    distantFires([0.78, 0.79], [0.83, 0.54]),
    smoke([0.77, 0.66], [0.84, 0.47]),
    mist(0.86, 0.11)
  ),
  "book4/districts/admiralty-yards-becalmed": scene(
    [],
    distantFires([0.78, 0.79]),
    smoke([0.77, 0.66]),
    mist(0.85, 0.12)
  ),
  "book4/districts/ballast-exchange": scene(
    [sky(0.645, 0.44, 0.04, 0.12), sky(0.74, 0.4, 0.035, 0.12)],
    glows([0.09, 0.27], [0.11, 0.48], [0.2, 0.5], [0.1, 0.7]),
    area("motes", 0.25, 0.15, 0.55, 0.65, 22),
    area("glint", 0.05, 0.2, 0.25, 0.55, 9)
  ),
  "book4/districts/ballast-exchange-becalmed": scene(
    [],
    glows([0.09, 0.27], [0.11, 0.48], [0.1, 0.7]),
    area("motes", 0.25, 0.15, 0.55, 0.65, 10),
    mist(0.84, 0.09)
  ),
  "book4/districts/caldra": scene(
    [sky(0.52, 0.1, 0.11, 0.1), sky(0.76, 0.14, 0.14, 0.12), water(0.55, 0.85, 0.22, 0.07), water(0.87, 0.77, 0.09, 0.14)],
    glows([0.16, 0.65], [0.21, 0.8], [0.29, 0.52], [0.42, 0.66], [0.59, 0.71], [0.7, 0.65], [0.87, 0.59]),
    smoke([0.24, 0.3], [0.64, 0.38]),
    mist(0.56, 0.07),
    area("glint", 0.35, 0.78, 0.45, 0.14, 10)
  ),
  "book4/districts/chain-wright-gantries": scene(
    [sky(0.75, 0.27, 0.08, 0.11), sky(0.76, 0.7, 0.13, 0.2), sky(0.32, 0.8, 0.09, 0.09)],
    glows([0.3, 0.47], [0.265, 0.66], [0.31, 0.67]),
    mist(0.84, 0.1),
    area("motes", 0.3, 0.3, 0.45, 0.5, 10)
  ),
  "book4/districts/chain-wright-gantries-becalmed": scene(
    [],
    glows([0.3, 0.47], [0.265, 0.66], [0.31, 0.67]),
    mist(0.82, 0.12)
  ),
  "book4/districts/chainhead": scene(
    [sky(0.43, 0.6, 0.06, 0.06), sky(0.58, 0.6, 0.06, 0.06), sky(0.14, 0.14, 0.09, 0.09), sky(0.86, 0.14, 0.09, 0.09)],
    mist(0.9, 0.11),
    area("glint", 0.25, 0.45, 0.5, 0.35, 6)
  ),
  "book4/districts/chainhead-becalmed": scene(
    [],
    mist(0.6, 0.09),
    mist(0.9, 0.11)
  ),
  "book4/districts/chainhead-listing": scene(
    [water(0.5, 0.58, 0.11, 0.09), sky(0.15, 0.13, 0.13, 0.1), sky(0.82, 0.13, 0.13, 0.1)],
    smoke([0.46, 0.62], [0.55, 0.62]),
    fall("rain", 55),
    area("glint", 0.4, 0.52, 0.2, 0.12, 12),
    lightning(0.2, 0.08)
  ),
  "book4/districts/gannet-reach": scene(
    [cloth(0.425, 0.15, 0.045, 0.04), cloth(0.57, 0.27, 0.035, 0.035), sky(0.08, 0.22, 0.09, 0.12), sky(0.88, 0.24, 0.12, 0.14), sky(0.1, 0.8, 0.12, 0.13), sky(0.84, 0.86, 0.14, 0.1)],
    smoke([0.33, 0.1]),
    mist(0.9, 0.1)
  ),
  "book4/districts/gannet-reach-becalmed": scene(
    [],
    mist(0.55, 0.08),
    mist(0.88, 0.12)
  ),
  "book4/districts/master-anchor": scene(
    [sky(0.7, 0.09, 0.14, 0.09), sky(0.32, 0.07, 0.11, 0.07)],
    glows([0.1, 0.72], [0.065, 0.5], [0.86, 0.75], [0.78, 0.55], [0.22, 0.5]),
    mist(0.68, 0.1),
    fall("rain", 40),
    area("glint", 0.3, 0.75, 0.4, 0.2, 8)
  ),
  "book4/districts/salvage-fleet": scene(
    [cloth(0.36, 0.22, 0.07, 0.13), cloth(0.45, 0.12, 0.05, 0.08), cloth(0.57, 0.08, 0.08, 0.07), cloth(0.12, 0.35, 0.035, 0.07), sky(0.13, 0.66, 0.13, 0.15), sky(0.3, 0.86, 0.15, 0.1)],
    mist(0.88, 0.11)
  ),
  "book4/districts/signal-loft": scene(
    [sky(0.83, 0.82, 0.12, 0.13), sky(0.86, 0.68, 0.11, 0.08), sky(0.9, 0.42, 0.08, 0.1)],
    lamps([0.75, 0.57]),
    area("motes", 0.1, 0.25, 0.5, 0.55, 14)
  ),
  "book4/districts/undercloud": scene(
    [sky(0.2, 0.1, 0.19, 0.09), sky(0.77, 0.1, 0.2, 0.09), sky(0.22, 0.45, 0.18, 0.2), sky(0.78, 0.45, 0.18, 0.2)],
    lamps([0.59, 0.58]),
    area("drip", 0.42, 0.25, 0.18, 0.65, 10),
    area("motes", 0.15, 0.3, 0.7, 0.6, 18)
  ),
  "book4/plates/title-book4": scene(
    [sky(0.36, 0.72, 0.1, 0.09), sky(0.68, 0.72, 0.09, 0.09), sky(0.1, 0.86, 0.13, 0.1), sky(0.91, 0.82, 0.08, 0.12), cloth(0.47, 0.45, 0.035, 0.06)],
    mist(0.88, 0.1),
    area("glint", 0.3, 0.88, 0.4, 0.09, 6)
  ),
  "book4/plates/act1-becalm-arrival": scene(
    [cloth(0.17, 0.11, 0.14, 0.05), cloth(0.6, 0.14, 0.07, 0.07), cloth(0.77, 0.21, 0.05, 0.12), cloth(0.57, 0.3, 0.07, 0.05), sky(0.08, 0.68, 0.09, 0.12), sky(0.93, 0.62, 0.08, 0.1)],
    mist(0.72, 0.1),
    mist(0.9, 0.1)
  ),
  "book4/plates/act1-drag-tide": scene(
    [water(0.79, 0.3, 0.1, 0.15), water(0.69, 0.82, 0.11, 0.14), water(0.93, 0.62, 0.08, 0.2)],
    smoke([0.76, 0.34], [0.66, 0.88]),
    fall("rain", 30),
    area("glint", 0.62, 0.15, 0.3, 0.35, 12),
    area("drip", 0.4, 0.65, 0.2, 0.25, 6)
  ),
  "book4/plates/act1-lit-lantern": scene(
    [sky(0.72, 0.25, 0.22, 0.18), sky(0.87, 0.55, 0.13, 0.13), water(0.55, 0.92, 0.2, 0.08)],
    lamps([0.542, 0.8]),
    mist(0.9, 0.09),
    area("glint", 0.42, 0.8, 0.28, 0.18, 9)
  ),
  "book4/plates/act1-salvage-fleet": scene(
    [cloth(0.14, 0.43, 0.035, 0.09), cloth(0.63, 0.42, 0.07, 0.07), cloth(0.86, 0.44, 0.06, 0.05), sky(0.22, 0.68, 0.11, 0.09), sky(0.07, 0.55, 0.07, 0.14)],
    mist(0.68, 0.1),
    mist(0.86, 0.08)
  ),
  "book4/plates/act2-deck-duel": scene(
    [sky(0.63, 0.1, 0.11, 0.09), sky(0.88, 0.45, 0.11, 0.07), sky(0.04, 0.45, 0.06, 0.08)],
    fall("rain", 70),
    area("glint", 0.43, 0.3, 0.09, 0.14, 8),
    area("embers", 0.42, 0.28, 0.12, 0.2, 8),
    lightning(0.3, 0.06)
  ),
  "book4/plates/act2-extra-place": scene(
    [sky(0.33, 0.37, 0.07, 0.1)],
    lamps([0.53, 0.51]),
    area("motes", 0.2, 0.2, 0.45, 0.65, 22)
  ),
  "book4/plates/act2-lantern-answers": scene(
    [water(0.35, 0.57, 0.05, 0.17), water(0.66, 0.34, 0.11, 0.14), water(0.56, 0.24, 0.05, 0.12), sky(0.16, 0.72, 0.14, 0.13), sky(0.77, 0.7, 0.18, 0.15), sky(0.82, 0.17, 0.15, 0.11)],
    glows([0.531, 0.87]),
    smoke([0.36, 0.72], [0.66, 0.5])
  ),
  "book4/plates/act3-anchorage-writ": scene(
    [],
    lamps([0.795, 0.55]),
    glows([0.457, 0.085], [0.577, 0.25], [0.63, 0.22], [0.723, 0.29], [0.785, 0.18], [0.82, 0.29]),
    area("motes", 0.45, 0.15, 0.45, 0.5, 14),
    area("drip", 0.2, 0.15, 0.17, 0.5, 4)
  ),
  "book4/plates/act3-lamp-house": scene(
    [sky(0.17, 0.2, 0.16, 0.15), sky(0.86, 0.62, 0.13, 0.2)],
    glows([0.385, 0.48], [0.44, 0.44], [0.455, 0.38], [0.51, 0.49], [0.585, 0.49], [0.65, 0.49], [0.71, 0.48]),
    smoke([0.47, 0.17]),
    fall("rain", 30),
    mist(0.88, 0.09)
  ),
  "book4/plates/act3-route-closes": scene(
    [sky(0.8, 0.14, 0.13, 0.08), sky(0.86, 0.43, 0.09, 0.07)],
    smoke([0.36, 0.8], [0.5, 0.82]),
    mist(0.8, 0.08),
    area("glint", 0.72, 0.28, 0.12, 0.1, 4)
  ),
  "book4/plates/act3-the-long-drop": scene(
    [sky(0.12, 0.4, 0.11, 0.25), sky(0.8, 0.45, 0.17, 0.25)],
    lamps([0.53, 0.45]),
    mist(0.88, 0.1),
    area("drip", 0.25, 0.1, 0.4, 0.8, 14),
    fall("rain", 24)
  ),
  "book4/plates/act4-caldra-dive": scene(
    [sky(0.2, 0.1, 0.19, 0.09), sky(0.78, 0.11, 0.18, 0.09), water(0.3, 0.92, 0.12, 0.06)],
    glows([0.24, 0.72], [0.45, 0.76], [0.55, 0.82], [0.75, 0.5], [0.82, 0.62]),
    smoke([0.55, 0.5]),
    mist(0.4, 0.08)
  ),
  "book4/plates/act4-extra-place-below": scene(
    [sky(0.72, 0.29, 0.07, 0.07)],
    lamps([0.276, 0.61]),
    glows([0.66, 0.55], [0.73, 0.58], [0.41, 0.4]),
    area("motes", 0.15, 0.3, 0.4, 0.45, 14)
  ),
  "book4/plates/act4-wardens-sounding": scene(
    [sky(0.6, 0.1, 0.17, 0.09), water(0.25, 0.32, 0.12, 0.04), water(0.72, 0.31, 0.1, 0.04)],
    glows([0.1, 0.57], [0.2, 0.67], [0.275, 0.74], [0.42, 0.83], [0.6, 0.83], [0.75, 0.79], [0.805, 0.67], [0.915, 0.75]),
    mist(0.5, 0.07),
    fall("rain", 20),
    area("motes", 0.2, 0.4, 0.6, 0.4, 16)
  ),
  "book4/plates/ending-break": scene(
    [water(0.2, 0.42, 0.17, 0.07), water(0.09, 0.64, 0.06, 0.07), water(0.43, 0.56, 0.09, 0.07), sky(0.3, 0.16, 0.24, 0.1), leaves(0.95, 0.3, 0.04, 0.08)],
    glows([0.21, 0.66], [0.43, 0.52]),
    area("glint", 0.15, 0.36, 0.3, 0.16, 14),
    mist(0.9, 0.07)
  ),
  "book4/plates/ending-merge": scene(
    [water(0.5, 0.88, 0.09, 0.09), water(0.52, 0.53, 0.05, 0.08), sky(0.38, 0.12, 0.16, 0.1), sky(0.82, 0.1, 0.09, 0.09)],
    glows([0.34, 0.83], [0.63, 0.69], [0.73, 0.64], [0.8, 0.87], [0.82, 0.38], [0.16, 0.62]),
    area("motes", 0.3, 0.2, 0.35, 0.45, 26),
    mist(0.72, 0.06)
  ),
  "book4/plates/ending-renew": scene(
    [sky(0.62, 0.3, 0.07, 0.1), sky(0.89, 0.62, 0.11, 0.1), sky(0.33, 0.77, 0.08, 0.08)],
    lamps([0.095, 0.41], [0.155, 0.41]),
    mist(0.66, 0.11),
    mist(0.8, 0.08),
    area("motes", 0.3, 0.3, 0.6, 0.4, 14)
  ),
  "book4/plates/ending-seat": scene(
    [sky(0.22, 0.17, 0.2, 0.13), sky(0.73, 0.19, 0.18, 0.13)],
    lamps([0.792, 0.67]),
    smoke([0.81, 0.5]),
    mist(0.68, 0.13)
  ),
  "book4/plates/epilogue-pell-ground": scene(
    [sky(0.57, 0.13, 0.06, 0.1)],
    lamps([0.442, 0.63]),
    mist(0.64, 0.13),
    fall("rain", 30),
    area("glint", 0.45, 0.7, 0.35, 0.25, 7)
  ),
  "book4/plates/epilogue-pell-sky": scene(
    [sky(0.75, 0.2, 0.2, 0.15), sky(0.84, 0.65, 0.15, 0.15), sky(0.55, 0.85, 0.13, 0.12)],
    lamps([0.152, 0.68]),
    mist(0.86, 0.1),
    area("motes", 0.35, 0.15, 0.55, 0.6, 16)
  ),

  // Book 5: The Ledger
  "book5/districts/chalk-galleries": scene(
    [],
    glows([0.33, 0.73], [0.665, 0.73], [0.4, 0.56], [0.6, 0.56], [0.45, 0.58]),
    mist(0.7, 0.07),
    area("motes", 0.25, 0.2, 0.5, 0.55, 20)
  ),
  "book5/districts/margin-camp": scene(
    [],
    distantFires([0.622, 0.73]),
    glows([0.23, 0.55], [0.52, 0.66], [0.68, 0.66]),
    smoke([0.63, 0.66]),
    area("embers", 0.57, 0.45, 0.12, 0.25, 8),
    area("motes", 0.2, 0.2, 0.6, 0.5, 14)
  ),
  "book5/districts/seat-of-the-ledger": scene(
    [],
    glows([0.22, 0.56], [0.36, 0.55], [0.64, 0.55], [0.79, 0.56], [0.27, 0.68], [0.41, 0.68], [0.59, 0.68], [0.73, 0.68], [0.25, 0.77], [0.76, 0.78]),
    mist(0.72, 0.08),
    area("motes", 0.38, 0.05, 0.24, 0.6, 30)
  ),
  "book5/districts/surety-vaults": scene(
    [],
    lamps([0.3, 0.33], [0.7, 0.44]),
    glows([0.5, 0.42], [0.35, 0.81], [0.4, 0.83], [0.44, 0.84], [0.73, 0.94], [0.79, 0.91]),
    mist(0.76, 0.13),
    area("motes", 0.1, 0.25, 0.8, 0.55, 20)
  ),
  "book5/districts/unwritten-margin": scene(
    [sky(0.91, 0.3, 0.09, 0.22), sky(0.82, 0.88, 0.16, 0.1)],
    fires([0.577, 0.52]),
    lamps([0.177, 0.27], [0.38, 0.29]),
    fall("pages", 9),
    area("motes", 0.7, 0.05, 0.3, 0.9, 30),
    area("embers", 0.53, 0.3, 0.12, 0.2, 9)
  ),
  "book5/plates/title-book5": scene(
    [water(0.14, 0.73, 0.11, 0.08), water(0.87, 0.73, 0.11, 0.08)],
    lamps([0.374, 0.41], [0.632, 0.41]),
    glows([0.1, 0.49], [0.19, 0.49], [0.43, 0.49], [0.57, 0.49], [0.89, 0.49]),
    smoke([0.09, 0.25], [0.23, 0.22], [0.73, 0.22]),
    mist(0.68, 0.13),
    mist(0.87, 0.08)
  ),
  "book5/plates/act1-chalk-pier": scene(
    [water(0.08, 0.78, 0.09, 0.13), water(0.91, 0.63, 0.07, 0.07)],
    lamps([0.377, 0.56]),
    mist(0.46, 0.11),
    mist(0.7, 0.07),
    area("glint", 0.04, 0.68, 0.18, 0.18, 4)
  ),
  "book5/plates/act1-crossing": scene(
    [],
    lamps([0.625, 0.72]),
    mist(0.82, 0.13),
    mist(0.62, 0.07),
    area("motes", 0.3, 0.2, 0.45, 0.6, 14)
  ),
  "book5/plates/act1-weigh-engine": scene(
    [sky(0.15, 0.12, 0.13, 0.1), sky(0.88, 0.2, 0.11, 0.13), water(0.2, 0.89, 0.18, 0.07), water(0.68, 0.93, 0.16, 0.05)],
    glows([0.33, 0.77], [0.61, 0.74], [0.92, 0.66], [0.86, 0.66]),
    smoke([0.66, 0.1], [0.54, 0.16], [0.47, 0.42]),
    mist(0.8, 0.1),
    fall("rain", 60),
    lightning(0.2, 0.07)
  ),
  "book5/plates/act2-breach": scene(
    [water(0.72, 0.68, 0.018, 0.16)],
    lamps([0.384, 0.55]),
    glows([0.09, 0.66], [0.155, 0.69], [0.215, 0.73], [0.25, 0.66], [0.13, 0.53]),
    smoke([0.72, 0.9]),
    mist(0.86, 0.09),
    area("motes", 0.55, 0.2, 0.35, 0.6, 16)
  ),
  "book5/plates/act2-greaves-tally": scene(
    [],
    lamps([0.545, 0.65]),
    area("motes", 0.3, 0.3, 0.45, 0.45, 20),
    area("drip", 0.1, 0.08, 0.8, 0.5, 5)
  ),
  "book5/plates/act3-blank-gallery": scene(
    [],
    glows([0.125, 0.89], [0.16, 0.85], [0.66, 0.84], [0.68, 0.88], [0.7, 0.92], [0.745, 0.91], [0.35, 0.9]),
    area("motes", 0.3, 0.1, 0.55, 0.65, 24),
    mist(0.68, 0.06)
  ),
  "book5/plates/act3-margin-camp": scene(
    [],
    distantFires([0.508, 0.78]),
    lamps([0.495, 0.69]),
    glows([0.095, 0.19], [0.26, 0.55], [0.34, 0.25], [0.66, 0.25], [0.74, 0.55], [0.81, 0.33]),
    smoke([0.51, 0.66]),
    area("embers", 0.44, 0.5, 0.14, 0.25, 9)
  ),
  "book5/plates/act3-tallyman-trial": scene(
    [],
    lamps([0.587, 0.91]),
    smoke([0.425, 0.36], [0.59, 0.36], [0.5, 0.62]),
    fall("pages", 6),
    mist(0.72, 0.08),
    area("motes", 0.2, 0.15, 0.6, 0.6, 22)
  ),
  "book5/plates/act4-final-audit": scene(
    [],
    glows([0.412, 0.91], [0.405, 0.75]),
    mist(0.8, 0.06),
    area("motes", 0.5, 0.02, 0.27, 0.65, 30)
  ),
  "book5/plates/act4-first-page": scene(
    [],
    glows([0.607, 0.51]),
    area("motes", 0.3, 0.15, 0.45, 0.55, 22)
  ),
  "book5/plates/closing-card": scene(
    [water(0.62, 0.55, 0.3, 0.1), water(0.2, 0.64, 0.09, 0.05), sky(0.3, 0.09, 0.22, 0.07), sky(0.8, 0.11, 0.16, 0.08)],
    glows([0.11, 0.42], [0.21, 0.42], [0.32, 0.41], [0.43, 0.41], [0.48, 0.41], [0.61, 0.43], [0.32, 0.62]),
    fall("leaves", 4),
    area("glint", 0.45, 0.45, 0.4, 0.18, 10)
  ),
  "book5/plates/ending-break": scene(
    [water(0.85, 0.55, 0.04, 0.05)],
    smoke([0.14, 0.62], [0.55, 0.6]),
    fall("pages", 16),
    area("motes", 0.2, 0.05, 0.45, 0.6, 30),
    area("glint", 0.8, 0.5, 0.12, 0.12, 6)
  ),
  "book5/plates/ending-merge": scene(
    [water(0.62, 0.48, 0.14, 0.09), sky(0.72, 0.17, 0.18, 0.12)],
    glows([0.135, 0.33], [0.18, 0.8], [0.3, 0.72], [0.4, 0.74], [0.48, 0.79], [0.53, 0.83], [0.24, 0.83]),
    smoke([0.25, 0.52], [0.34, 0.5], [0.74, 0.5], [0.61, 0.75]),
    mist(0.56, 0.06),
    area("motes", 0.18, 0.08, 0.5, 0.22, 24)
  ),
  "book5/plates/ending-renew": scene(
    [],
    glows([0.45, 0.42], [0.52, 0.39], [0.54, 0.44], [0.19, 0.5], [0.81, 0.5]),
    smoke([0.2, 0.7], [0.8, 0.7]),
    area("motes", 0.2, 0.2, 0.6, 0.55, 24)
  ),
  "book5/plates/ending-seat": scene(
    [sky(0.74, 0.34, 0.06, 0.16)],
    lamps([0.402, 0.54]),
    glows([0.81, 0.87]),
    mist(0.45, 0.07),
    area("motes", 0.3, 0.2, 0.5, 0.55, 18)
  )
};
