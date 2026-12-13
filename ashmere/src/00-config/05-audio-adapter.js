/* Ashmere — Soundscape Controller & Web Audio / iOS Safari Playback Adapter
 *
 * Deep Soundscape state machine (channel crossfade races, surgeDuck timing,
 * iOS Safari unlock, mute/volume persistence) separated from browser Web Audio,
 * localStorage, timers, and jQuery DOM wiring via an injectable playback seam.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "ashmere.audio.v1";

  function createSoundscapeController(deps) {
    var d = deps || {};
    var storage = d.storage !== undefined
      ? d.storage
      : (typeof window !== "undefined" ? window.localStorage : null);
    var createAudioContext = d.createAudioContext || function () {
      if (typeof navigator !== "undefined" && navigator.audioSession) {
        try {
          navigator.audioSession.type = "playback";
        } catch (e) { /* ignore unsupported */ }
      }
      var Ctx = typeof window !== "undefined" ? (window.AudioContext || window.webkitAudioContext) : null;
      return Ctx ? new Ctx() : null;
    };
    var fetchBuffer = d.fetchBuffer || function (url, ctx) {
      return fetch(url)
        .then(function (resp) {
          if (!resp.ok) throw new Error("HTTP " + resp.status);
          return resp.arrayBuffer();
        })
        .then(function (arr) {
          return ctx.decodeAudioData(arr);
        });
    };
    var scheduleTimeout = d.scheduleTimeout || function (fn, ms) {
      return typeof window !== "undefined" ? window.setTimeout(fn, ms) : setTimeout(fn, ms);
    };
    var getTracks = d.getTracks || function () {
      return (typeof setup !== "undefined" && setup.AUDIO_TRACKS) || {};
    };
    var getResolver = d.getResolver || function () {
      return typeof setup !== "undefined" ? setup.audioResolver : null;
    };
    var getDomain = d.getDomain || function () {
      return typeof setup !== "undefined" ? setup.domain : null;
    };
    var getStateVars = d.getStateVars || function () {
      return typeof State !== "undefined" ? State.variables : {};
    };
    var onSyncUI = d.onSyncUI || function (ui) {
      if (typeof jQuery !== "function") return;
      var $btn = jQuery("[data-toggle-audio]");
      if ($btn.length) {
        $btn.attr("aria-pressed", ui.ariaPressed)
          .attr("aria-label", ui.ariaLabel)
          .toggleClass("is-playing", ui.audible)
          .toggleClass("is-muted", !ui.audible);
        $btn.find(".audio-icon").text(ui.icon);
        $btn.find(".audio-label").text(ui.label);
      }
      var $slider = jQuery("[data-audio-volume]");
      if ($slider.length) {
        $slider.val(ui.volumePct);
      }
      var $val = jQuery("[data-audio-volume-label]");
      if ($val.length) {
        $val.text(ui.volumeLabel);
      }
    };

    function loadPrefs() {
      try {
        var raw = storage && storage.getItem(STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          return {
            muted: Boolean(parsed.muted),
            volume: typeof parsed.volume === "number" ? Math.max(0, Math.min(1, parsed.volume)) : 0.75
          };
        }
      } catch (e) { /* ignore storage errors */ }
      return { muted: false, volume: 0.75 };
    }

    function savePrefs(muted, volume) {
      try {
        if (storage && storage.setItem) {
          storage.setItem(STORAGE_KEY, JSON.stringify({ muted: muted, volume: volume }));
        }
      } catch (e) { /* ignore storage errors */ }
    }

    var prefs = loadPrefs();

    var engine = {
      ctx: null,
      masterGain: null,
      muted: prefs.muted,
      volume: prefs.volume,
      buffers: {},
      pendingLoads: {},
      channels: {
        bed: { id: null, src: null, gain: null, filter: null, seq: 0 },
        fog: { id: null, src: null, gain: null, filter: null, seq: 0 },
        cue: { id: null, src: null, gain: null, filter: null, seq: 0 },
        stinger: { id: null, src: null, gain: null, filter: null, seq: 0 }
      },
      lastSpec: null,
      unlocked: false,

      ensureContext: function () {
        if (this.ctx) return this.ctx;
        this.ctx = createAudioContext();
        if (!this.ctx) return null;
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.muted ? 0 : this.volume;
        this.masterGain.connect(this.ctx.destination);
        return this.ctx;
      },

      unlock: function () {
        var ctx = this.ensureContext();
        if (!ctx) return;
        var self = this;

        // Play a 1-sample silent buffer synchronously inside the user gesture (iOS Safari unlock)
        try {
          var silent = ctx.createBuffer(1, 1, 22050);
          var src = ctx.createBufferSource();
          src.buffer = silent;
          src.connect(ctx.destination);
          src.start(0);
        } catch (e) { /* ignore */ }

        var finishUnlock = function () {
          self.unlocked = (ctx.state === "running");
          if (self.unlocked && !self.muted && self.lastSpec) {
            self.applySpec(self.lastSpec, false);
          }
          self.syncUI();
        };

        if (ctx.state === "suspended") {
          ctx.resume().then(finishUnlock).catch(function () {
            self.syncUI();
          });
        } else {
          finishUnlock();
        }
      },

      isAudible: function () {
        return this.unlocked && !this.muted && this.volume > 0;
      },

      loadBuffer: function (trackId) {
        var tracks = getTracks();
        var meta = tracks[trackId];
        if (!meta) return Promise.resolve(null);
        if (this.buffers[trackId]) return Promise.resolve(this.buffers[trackId]);
        if (this.pendingLoads[trackId]) return this.pendingLoads[trackId];

        var ctx = this.ensureContext();
        if (!ctx) return Promise.resolve(null);

        var self = this;
        var p = fetchBuffer(meta.url, ctx)
          .then(function (buf) {
            self.buffers[trackId] = buf;
            delete self.pendingLoads[trackId];
            return buf;
          })
          .catch(function () {
            delete self.pendingLoads[trackId];
            return null;
          });

        this.pendingLoads[trackId] = p;
        return p;
      },

      fadeOutChannel: function (chName, fadeSec) {
        var ch = this.channels[chName];
        var ctx = this.ctx;
        ch.seq += 1;
        if (!ch.src || !ch.gain || !ctx) {
          ch.id = null;
          ch.src = null;
          ch.gain = null;
          ch.filter = null;
          return;
        }
        var oldSrc = ch.src;
        var oldGain = ch.gain;
        var now = ctx.currentTime;
        var dur = Math.max(0.05, fadeSec || 1.2);
        try {
          oldGain.gain.cancelScheduledValues(now);
          oldGain.gain.setValueAtTime(oldGain.gain.value, now);
          oldGain.gain.linearRampToValueAtTime(0.0001, now + dur);
          oldSrc.stop(now + dur + 0.05);
        } catch (e) { /* already stopped */ }
        ch.id = null;
        ch.src = null;
        ch.gain = null;
        ch.filter = null;
      },

      setChannelTrack: function (chName, trackId, targetGain, filterFreq, fadeSec) {
        var ch = this.channels[chName];
        var ctx = this.ensureContext();
        if (!ctx) return;

        if (!trackId) {
          this.fadeOutChannel(chName, fadeSec);
          return;
        }

        var now = ctx.currentTime;
        var dur = Math.max(0.1, fadeSec || 1.8);

        // Already playing this exact track -> smoothly adjust gain & filter without restarting
        if (ch.id === trackId && ch.src && ch.gain && ch.filter) {
          ch.gain.gain.cancelScheduledValues(now);
          ch.gain.gain.setValueAtTime(ch.gain.gain.value, now);
          ch.gain.gain.linearRampToValueAtTime(Math.max(0.0001, targetGain), now + dur);

          ch.filter.frequency.cancelScheduledValues(now);
          ch.filter.frequency.setValueAtTime(ch.filter.frequency.value, now);
          ch.filter.frequency.exponentialRampToValueAtTime(Math.max(80, filterFreq || 20000), now + dur);
          return;
        }

        var tracks = getTracks();
        var seq = ++ch.seq;
        var prevSrc = ch.src;
        var prevGain = ch.gain;
        var self = this;

        this.loadBuffer(trackId).then(function (buf) {
          if (!buf || ch.seq !== seq || !self.ctx) return;
          var t = self.ctx.currentTime;

          if (prevSrc && prevGain) {
            try {
              prevGain.gain.cancelScheduledValues(t);
              prevGain.gain.setValueAtTime(prevGain.gain.value, t);
              prevGain.gain.linearRampToValueAtTime(0.0001, t + dur);
              prevSrc.stop(t + dur + 0.05);
            } catch (e) { /* ignore */ }
          }

          var src = self.ctx.createBufferSource();
          src.buffer = buf;
          src.loop = Boolean(tracks[trackId] && tracks[trackId].loop);

          var filter = self.ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(Math.max(80, filterFreq || 20000), t);

          var gain = self.ctx.createGain();
          gain.gain.setValueAtTime(0.0001, t);
          gain.gain.linearRampToValueAtTime(Math.max(0.0001, targetGain), t + dur);

          src.connect(filter);
          filter.connect(gain);
          gain.connect(self.masterGain);
          src.start(t);

          ch.id = trackId;
          ch.src = src;
          ch.gain = gain;
          ch.filter = filter;

          if (!src.loop) {
            src.onended = function () {
              if (ch.src === src) {
                ch.id = null;
                ch.src = null;
                ch.gain = null;
                ch.filter = null;
              }
            };
          }
        });
      },

      playStinger: function (trackId) {
        if (!trackId || this.muted) return;
        var ch = this.channels.stinger;
        var ctx = this.ensureContext();
        if (!ctx || ctx.state !== "running") return;

        this.fadeOutChannel("stinger", 0.15);
        var seq = ++ch.seq;
        var self = this;

        this.loadBuffer(trackId).then(function (buf) {
          if (!buf || ch.seq !== seq || !self.ctx) return;
          var t = self.ctx.currentTime;
          var src = self.ctx.createBufferSource();
          src.buffer = buf;
          src.loop = false;

          var gain = self.ctx.createGain();
          gain.gain.setValueAtTime(0.9, t);

          src.connect(gain);
          gain.connect(self.masterGain);
          src.start(t);

          ch.id = trackId;
          ch.src = src;
          ch.gain = gain;
          ch.filter = null;

          src.onended = function () {
            if (ch.src === src) {
              ch.id = null;
              ch.src = null;
              ch.gain = null;
            }
          };
        });
      },

      applySpec: function (spec, allowStinger) {
        this.lastSpec = spec;
        var ctx = this.ensureContext();
        if (!ctx || ctx.state !== "running") return;

        var cueFade = spec.hardCutCue ? 0.25 : 1.8;
        this.setChannelTrack("bed", spec.bed, spec.bedGain, spec.bedFilter, 1.8);
        this.setChannelTrack("fog", spec.fogTrack, spec.fogGain, 20000, 1.8);

        if (spec.surgeDuck && allowStinger) {
          this.setChannelTrack("cue", spec.cue, 0.22, 900, 0.3);
          var self = this;
          scheduleTimeout(function () {
            if (self.lastSpec === spec) {
              self.setChannelTrack("cue", spec.cue, 0.85, 20000, 2.2);
            }
          }, 3200);
        } else {
          this.setChannelTrack("cue", spec.cue, spec.cueGain, spec.cueFilter, cueFade);
        }

        if (allowStinger && spec.stinger) {
          this.playStinger(spec.stinger);
        }
      },

      onPassageDisplay: function (passageName) {
        var resolver = getResolver();
        if (!resolver) return;
        var spec = resolver.resolvePassageAudio(passageName, getStateVars(), getDomain());
        this.applySpec(spec, true);
      },

      setMuted: function (muted) {
        this.muted = Boolean(muted);
        savePrefs(this.muted, this.volume);
        if (!this.muted) {
          this.unlock();
        }
        if (this.masterGain && this.ctx) {
          var now = this.ctx.currentTime;
          this.masterGain.gain.cancelScheduledValues(now);
          this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
          this.masterGain.gain.linearRampToValueAtTime(this.muted ? 0 : this.volume, now + 0.12);
        }
        if (!this.muted && this.ctx && this.ctx.state === "running" && this.lastSpec) {
          this.applySpec(this.lastSpec, false);
        }
        this.syncUI();
      },

      toggleMute: function () {
        if (!this.unlocked) {
          if (this.volume === 0) this.volume = 0.75;
          this.setMuted(false);
          return;
        }
        if (this.muted && this.volume === 0) {
          this.volume = 0.75;
        }
        this.setMuted(!this.muted);
      },

      setVolume: function (vol) {
        this.volume = Math.max(0, Math.min(1, Number(vol)));
        if (this.volume > 0 && this.muted) {
          this.muted = false;
        }
        savePrefs(this.muted, this.volume);
        this.unlock();
        if (this.masterGain && this.ctx) {
          var now = this.ctx.currentTime;
          this.masterGain.gain.cancelScheduledValues(now);
          this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
          this.masterGain.gain.linearRampToValueAtTime(this.muted ? 0 : this.volume, now + 0.08);
        }
        this.syncUI();
      },

      syncUI: function () {
        var resolver = getResolver();
        if (!resolver) return;
        onSyncUI(resolver.getAudioHudModel(this));
      }
    };

    return engine;
  }

  var engine = createSoundscapeController();

  if (typeof setup !== "undefined") {
    setup.audio = engine;
    setup.createSoundscapeController = createSoundscapeController;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      createSoundscapeController: createSoundscapeController,
      audio: engine
    };
  }

  // Browser-only gesture unlock, visibility lifecycle, and SugarCube bindings
  if (typeof document !== "undefined" && typeof window !== "undefined") {
    ["touchend", "click", "keydown"].forEach(function (evName) {
      document.addEventListener(evName, function (ev) {
        if (ev && ev.target && ev.target.closest && ev.target.closest("[data-toggle-audio]")) {
          return;
        }
        if (!engine.unlocked && !engine.muted) {
          engine.unlock();
        }
      }, { passive: true });
    });

    document.addEventListener("visibilitychange", function () {
      if (!engine.ctx) return;
      if (document.hidden) {
        if (engine.ctx.state === "running") engine.ctx.suspend().catch(function () {});
      } else if (!engine.muted && engine.unlocked) {
        engine.ctx.resume().catch(function () {});
      }
    });

    if (typeof jQuery === "function") {
      jQuery(document).on(":passagedisplay", function (ev) {
        var name = (ev && ev.passage && ev.passage.title) || (typeof passage === "function" ? passage() : "");
        engine.onPassageDisplay(name);
        engine.syncUI();
      });

      jQuery(document).on("click", "[data-toggle-audio]", function (ev) {
        ev.preventDefault();
        engine.toggleMute();
      });

      jQuery(document).on("input change", "[data-audio-volume]", function () {
        var pct = parseInt(jQuery(this).val(), 10);
        if (!isNaN(pct)) {
          engine.setVolume(pct / 100);
        }
      });
    }
  }
})();
