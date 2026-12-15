/* Ashmere Unified SugarCube Battle Adapter (Story Combat + Test Arena) */
(function () {
  "use strict";

  function createEmptyShell() {
    return {
      schemaVersion: 1,
      bookId: "ashmere",
      hardMode: false,
      cameraMode: "gentle_pan",
      lastSquadIds: [],
      unlockedTrinkets: [],
      compendium: []
    };
  }

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function createBattleAdapter(deps) {
    var d = deps || {};
    var getBattlefield = d.getBattlefield || function () {
      return typeof window !== "undefined" ? window.AshmereBattlefield : null;
    };
    var getVars = d.getVars || function (v) {
      if (v) return v;
      if (typeof State !== "undefined" && State.variables) return State.variables;
      return null;
    };
    var getDoc = d.getDocument || function () {
      return typeof document !== "undefined" ? document : null;
    };
    var onCombatLockChange = d.onCombatLockChange || function () {
      if (typeof jQuery === "function" && typeof Story !== "undefined" && Story.has && Story.has("HudBottom")) {
        var $bottom = jQuery(".hud-bottom, #hud-bottom");
        if ($bottom.length) {
          $bottom.empty().wiki(Story.get("HudBottom").processText());
        }
      }
    };

    function isAvailable() {
      var bf = getBattlefield();
      return !!(bf && typeof bf.start === "function");
    }

    function ensureCampaignWith(mode, v) {
      var vars = getVars(v);
      var bf = getBattlefield();
      var createFn =
        mode === "arena"
          ? function () { return bf ? bf.createDefaultCampaign("ashmere") : createEmptyShell(); }
          : vars && vars.book === "book5"
            ? function () { return bf && bf.createBook5FreshStartCampaign ? bf.createBook5FreshStartCampaign() : createEmptyShell(); }
          : vars && vars.book === "book4"
            ? function () { return bf && bf.createBook4FreshStartCampaign ? bf.createBook4FreshStartCampaign() : createEmptyShell(); }
          : vars && vars.book === "book3"
            ? function () { return bf && bf.createBook3FreshStartCampaign ? bf.createBook3FreshStartCampaign() : createEmptyShell(); }
            : vars && vars.book === "book2"
              ? function () { return bf && bf.createBook2FreshStartCampaign ? bf.createBook2FreshStartCampaign() : createEmptyShell(); }
              : function () { return bf ? bf.createStoryCampaign("ashmere") : createEmptyShell(); };

      if (!vars) return createFn();
      if (!vars.campaign || !Array.isArray(vars.campaign.compendium) || vars.campaign.compendium.length === 0) {
        vars.campaign = createFn();
      } else if (!Array.isArray(vars.campaign.unlockedTrinkets)) {
        vars.campaign.unlockedTrinkets = [];
      }
      return vars.campaign;
    }

    function ensureStoryCampaign(v) {
      return ensureCampaignWith("story", v);
    }

    function ensureArenaCampaign(v) {
      return ensureCampaignWith("arena", v);
    }

    function resetStoryCampaign(v) {
      var vars = getVars(v);
      var bf = getBattlefield();
      var fresh = bf ? bf.createStoryCampaign("ashmere") : createEmptyShell();
      if (vars) vars.campaign = fresh;
      return fresh;
    }

    function resetBook2Campaign(v) {
      var vars = getVars(v);
      var bf = getBattlefield();
      var fresh = bf && bf.createBook2FreshStartCampaign
        ? bf.createBook2FreshStartCampaign()
        : createEmptyShell();
      if (vars) vars.campaign = fresh;
      return fresh;
    }

    function resetBook3Campaign(v) {
      var vars = getVars(v);
      var bf = getBattlefield();
      var fresh = bf && bf.createBook3FreshStartCampaign
        ? bf.createBook3FreshStartCampaign()
        : createEmptyShell();
      if (vars) vars.campaign = fresh;
      return fresh;
    }

    function resetBook4Campaign(v) {
      var vars = getVars(v);
      var bf = getBattlefield();
      var fresh = bf && bf.createBook4FreshStartCampaign
        ? bf.createBook4FreshStartCampaign()
        : createEmptyShell();
      if (vars) vars.campaign = fresh;
      return fresh;
    }

    function resetBook5Campaign(v) {
      var vars = getVars(v);
      var bf = getBattlefield();
      var fresh = bf && bf.createBook5FreshStartCampaign
        ? bf.createBook5FreshStartCampaign()
        : createEmptyShell();
      if (vars) vars.campaign = fresh;
      return fresh;
    }

    function prepareBook3CarryOver(v) {
      var vars = getVars(v);
      var bf = getBattlefield();
      if (!bf || !bf.prepareBook3CarryOverCampaign) return resetBook3Campaign(v);
      var next = bf.prepareBook3CarryOverCampaign(vars && vars.campaign);
      if (vars) vars.campaign = next;
      return next;
    }

    function resetArenaCampaign(v) {
      var vars = getVars(v);
      var hardMode = !!(vars && vars.campaign && vars.campaign.hardMode);
      var cameraMode = (vars && vars.campaign && vars.campaign.cameraMode) || "gentle_pan";
      var bf = getBattlefield();
      var fresh = bf ? bf.createDefaultCampaign("ashmere") : createEmptyShell();
      fresh.hardMode = hardMode;
      fresh.cameraMode = cameraMode;
      if (vars) vars.campaign = fresh;
      return fresh;
    }

    function toggleHardMode(v) {
      var c = ensureArenaCampaign(v);
      c.hardMode = !c.hardMode;
      return c.hardMode;
    }

    function setCombatActive(active, encounterId, v) {
      var vars = getVars(v);
      if (!vars) return;
      vars.combat = active ? { active: true, encounterId: encounterId || null } : null;
      onCombatLockChange(!!active, vars);
    }

    function clearCombatLock(v) {
      var vars = getVars(v);
      if (vars && vars.combat) {
        setCombatActive(false, null, vars);
      }
    }

    function recruit(unitId, optsOrVars, maybeVars) {
      var hasOpts =
        optsOrVars &&
        typeof optsOrVars === "object" &&
        ("scaleToMedian" in optsOrVars || "minLevel" in optsOrVars);
      var opts = hasOpts ? optsOrVars : undefined;
      var vars = hasOpts ? maybeVars : optsOrVars;
      var c = ensureStoryCampaign(vars);
      var bf = getBattlefield();
      return bf ? bf.recruitCompanion(c, unitId, opts) : false;
    }

    function unlockTrinket(trinketId, v) {
      var c = ensureStoryCampaign(v);
      var bf = getBattlefield();
      return bf && bf.unlockTrinket ? bf.unlockTrinket(c, trinketId) : false;
    }

    function equipTrinket(unitId, trinketId, v) {
      var c = ensureStoryCampaign(v);
      var bf = getBattlefield();
      return bf && bf.equipTrinket ? bf.equipTrinket(c, unitId, trinketId) : {};
    }

    function setLoadout(unitId, loadout, v) {
      var c = ensureStoryCampaign(v);
      var bf = getBattlefield();
      return bf && bf.setUnitLoadout ? bf.setUnitLoadout(c, unitId, loadout) : false;
    }

    function rotateLoadout(unitId, abilityId, v) {
      var c = ensureStoryCampaign(v);
      var bf = getBattlefield();
      if (!bf || !unitId || !abilityId) return false;
      if (typeof bf.rotateUnitLoadout === "function") {
        return bf.rotateUnitLoadout(c, unitId, abilityId);
      }
      var rows = bf.getRosterRows ? bf.getRosterRows(c) : [];
      var row = rows.find(function (x) { return x.unitId === unitId; });
      if (row && row.loadout && row.loadout.indexOf(abilityId) === -1) {
        return setLoadout(unitId, [row.loadout[1], row.loadout[2], abilityId], v);
      }
      return false;
    }

    function getRosterRows(v, mode) {
      var c = ensureCampaignWith(mode || "story", v);
      var bf = getBattlefield();
      return bf && bf.getRosterRows ? bf.getRosterRows(c) : [];
    }

    function renderSheetRosterHtml(v) {
      var c = ensureStoryCampaign(v);
      var bf = getBattlefield();
      if (!bf || !bf.getRosterRows) {
        return '<div class="sheet-item-note">No companions recruited yet.</div>';
      }
      var rows = bf.getRosterRows(c);
      if (!rows || rows.length === 0) {
        return '<div class="sheet-item-note">No companions recruited yet.</div>';
      }
      var pack = bf.getPack ? bf.getPack(c.bookId || "ashmere") : null;
      var unlockedTrinkets = Array.isArray(c.unlockedTrinkets) ? c.unlockedTrinkets : [];
      var html = '<div class="sheet-roster-list" data-sheet-roster="true">';
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        var hpLabel = r.downed ? "Downed (0/" + r.maxHp + ")" : r.hp + "/" + r.maxHp + " HP";
        html += '<div class="sheet-item-card" data-unit-id="' + escHtml(r.unitId) + '">';
        html +=
          '<div class="sheet-item-name">' +
          escHtml(r.name) +
          ' <span class="sheet-npc-faction">Lv ' +
          r.level +
          " · " +
          escHtml(r.family) +
          " · " +
          hpLabel +
          "</span></div>";

        var masteryRoman = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII"][r.masteryRank] || "";
        if (masteryRoman) {
          html +=
            '<div class="sheet-item-note" data-mastery-rank="' +
            r.masteryRank +
            '" style="margin-top:2px;">Mastery Rank ' +
            masteryRoman +
            " — a " +
            (r.masteryRank >= 5 ? "seasoned" : r.masteryRank >= 3 ? "steady" : "small") +
            " boost to Power and Speed</div>";
        }

        if (pack && r.loadout && r.unlockedAbilities && r.unlockedAbilities.length > 3) {
          html += '<div class="sheet-item-note" style="margin-top:4px;">Moves (3 active): ';
          for (var m = 0; m < r.unlockedAbilities.length; m++) {
            var abId = r.unlockedAbilities[m];
            var ab = pack.core && pack.core.abilities ? pack.core.abilities[abId] : null;
            var active = r.loadout.indexOf(abId) >= 0;
            html +=
              '<button type="button" class="sheet-pill-btn' +
              (active ? " is-active" : "") +
              '" data-sheet-move="' +
              escHtml(abId) +
              '" data-sheet-unit="' +
              escHtml(r.unitId) +
              '" style="margin:2px 4px 2px 0;padding:2px 6px;font-size:11px;border-radius:5px;border:1px solid ' +
              (active ? "#d8a24c;background:rgba(216,162,76,0.22);font-weight:700" : "rgba(122,92,50,0.45);background:transparent") +
              ';color:inherit;cursor:pointer;">' +
              escHtml(ab ? ab.name : abId) +
              "</button>";
          }
          html += "</div>";
        }

        if (unlockedTrinkets.length > 0) {
          html += '<div class="sheet-item-note" style="margin-top:4px;">Trinket: ';
          html +=
            '<button type="button" data-sheet-trinket="" data-sheet-unit="' +
            escHtml(r.unitId) +
            '" style="margin:2px 4px 2px 0;padding:2px 6px;font-size:11px;border-radius:5px;border:1px solid ' +
            (!r.trinketId ? "#d8a24c;background:rgba(216,162,76,0.22);font-weight:700" : "rgba(122,92,50,0.45);background:transparent") +
            ';color:inherit;cursor:pointer;">None</button>';
          for (var t = 0; t < unlockedTrinkets.length; t++) {
            var tId = unlockedTrinkets[t];
            var tDef = pack && pack.book && pack.book.trinkets ? pack.book.trinkets[tId] : null;
            var worn = r.trinketId === tId;
            html +=
              '<button type="button" data-sheet-trinket="' +
              escHtml(tId) +
              '" data-sheet-unit="' +
              escHtml(r.unitId) +
              '" style="margin:2px 4px 2px 0;padding:2px 6px;font-size:11px;border-radius:5px;border:1px solid ' +
              (worn ? "#d8a24c;background:rgba(216,162,76,0.22);font-weight:700" : "rgba(122,92,50,0.45);background:transparent") +
              ';color:inherit;cursor:pointer;">' +
              escHtml(tDef ? tDef.name : tId) +
              "</button>";
          }
          html += "</div>";
        }
        html += "</div>";
      }
      html += "</div>";
      return html;
    }

    function downedCount(v) {
      var vars = getVars(v);
      var bf = getBattlefield();
      return bf && vars && vars.campaign ? bf.getDownedCount(vars.campaign) : 0;
    }

    // Book 4 Act III descent: remember the squad's HP going into a fight, and put it back for a retry
    // (only matters in Hard Mode; otherwise HP is refilled after every battle anyway).
    function snapshotHp(v) {
      var vars = getVars(v);
      var c = ensureCampaignWith("story", v);
      if (!vars || !vars.flags) return;
      var snap = {};
      (c.compendium || []).forEach(function (u) { snap[u.unitId] = u.hp; });
      vars.flags.b4HpSnapshot = snap;
    }

    function restoreHp(v) {
      var vars = getVars(v);
      var c = ensureCampaignWith("story", v);
      var snap = vars && vars.flags && vars.flags.b4HpSnapshot;
      if (!snap) return;
      (c.compendium || []).forEach(function (u) { if (snap[u.unitId] !== undefined) u.hp = snap[u.unitId]; });
    }

    // Book 4 Act III: lift every companion below `level` up to it (xp reset), then rest the squad.
    function raiseLevelFloor(level, v) {
      var c = ensureCampaignWith("story", v);
      (c.compendium || []).forEach(function (u) {
        if (u.level < level) { u.level = level; u.xp = 0; }
      });
      restAll(v, "story");
    }

    function restAll(v, mode) {
      var c = ensureCampaignWith(mode || "story", v);
      var bf = getBattlefield();
      if (bf && bf.restCompendium) {
        bf.restCompendium(c);
      }
    }

    function startEncounter(opts) {
      var bf = getBattlefield();
      var doc = getDoc();
      var selector = (opts && (opts.container || opts.mount)) || "#ab-mount";
      var vars = getVars(opts && opts.vars);

      if (!bf || typeof bf.start !== "function") {
        var missingEl = typeof selector === "string" && doc ? doc.querySelector(selector) : selector;
        if (missingEl && opts && opts.mode === "arena") {
          missingEl.innerHTML =
            '<div class="callout-box is-danger">Battlefield module failed to load (<code>assets/js/ashmere-battlefield.js</code>).</div>';
        }
        return Promise.resolve(false);
      }

      ensureCampaignWith((opts && opts.mode) || "story", vars);
      setCombatActive(true, opts.encounterId, vars);

      return bf
        .start({
          container: selector,
          encounterId: opts.encounterId,
          bookId: (opts && opts.bookId) || "ashmere",
          onWin: opts.onWin,
          onLose: opts.onLose,
          startHpPct: opts.startHpPct,
          startWeather: opts.startWeather,
          weathered: Boolean(opts.weathered),
          startObjectivesBroken: opts.startObjectivesBroken
        })
        .then(function () {
          return true;
        })
        .catch(function (err) {
          setCombatActive(false, null, vars);
          console.error("[AshmereBattle] Failed to start encounter:", err);
          var el = typeof selector === "string" && doc ? doc.querySelector(selector) : selector;
          if (el) {
            el.innerHTML =
              '<div class="callout-box is-fail">Failed to launch battle: ' +
              escHtml(err && err.message ? err.message : err) +
              "</div>";
          }
          return false;
        });
    }

    function mountArenaBattle(containerEl) {
      var vars = getVars();
      var encounterId = (vars && vars.battleEncounterId) || "ashmere:refinery-skirmish";
      return startEncounter({
        mode: "arena",
        container: containerEl,
        encounterId: encounterId,
        bookId: "ashmere",
        onWin: "ProtoCombat_Win",
        onLose: "ProtoCombat_Lose",
        vars: vars
      });
    }

    var battleApi = {
      isAvailable: isAvailable,
      ensureStoryCampaign: ensureStoryCampaign,
      resetStoryCampaign: resetStoryCampaign,
      resetBook2Campaign: resetBook2Campaign,
      resetBook3Campaign: resetBook3Campaign,
      resetBook4Campaign: resetBook4Campaign,
      resetBook5Campaign: resetBook5Campaign,
      prepareBook3CarryOver: prepareBook3CarryOver,
      recruit: recruit,
      unlockTrinket: unlockTrinket,
      equipTrinket: equipTrinket,
      setLoadout: setLoadout,
      rotateLoadout: rotateLoadout,
      getRosterRows: function (v) { return getRosterRows(v, "story"); },
      renderSheetRosterHtml: renderSheetRosterHtml,
      downedCount: downedCount,
      restAll: function (v) { restAll(v, "story"); },
      raiseLevelFloor: raiseLevelFloor,
      snapshotHp: snapshotHp,
      restoreHp: restoreHp,
      startEncounter: startEncounter,
      clearCombatLock: clearCombatLock
    };

    var arenaApi = {
      ensureCampaign: ensureArenaCampaign,
      toggleHardMode: toggleHardMode,
      restAll: function (v) { restAll(v, "arena"); },
      resetCampaign: resetArenaCampaign,
      getRosterRows: function (v) { return getRosterRows(v, "arena"); },
      mountArenaBattle: mountArenaBattle
    };

    return {
      battle: battleApi,
      battleArena: arenaApi
    };
  }

  var live = createBattleAdapter();

  if (typeof document !== "undefined") {
    document.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || !target.closest) return;
      var moveBtn = target.closest("[data-sheet-move]");
      if (moveBtn) {
        var unitId = moveBtn.getAttribute("data-sheet-unit");
        var abId = moveBtn.getAttribute("data-sheet-move");
        if (live.battle.rotateLoadout(unitId, abId)) {
          var host = moveBtn.closest("[data-sheet-roster]");
          if (host && host.parentElement) {
            host.parentElement.innerHTML = live.battle.renderSheetRosterHtml();
          }
        }
        return;
      }
      var trinketBtn = target.closest("[data-sheet-trinket]");
      if (trinketBtn) {
        var tUnit = trinketBtn.getAttribute("data-sheet-unit");
        var tId = trinketBtn.getAttribute("data-sheet-trinket") || null;
        if (tUnit) {
          live.battle.equipTrinket(tUnit, tId);
          var tHost = trinketBtn.closest("[data-sheet-roster]");
          if (tHost && tHost.parentElement) {
            tHost.parentElement.innerHTML = live.battle.renderSheetRosterHtml();
          }
        }
      }
    });
  }

  if (typeof document !== "undefined" && typeof jQuery === "function") {
    // Always release the combat HUD lock when leaving any battle passage
    jQuery(document).on(":passagestart", function () {
      live.battle.clearCombatLock();
    });

    // Test Arena auto-mount + preload
    jQuery(document).on(":passagedisplay", function () {
      var mountEl = document.getElementById("battle-arena-mount");
      if (mountEl) {
        live.battleArena.mountArenaBattle(mountEl);
      }
      var launcherEl = document.getElementById("battle-arena-launcher");
      var bf = typeof window !== "undefined" ? window.AshmereBattlefield : null;
      if (launcherEl && bf && bf.preload) {
        bf.preload("ashmere").catch(function () {});
      }
    });

    // Test Arena Campaign Code Export
    jQuery(document).on("click", "[data-ba-export]", function (ev) {
      ev.preventDefault();
      var $input = jQuery("#ba-campaign-code");
      var $status = jQuery("#ba-code-status");
      var bf = typeof window !== "undefined" ? window.AshmereBattlefield : null;
      if (!bf) return;
      try {
        var v = State.variables;
        live.battleArena.ensureCampaign(v);
        var code = bf.exportCampaignCode(v.campaign);
        $input.val(code);
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(
            function () {
              $status.text("Campaign code copied to clipboard.").attr("class", "ba-code-status is-ok");
            },
            function () {
              $status.text("Campaign code generated — select & copy above.").attr("class", "ba-code-status is-ok");
            }
          );
        } else {
          $status.text("Campaign code generated — select & copy above.").attr("class", "ba-code-status is-ok");
        }
      } catch (err) {
        $status
          .text("Export failed: " + String(err && err.message ? err.message : err))
          .attr("class", "ba-code-status is-err");
      }
    });

    // Test Arena Campaign Code Import
    jQuery(document).on("click", "[data-ba-import]", function (ev) {
      ev.preventDefault();
      var $input = jQuery("#ba-campaign-code");
      var $status = jQuery("#ba-code-status");
      var bf = typeof window !== "undefined" ? window.AshmereBattlefield : null;
      if (!bf) return;
      var raw = String($input.val() || "").trim();
      if (!raw) {
        $status.text("Paste a campaign code first.").attr("class", "ba-code-status is-err");
        return;
      }
      try {
        var imported = bf.importCampaignCode(raw);
        State.variables.campaign = imported;
        if (typeof Engine !== "undefined" && typeof Engine.play === "function") {
          Engine.play("ProtoCombat_Launcher");
        }
      } catch (err) {
        $status
          .text(String(err && err.message ? err.message : "Invalid campaign code."))
          .attr("class", "ba-code-status is-err");
      }
    });
  }

  if (typeof window !== "undefined" && window.AshmereBattlefield && window.AshmereBattlefield.preload) {
    window.AshmereBattlefield.preload("ashmere").catch(function () {});
    window.AshmereBattlefield.preload("book2").catch(function () {});
    window.AshmereBattlefield.preload("book3").catch(function () {});
    window.AshmereBattlefield.preload("book4").catch(function () {});
    window.AshmereBattlefield.preload("book5").catch(function () {});
  }

  if (typeof setup !== "undefined") {
    setup.battle = live.battle;
    setup.battleArena = live.battleArena;
    setup.createBattleAdapter = createBattleAdapter;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      createBattleAdapter: createBattleAdapter,
      battle: live.battle,
      battleArena: live.battleArena
    };
  }
})();
