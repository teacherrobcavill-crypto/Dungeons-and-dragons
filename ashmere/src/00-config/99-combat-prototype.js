/* Ashmere Battle Test Arena — Thin SugarCube Adapter */
(function () {
  "use strict";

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
      compendium: []
    };
  }

  function ensureCampaign(v) {
    var bf = getBattlefield();
    if (!v) {
      return bf ? bf.createDefaultCampaign("ashmere") : createEmptyShell();
    }
    if (!v.campaign || !Array.isArray(v.campaign.compendium) || v.campaign.compendium.length === 0) {
      v.campaign = bf ? bf.createDefaultCampaign("ashmere") : createEmptyShell();
    }
    return v.campaign;
  }

  function toggleHardMode(v) {
    var c = ensureCampaign(v);
    c.hardMode = !c.hardMode;
    return c.hardMode;
  }

  function restAll(v) {
    var c = ensureCampaign(v);
    var bf = getBattlefield();
    if (bf && bf.restCompendium) {
      bf.restCompendium(c);
    }
  }

  function resetCampaign(v) {
    var hardMode = !!(v && v.campaign && v.campaign.hardMode);
    var cameraMode = (v && v.campaign && v.campaign.cameraMode) || "gentle_pan";
    var bf = getBattlefield();
    var fresh = bf ? bf.createDefaultCampaign("ashmere") : createEmptyShell();
    fresh.hardMode = hardMode;
    fresh.cameraMode = cameraMode;
    if (v) {
      v.campaign = fresh;
    }
    return fresh;
  }

  function getRosterRows(v) {
    var c = ensureCampaign(v);
    var bf = getBattlefield();
    return bf && bf.getRosterRows ? bf.getRosterRows(c) : [];
  }

  function mountArenaBattle(containerEl) {
    if (!containerEl || typeof window === "undefined") return;
    var bf = getBattlefield();
    if (!bf || typeof bf.start !== "function") {
      containerEl.innerHTML =
        '<div class="callout-box is-danger">Battlefield module failed to load (<code>assets/js/ashmere-battlefield.js</code>).</div>';
      return;
    }

    var v = typeof State !== "undefined" ? State.variables : {};
    ensureCampaign(v);
    var encounterId = v.battleEncounterId || "ashmere:refinery-skirmish";

    bf.start({
      container: containerEl,
      encounterId: encounterId,
      bookId: "ashmere",
      onWin: "ProtoCombat_Win",
      onLose: "ProtoCombat_Lose"
    }).catch(function (err) {
      console.error("[BattleArena] Failed to start encounter:", err);
      containerEl.innerHTML =
        '<div class="callout-box is-danger">Failed to launch battle: ' +
        String(err && err.message ? err.message : err) +
        "</div>";
    });
  }

  var api = {
    ensureCampaign: ensureCampaign,
    toggleHardMode: toggleHardMode,
    restAll: restAll,
    resetCampaign: resetCampaign,
    getRosterRows: getRosterRows,
    mountArenaBattle: mountArenaBattle
  };

  if (typeof setup !== "undefined") {
    setup.battleArena = api;
  }

  // SugarCube runtime listeners
  if (typeof document !== "undefined" && typeof jQuery === "function") {
    jQuery(document).on(":passagedisplay", function () {
      var mountEl = document.getElementById("battle-arena-mount");
      if (mountEl) {
        mountArenaBattle(mountEl);
      }

      // Preload data packs quietly while on the Test Arena launcher
      var launcherEl = document.getElementById("battle-arena-launcher");
      var bf = getBattlefield();
      if (launcherEl && bf && bf.preload) {
        bf.preload("ashmere").catch(function () {
          // Non-fatal; start() will surface any real load error
        });
      }
    });

    // Copy / Export Campaign Code button
    jQuery(document).on("click", "[data-ba-export]", function (ev) {
      ev.preventDefault();
      var $input = jQuery("#ba-campaign-code");
      var $status = jQuery("#ba-code-status");
      var bf = getBattlefield();
      if (!bf) return;
      try {
        var v = State.variables;
        ensureCampaign(v);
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

    // Paste / Import Campaign Code button
    jQuery(document).on("click", "[data-ba-import]", function (ev) {
      ev.preventDefault();
      var $input = jQuery("#ba-campaign-code");
      var $status = jQuery("#ba-code-status");
      var bf = getBattlefield();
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
})();
