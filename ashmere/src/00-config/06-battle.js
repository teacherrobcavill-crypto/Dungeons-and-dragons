/* Ashmere Story Combat Helpers — Thin SugarCube Adapter */
(function () {
  "use strict";

  function getVars(v) {
    if (v) return v;
    if (typeof State !== "undefined" && State.variables) return State.variables;
    return null;
  }

  function getBattlefield() {
    return typeof window !== "undefined" ? window.AshmereBattlefield : null;
  }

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

  function ensureStoryCampaign(v) {
    var vars = getVars(v);
    var bf = getBattlefield();
    if (!vars) {
      return bf ? bf.createStoryCampaign("ashmere") : createEmptyShell();
    }
    if (!vars.campaign || !Array.isArray(vars.campaign.compendium) || vars.campaign.compendium.length === 0) {
      vars.campaign = bf ? bf.createStoryCampaign("ashmere") : createEmptyShell();
    }
    return vars.campaign;
  }

  function resetStoryCampaign(v) {
    var vars = getVars(v);
    var bf = getBattlefield();
    var fresh = bf ? bf.createStoryCampaign("ashmere") : createEmptyShell();
    if (vars) {
      vars.campaign = fresh;
    }
    return fresh;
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

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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
    var pack = bf.getPack ? bf.getPack("ashmere") : null;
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

  function restAll(v) {
    var c = ensureStoryCampaign(v);
    var bf = getBattlefield();
    if (bf && bf.restCompendium) {
      bf.restCompendium(c);
    }
  }

  function startEncounter(opts) {
    var bf = getBattlefield();
    if (!bf) return;
    var vars = getVars();
    ensureStoryCampaign(vars);
    var selector = (opts && (opts.container || opts.mount)) || "#ab-mount";
    bf.start({
      container: selector,
      encounterId: opts.encounterId,
      bookId: (opts && opts.bookId) || "ashmere",
      onWin: opts.onWin,
      onLose: opts.onLose,
      startHpPct: opts.startHpPct,
      startWeather: opts.startWeather
    }).catch(function (err) {
      console.error("[AshmereBattle] Failed to start encounter:", err);
      var el = typeof selector === "string" ? document.querySelector(selector) : selector;
      if (el) {
        el.innerHTML =
          '<div class="callout-box is-fail">Failed to launch battle: ' +
          String(err && err.message ? err.message : err) +
          "</div>";
      }
    });
  }

  var api = {
    ensureStoryCampaign: ensureStoryCampaign,
    resetStoryCampaign: resetStoryCampaign,
    recruit: recruit,
    unlockTrinket: unlockTrinket,
    equipTrinket: equipTrinket,
    setLoadout: setLoadout,
    renderSheetRosterHtml: renderSheetRosterHtml,
    downedCount: downedCount,
    restAll: restAll,
    startEncounter: startEncounter
  };

  if (typeof document !== "undefined") {
    document.addEventListener("click", function (e) {
      var target = e.target;
      if (!target || !target.closest) return;
      var moveBtn = target.closest("[data-sheet-move]");
      if (moveBtn) {
        var unitId = moveBtn.getAttribute("data-sheet-unit");
        var abId = moveBtn.getAttribute("data-sheet-move");
        var c = ensureStoryCampaign();
        var bf = getBattlefield();
        if (bf && unitId && abId) {
          var rows = bf.getRosterRows(c);
          var row = rows.find(function (x) { return x.unitId === unitId; });
          if (row && row.loadout && row.loadout.indexOf(abId) === -1) {
            setLoadout(unitId, [row.loadout[1], row.loadout[2], abId]);
            var host = moveBtn.closest("[data-sheet-roster]");
            if (host && host.parentElement) {
              host.parentElement.innerHTML = renderSheetRosterHtml();
            }
          }
        }
        return;
      }
      var trinketBtn = target.closest("[data-sheet-trinket]");
      if (trinketBtn) {
        var tUnit = trinketBtn.getAttribute("data-sheet-unit");
        var tId = trinketBtn.getAttribute("data-sheet-trinket") || null;
        if (tUnit) {
          equipTrinket(tUnit, tId);
          var tHost = trinketBtn.closest("[data-sheet-roster]");
          if (tHost && tHost.parentElement) {
            tHost.parentElement.innerHTML = renderSheetRosterHtml();
          }
        }
      }
    });
  }

  if (typeof window !== "undefined" && window.AshmereBattlefield && window.AshmereBattlefield.preload) {
    window.AshmereBattlefield.preload("ashmere").catch(function () {});
  }

  if (typeof setup !== "undefined") {
    setup.battle = api;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})();
