import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { loadAshmereScripts } from "./test-harness.mjs";

const { setup } = loadAshmereScripts([
  "src/00-config/01-domain.js",
  "src/00-config/02-region-map.js"
]);
const domain = setup.domain;
const regionMap = setup.regionMap;

describe("Region Map inspector & SVG module", () => {
  it("derives SVG road coordinates from DISTRICTS and gates the Drowned Vaults", () => {
    const s = domain.createInitialState();
    const act1Svg = regionMap.buildRegionMapSvg(s, "lantern-square", domain);
    assert.ok(act1Svg.includes('x1="170" y1="120" x2="74" y2="58"'));
    assert.ok(!act1Svg.includes('data-map-select="drowned-vaults"'));
    assert.ok(!act1Svg.includes("is-vault"));

    s.vaultsUnlocked = true;
    const unlockedSvg = regionMap.buildRegionMapSvg(s, "drowned-vaults", domain);
    assert.ok(unlockedSvg.includes('data-map-select="drowned-vaults"'));
    assert.ok(unlockedSvg.includes('x1="170" y1="120" x2="170" y2="246" class="map-road is-vault"'));
  });

  it("unifies Sealed Sluice label on initial HTML and inspector model", () => {
    const s = domain.createInitialState();
    s.act = 3;
    s.vaultsUnlocked = false;
    const barred = regionMap.getMapInspectorModel(s, "drowned-vaults", domain);
    assert.equal(barred.metaText, "Sealed Sluice · Barred");
    assert.equal(barred.canTravel, false);
    assert.equal(barred.lockText, "Way barred.");
    assert.ok(regionMap.renderFooterHtml(barred).includes("Sealed Sluice · Barred"));

    s.vaultsUnlocked = true;
    const open = regionMap.getMapInspectorModel(s, "drowned-vaults", domain);
    assert.equal(open.metaText, "Sealed Sluice · Open");
    assert.equal(open.canTravel, true);
    assert.ok(regionMap.renderFooterHtml(open).includes('data-map-travel="Act4_PlinthCamp"'));
  });

  it("handles travel locks and dark-ward warnings", () => {
    const s = domain.createInitialState();
    s.wards["silt-docks"] = "dark";
    const dark = regionMap.getMapInspectorModel(s, "silt-docks", domain);
    assert.equal(dark.metaText, "Ward Lantern: Dark");
    assert.match(dark.noteText, /Stillness Exposure/);
    assert.equal(dark.canTravel, true);

    s.inScene = true;
    const lockedInScene = regionMap.getMapInspectorModel(s, "watchtower", domain);
    assert.equal(lockedInScene.canTravel, false);
    assert.equal(lockedInScene.lockText, "Finish what's before you first.");

    s.inScene = false;
    s.act = 4;
    const act4 = regionMap.getMapInspectorModel(s, "watchtower", domain);
    assert.equal(act4.canTravel, false);
    assert.equal(act4.lockText, "The way back is sealed.");
  });
});

describe("Book 2 Act II map", () => {
  it("opens the three barred spokes from Act II and keeps Pip's Hideout hidden until The Back Paths", () => {
    const v = domain.applyBook2Start(domain.createInitialState());
    v.inScene = false;
    assert.equal(regionMap.getMapInspectorModel(v, "gaunts-keep", domain).canTravel, false);
    assert.ok(!regionMap.getVisibleDistrictIds(v, domain).includes("pips-hideout"));

    v.act = 2;
    for (const id of ["gaunts-keep", "tourney-ground", "granary-mill"]) {
      assert.equal(regionMap.getMapInspectorModel(v, id, domain).canTravel, true, id);
    }
    assert.ok(!regionMap.getVisibleDistrictIds(v, domain).includes("pips-hideout"));

    v.flags.backPathsComplete = true;
    assert.ok(regionMap.getVisibleDistrictIds(v, domain).includes("pips-hideout"));
    const hideout = regionMap.getMapInspectorModel(v, "pips-hideout", domain);
    assert.equal(hideout.canTravel, true);
    assert.equal(hideout.metaText, "Outside the greying");
  });
});
