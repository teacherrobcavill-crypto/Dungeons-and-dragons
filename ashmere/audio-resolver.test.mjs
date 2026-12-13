import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { loadAshmereScripts } from "./test-harness.mjs";

const { setup } = loadAshmereScripts([
  "src/00-config/01-domain.js",
  "src/00-config/03-audio-tracks.js",
  "src/00-config/04-audio-resolver.js",
  "src/00-config/05-audio-adapter.js"
]);
const domain = setup.domain;
const resolver = setup.audioResolver;
const tracks = setup.AUDIO_TRACKS;

describe("Soundscape resolver & audio HUD view-model", () => {
  it("resolves every spotted track ID to a valid manifest entry", () => {
    for (const [passage, entry] of Object.entries(resolver.SPOTTING)) {
      if (entry.bed) assert.ok(tracks[entry.bed], `${passage} bed ${entry.bed} missing from AUDIO_TRACKS`);
      if (entry.cue) assert.ok(tracks[entry.cue], `${passage} cue ${entry.cue} missing from AUDIO_TRACKS`);
      if (entry.stinger) assert.ok(tracks[entry.stinger], `${passage} stinger ${entry.stinger} missing from AUDIO_TRACKS`);
    }
  });

  it("handles all 6 Act I narrative pivots via domain checks", () => {
    const s = domain.createInitialState();

    // Pivot #1: Act1_Audit_Press pass (Fixer or Guile >= 3) hard-cuts cue
    const failPress = resolver.resolvePassageAudio("Act1_Audit_Press", s, domain);
    assert.equal(failPress.cue, "cue-maren-audit");
    assert.ok(!failPress.hardCutCue);

    s.calling = "fixer";
    const passPress = resolver.resolvePassageAudio("Act1_Audit_Press", s, domain);
    assert.equal(passPress.cue, null);
    assert.equal(passPress.hardCutCue, true);

    // Pivot #2: Watchtower Lining hard-cuts cue + dread stinger
    const lining = resolver.resolvePassageAudio("Act1_Watch_Lining", s, domain);
    assert.equal(lining.cue, null);
    assert.equal(lining.hardCutCue, true);
    assert.equal(lining.stinger, "stinger-dread-reveal");

    // Pivot #3 & #4: Subbass & Strip ducks
    const figures = resolver.resolvePassageAudio("Act1_Refinery_Figures", s, domain);
    assert.equal(figures.cueGain, 0.27);
    assert.equal(figures.cueFilter, 420);

    const nessaTruth = resolver.resolvePassageAudio("Act1_Nessa_Truth", s, domain);
    assert.equal(nessaTruth.cueGain, 0.18);
    assert.equal(nessaTruth.cueFilter, 650);

    // Pivot #5 & #6: P1 Maren & P2 Surge
    const p1Maren = resolver.resolvePassageAudio("Act1_P1_Maren", s, domain);
    assert.equal(p1Maren.hardCutCue, true);
    assert.equal(p1Maren.stinger, "stinger-pillar-weight");

    const p2Surge = resolver.resolvePassageAudio("Act1_P2_Surge", s, domain);
    assert.equal(p2Surge.surgeDuck, true);
    assert.equal(p2Surge.fogTrack, "bed-ward-fog-surge");
    assert.equal(p2Surge.stinger, "stinger-breakwater-gutter");
  });

  it("triggers pre-climax alarm on Lantern Square and Stillness Exposure on failed Resolve", () => {
    const s = domain.createInitialState();
    s.leadsDone = { act1_lead_audit: true, act1_lead_watchtower: true, act1_lead_refinery: true };
    const hub = resolver.resolvePassageAudio("Hub_LanternSquare", s, domain);
    assert.equal(hub.fogTrack, "bed-ward-fog-surge");
    assert.equal(hub.stinger, "stinger-breakwater-gutter");

    // Failed Resolve (< 3) triggers stillness stinger; passing Resolve (>= 3) does not
    const failListen = resolver.resolvePassageAudio("Act1_Archive_Listen", s, domain);
    assert.equal(failListen.stinger, "stinger-stillness-exposure");

    s.stats.resolve = 3;
    const passListen = resolver.resolvePassageAudio("Act1_Archive_Listen", s, domain);
    assert.equal(passListen.stinger, undefined);
  });

  it("applies Lit / Rationed / Dark Ward Lantern Status filters", () => {
    const s = domain.createInitialState();
    s.wards["high-terrace"] = "rationed";
    const rationed = resolver.resolvePassageAudio("Hub_HighTerrace", s, domain);
    assert.equal(rationed.bedGain, 0.44);
    assert.equal(rationed.bedFilter, 1400);
    assert.equal(rationed.fogTrack, "bed-ward-fog-surge");

    // Silt Docks is rationed by default and keeps its unfiltered dock bed
    const docks = resolver.resolvePassageAudio("Hub_SiltDocks", s, domain);
    assert.equal(docks.bed, "bed-silt-docks");
    assert.equal(docks.bedFilter, 20000);

    // Dark ward swaps bed to fog surge
    s.wards["silt-docks"] = "dark";
    const darkDocks = resolver.resolvePassageAudio("Hub_SiltDocks", s, domain);
    assert.equal(darkDocks.bed, "bed-ward-fog-surge");
    assert.equal(darkDocks.fogTrack, null);
  });

  it("shifts Hub_Wyrmsfoot bed in Book 2 Act II+ (distant tourney ground, or Wyrm's Breath when Ashen)", () => {
    const s = domain.createInitialState();
    s.book = "book2";
    s.act = 1;
    const act1 = resolver.resolvePassageAudio("Hub_Wyrmsfoot", s, domain);
    assert.equal(act1.bed, "bed-wyrmsfoot");
    assert.equal(act1.bedGain, 0.55);

    s.act = 2;
    s.fieldStatus.wyrmsfoot = "greying";
    const act2 = resolver.resolvePassageAudio("Hub_Wyrmsfoot", s, domain);
    assert.equal(act2.bed, "bed-tourney-ground");
    assert.equal(act2.bedGain, 0.35);

    s.fieldStatus.wyrmsfoot = "ashen";
    const ashen = resolver.resolvePassageAudio("Hub_Wyrmsfoot", s, domain);
    assert.equal(ashen.bed, "bed-wyrms-breath");
    assert.equal(ashen.bedGain, 0.55);
  });

  it("produces consistent Audio HUD view-model for HudTop and syncUI", () => {
    const locked = resolver.getAudioHudModel({ isAudible: () => false, muted: false, volume: 0.75 });
    assert.equal(locked.btnClass, "audio-toggle is-muted");
    assert.equal(locked.volumeLabel, "Tap to enable");
    assert.equal(locked.volumePct, 75);

    const muted = resolver.getAudioHudModel({ isAudible: () => false, muted: true, volume: 0.5 });
    assert.equal(muted.volumeLabel, "Muted");

    const playing = resolver.getAudioHudModel({ isAudible: () => true, muted: false, volume: 0.8 });
    assert.equal(playing.btnClass, "audio-toggle is-playing");
    assert.equal(playing.ariaPressed, "true");
    assert.equal(playing.icon, "🔊");
    assert.equal(playing.label, "On");
    assert.equal(playing.volumeLabel, "80%");
  });

  it("cancels stale async buffer loads via channel sequence guard and honors surgeDuck timer", async () => {
    const started = [];
    const timers = [];
    const deferred = {};
    const makeParam = (init) => ({
      value: init,
      cancelScheduledValues() {},
      setValueAtTime(v) { this.value = v; },
      linearRampToValueAtTime(v) { this.value = v; },
      exponentialRampToValueAtTime(v) { this.value = v; }
    });
    const fakeCtx = {
      state: "running",
      currentTime: 0,
      destination: {},
      resume() { return Promise.resolve(); },
      createBuffer() { return {}; },
      createGain() { return { gain: makeParam(1), connect() {} }; },
      createBiquadFilter() { return { type: "lowpass", frequency: makeParam(20000), connect() {} }; },
      createBufferSource() {
        const src = {
          buffer: null,
          loop: false,
          connect() {},
          start() { started.push(src.buffer); },
          stop() {}
        };
        return src;
      }
    };

    const storageMap = new Map();
    const ctrl = setup.createSoundscapeController({
      storage: {
        getItem: (k) => storageMap.get(k) ?? null,
        setItem: (k, v) => storageMap.set(k, v)
      },
      createAudioContext: () => fakeCtx,
      fetchBuffer: (url) => new Promise((resolve) => { deferred[url] = resolve; }),
      scheduleTimeout: (fn, ms) => { timers.push({ fn, ms }); return timers.length; },
      getTracks: () => setup.AUDIO_TRACKS,
      getResolver: () => resolver,
      getDomain: () => domain,
      onSyncUI: () => {}
    });

    ctrl.unlock();
    assert.equal(ctrl.unlocked, true);

    // Trigger track A then immediately switch to track B before A finishes loading
    ctrl.setChannelTrack("bed", "bed-lantern-square", 0.55, 20000, 1.0);
    ctrl.setChannelTrack("bed", "bed-silt-docks", 0.55, 20000, 1.0);

    // Resolve B first, then stale A -> stale A must NOT overwrite B
    deferred[setup.AUDIO_TRACKS["bed-silt-docks"].url]({ id: "docks-buf" });
    await Promise.resolve();
    await Promise.resolve();
    deferred[setup.AUDIO_TRACKS["bed-lantern-square"].url]({ id: "square-buf" });
    await Promise.resolve();
    await Promise.resolve();

    assert.equal(ctrl.channels.bed.id, "bed-silt-docks");
    assert.equal(started.some((b) => b && b.id === "docks-buf"), true);
    assert.equal(started.some((b) => b && b.id === "square-buf"), false);

    // surgeDuck schedules 3200ms cue restore and only fires if lastSpec is unchanged
    const surgeSpec = {
      bed: "bed-silt-docks",
      bedGain: 0.55,
      bedFilter: 20000,
      fogTrack: null,
      fogGain: 0.22,
      cue: "setpiece-p2-surge",
      cueGain: 0.85,
      cueFilter: 20000,
      surgeDuck: true
    };
    ctrl.applySpec(surgeSpec, true);
    assert.equal(timers.length, 1);
    assert.equal(timers[0].ms, 3200);

    // toggleMute restores non-zero default volume if muted at 0
    ctrl.setVolume(0);
    ctrl.setMuted(true);
    ctrl.toggleMute();
    assert.equal(ctrl.muted, false);
    assert.equal(ctrl.volume, 0.75);
  });
});
