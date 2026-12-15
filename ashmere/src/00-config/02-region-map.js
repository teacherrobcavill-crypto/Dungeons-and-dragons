/* Ashmere — Region Map Inspector & SVG Module (Pure JS, dual SugarCube + Node)
 *
 * Single source of truth for:
 *  - SVG district map generation (roads derived from DISTRICTS[].connections & x/y)
 *  - Tap-to-inspect footer view-model (fixes Sealed Sluice label drift)
 *  - Initial footer HTML & live jQuery DOM patcher
 */
(function () {
  "use strict";

  function escapeText(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getVisibleDistrictIds(v, domain) {
    if (v && v.book === "book2" && domain.DISTRICT_ORDER_BOOK2) {
      return domain.DISTRICT_ORDER_BOOK2.filter(function (id) {
        var d = domain.DISTRICTS[id];
        if (!d) return true;
        var fl = v.flags || {};
        if (d.hiddenUntilFlag && !fl[d.hiddenUntilFlag]) return false;
        if (d.hiddenWhenFlag && fl[d.hiddenWhenFlag.key] === d.hiddenWhenFlag.value) return false;
        return true;
      });
    }
    if (v && v.book === "book5" && domain.DISTRICT_ORDER_BOOK5) {
      return domain.DISTRICT_ORDER_BOOK5.filter(function (id) {
        var d = domain.DISTRICTS[id];
        if (!d) return true;
        var fl = v.flags || {};
        if (d.hiddenUntilFlag && !fl[d.hiddenUntilFlag]) return false;
        if (d.hiddenWhenFlag && fl[d.hiddenWhenFlag.key] === d.hiddenWhenFlag.value) return false;
        return true;
      });
    }
    if (v && v.book === "book4" && domain.DISTRICT_ORDER_BOOK4) {
      return domain.DISTRICT_ORDER_BOOK4.filter(function (id) {
        var d = domain.DISTRICTS[id];
        if (!d) return true;
        var fl = v.flags || {};
        if (d.hiddenUntilFlag && !fl[d.hiddenUntilFlag]) return false;
        return true;
      });
    }
    if (v && v.book === "book3" && domain.DISTRICT_ORDER_BOOK3) {
      return domain.DISTRICT_ORDER_BOOK3.filter(function (id) {
        var d = domain.DISTRICTS[id];
        if (!d) return true;
        var fl = v.flags || {};
        if (d.hiddenUntilFlag && !fl[d.hiddenUntilFlag]) return false;
        if (d.hiddenWhenFlag && fl[d.hiddenWhenFlag.key] === d.hiddenWhenFlag.value) return false;
        return true;
      });
    }
    var ids = domain.DISTRICT_ORDER.slice();
    if (v && (v.vaultsUnlocked || v.act >= 3)) {
      ids.push("drowned-vaults");
    }
    return ids;
  }

  // Book 2 districts use Field Status; Book 3 districts use Hush Status.
  function getNodeMood(v, d, domain) {
    if (d.book === "book5") {
      if (d.noField) return "lit";
      var led = (v.ledgerStatus && v.ledgerStatus[d.id]) || d.defaultLedger || "named";
      return domain.ledgerStatusMood ? domain.ledgerStatusMood(led) : "lit";
    }
    if (d.book === "book4") {
      if (d.noField) return "lit";
      var chain = (v.chainStatus && v.chainStatus[d.id]) || d.defaultChain || "singing";
      return domain.chainStatusMood ? domain.chainStatusMood(chain) : "lit";
    }
    if (d.book === "book3") {
      if (d.noField) return "lit";
      var hush = (v.hushStatus && v.hushStatus[d.id]) || d.defaultHush || "chimed";
      return domain.hushStatusMood ? domain.hushStatusMood(hush) : "lit";
    }
    if (d.book) {
      var field = (v.fieldStatus && v.fieldStatus[d.id]) || d.defaultField || "gilded";
      return domain.fieldStatusMood ? domain.fieldStatusMood(field) : "lit";
    }
    return d.isVault ? "dark" : ((v.wards && v.wards[d.id]) || "lit");
  }

  function getBookDistrictInspectorModel(v, d, domain) {
    var did = d.id;
    var isCurrent = v.location === did;
    var isBook3 = d.book === "book3";
    var isBook4 = d.book === "book4";
    var isBook5 = d.book === "book5";
    var statusVal = isBook5
      ? ((v.ledgerStatus && v.ledgerStatus[did]) || d.defaultLedger || "named")
      : isBook4
      ? ((v.chainStatus && v.chainStatus[did]) || d.defaultChain || "singing")
      : isBook3
      ? ((v.hushStatus && v.hushStatus[did]) || d.defaultHush || "chimed")
      : ((v.fieldStatus && v.fieldStatus[did]) || d.defaultField || "gilded");
    var lead = domain.getActiveLead(v, did);
    var barred = !d.passage || (Boolean(d.barred) && !(d.openFromAct && (v.act || 1) >= d.openFromAct));
    var canTravel = !isCurrent && !v.inScene && !barred;

    var lockText = "";
    if (!canTravel) {
      if (isCurrent) lockText = "Current location";
      else if (barred) lockText = d.barred || "Way barred.";
      else lockText = "Finish what's before you first.";
    }

    var metaText = d.noField
      ? (isBook5 ? "Off the Ledger" : isBook4 ? "Off the chain" : (isBook3 ? "Outside the Rime-Hush" : "Outside the greying"))
      : isBook5
        ? "Ledger Status: " + domain.ledgerStatusLabel(statusVal)
      : isBook4
        ? "Chain Status: " + domain.chainStatusLabel(statusVal)
        : (isBook3
          ? "Hush Status: " + domain.hushStatusLabel(statusVal)
          : "Field Status: " + domain.fieldStatusLabel(statusVal));

    var noteText = isCurrent
      ? (lead || "You are here.")
      : isBook5 && statusVal === "blanked" && !d.noField
        ? "Blanked — entering costs 1 True-Ink or a brush with the Stillness." + (lead ? " " + lead : "")
      : isBook5 && statusVal === "sealed" && !d.noField && !lead
        ? "Sealed with a grey-lead Surety-Seal."
      : isBook4 && statusVal === "becalmed" && !d.noField
        ? "Becalmed — fights here start weathered (-10% HP) unless you carry Skylight." + (lead ? " " + lead : "")
        : (isBook3 && statusVal === "hushed" && !d.noField
          ? "Rime-Hush settled in — entering risks Stillness Exposure without Hearth-Amber." + (lead ? " " + lead : "")
          : (lead ? "Next step: " + lead : d.rumor));

    return {
      id: did,
      name: d.name,
      passage: d.passage,
      isCurrent: isCurrent,
      isVault: false,
      ward: getNodeMood(v, d, domain),
      lead: lead,
      metaText: metaText,
      noteText: noteText,
      canTravel: canTravel,
      lockText: lockText
    };
  }

  function getMapInspectorModel(v, districtId, domain) {
    var home = domain.getBook ? domain.getBook(v).home : "lantern-square";
    var did = districtId || (v && v.location) || home;
    var d = domain.DISTRICTS[did] || domain.DISTRICTS[home];
    did = d.id;
    if (d.book) return getBookDistrictInspectorModel(v, d, domain);

    var isCurrent = v.location === did;
    var isVault = Boolean(d.isVault);
    var ward = isVault ? "dark" : ((v.wards && v.wards[did]) || "lit");
    var lead = domain.getActiveLead(v, did);
    var canTravel = !isCurrent && !v.inScene && (v.act || 1) < 4 && (!isVault || Boolean(v.vaultsUnlocked));

    var metaText = isVault
      ? (v.vaultsUnlocked ? "Sealed Sluice · Open" : "Sealed Sluice · Barred")
      : ("Ward Lantern: " + domain.wardLabel(ward));

    var noteText = "";
    if (isCurrent) {
      noteText = lead || "You are here.";
    } else if (ward === "dark" && !isVault) {
      noteText = "Lantern out — entering risks Stillness Exposure (or 1 Cinder-Salt)." + (lead ? " " + lead : "");
    } else {
      noteText = lead || d.rumor;
    }

    var lockText = "";
    if (!canTravel) {
      if (isCurrent) {
        lockText = "Current location";
      } else if ((v.act || 1) >= 4) {
        lockText = "The way back is sealed.";
      } else if (v.inScene) {
        lockText = "Finish what's before you first.";
      } else {
        lockText = "Way barred.";
      }
    }

    return {
      id: did,
      name: d.name,
      passage: d.passage,
      isCurrent: isCurrent,
      isVault: isVault,
      ward: ward,
      lead: lead,
      metaText: metaText,
      noteText: noteText,
      canTravel: canTravel,
      lockText: lockText
    };
  }

  function buildRegionMapSvg(v, selectedDistrictId, domain) {
    var selId = selectedDistrictId || (v && v.location) || "lantern-square";
    var isBook2 = Boolean(v && v.book === "book2");
    var isBook3 = Boolean(v && v.book === "book3");
    var isBook4 = Boolean(v && v.book === "book4");
    var isBook5 = Boolean(v && v.book === "book5");
    var ids = getVisibleDistrictIds(v, domain);
    var visibleSet = {};
    for (var k = 0; k < ids.length; k++) {
      visibleSet[ids[k]] = true;
    }

    var mapLabel = isBook5
      ? ((v.flags && v.flags.b5BreachCrossed) ? "Clickable map of the Custodians' keeping" : "Clickable map of Ashmere under collection")
      : isBook4
      ? "Clickable map of the Tethered Isles"
      : isBook3
      ? "Clickable map of the Thornwinter Court"
      : (isBook2 ? "Clickable map of the Wyrmtithe Marches" : "Clickable map of Ashmere districts");
    var parts = [
      '<svg class="hub-svg-map" viewBox="0 0 340 274" role="img" aria-label="' + mapLabel + '">'
    ];

    // Derive road lines directly from canonical district coordinates & connections
    for (var r = 0; r < ids.length; r++) {
      var from = domain.DISTRICTS[ids[r]];
      if (!from || !Array.isArray(from.connections)) continue;
      for (var c = 0; c < from.connections.length; c++) {
        var toId = from.connections[c];
        if (!visibleSet[toId]) continue;
        var to = domain.DISTRICTS[toId];
        if (!to) continue;
        var roadCls = "map-road" + (to.isVault || from.isVault ? " is-vault" : "");
        parts.push(
          '<line x1="' + from.x + '" y1="' + from.y + '" x2="' + to.x + '" y2="' + to.y + '" class="' + roadCls + '" />'
        );
      }
    }

    for (var i = 0; i < ids.length; i++) {
      var did = ids[i];
      var d = domain.DISTRICTS[did];
      if (!d) continue;
      var w = getNodeMood(v, d, domain);
      var hasLead = domain.getActiveLead(v, did) !== "";
      var cls = "map-node ward-" + w +
        (v.location === did ? " is-current" : "") +
        (selId === did ? " is-selected" : "") +
        (!(v.visited && v.visited[did]) ? " is-unvisited" : "");
      var labelY = d.y + 26;
      var pipX = d.x + 11;
      var pipY = d.y - 11;
      var safeName = escapeText(d.name);

      parts.push(
        '<g class="' + cls + '" role="button" tabindex="0" data-map-select="' + did + '" aria-label="' + safeName + '">' +
          '<circle cx="' + d.x + '" cy="' + d.y + '" r="24" class="node-hitbox" />' +
          '<circle cx="' + d.x + '" cy="' + d.y + '" r="13" class="node-ring" />' +
          '<circle cx="' + d.x + '" cy="' + d.y + '" r="5.5" class="node-core" />' +
          (hasLead ? '<circle cx="' + pipX + '" cy="' + pipY + '" r="4" class="node-lead-pip" />' : "") +
          '<text x="' + d.x + '" y="' + labelY + '" text-anchor="middle" class="node-label">' + safeName + '</text>' +
        '</g>'
      );
    }

    parts.push("</svg>");
    return parts.join("");
  }

  function renderFooterHtml(model) {
    var actionHtml = model.canTravel
      ? '<button type="button" class="map-travel-btn" data-map-travel="' + escapeText(model.passage) + '">Travel here</button>'
      : '<span class="map-inspect-lock">' + escapeText(model.lockText) + "</span>";

    return (
      '<div class="map-inspect-card" aria-live="polite">' +
        '<div class="map-inspect-head">' +
          '<span class="map-inspect-name">' + escapeText(model.name) + "</span>" +
          '<span class="map-inspect-ward" data-ward="' + escapeText(model.ward) + '">' + escapeText(model.metaText) + "</span>" +
        "</div>" +
        '<p class="map-inspect-note">' + escapeText(model.noteText) + "</p>" +
        '<div class="map-inspect-action">' + actionHtml + "</div>" +
      "</div>"
    );
  }

  function replaceMapFooter($root, model) {
    var html = renderFooterHtml(model);
    var $existing = $root.find(".map-inspect-card");
    if ($existing.length) {
      $existing.replaceWith(html);
    } else {
      $root.append(html);
    }
  }

  var regionMap = {
    escapeSvgText: escapeText,
    getVisibleDistrictIds: getVisibleDistrictIds,
    getMapInspectorModel: getMapInspectorModel,
    buildRegionMapSvg: buildRegionMapSvg,
    renderFooterHtml: renderFooterHtml,
    replaceMapFooter: replaceMapFooter
  };

  if (typeof module === "object" && module.exports) {
    module.exports = regionMap;
  }
  if (typeof setup !== "undefined") {
    setup.regionMap = regionMap;
    setup.escapeSvgText = escapeText;
    setup.buildRegionMapSvg = function () {
      return buildRegionMapSvg(State.variables, setup.uiSelectedDistrict, setup.domain);
    };
    setup.renderMapFooterHtml = function (districtId) {
      var model = getMapInspectorModel(State.variables, districtId || setup.uiSelectedDistrict, setup.domain);
      return renderFooterHtml(model);
    };
    setup.renderMapFooter = function ($root, districtId) {
      var model = getMapInspectorModel(State.variables, districtId, setup.domain);
      replaceMapFooter($root, model);
    };
    setup.openMapDialog = function () {
      var book = setup.domain.getBook(State.variables);
      setup.uiSelectedDistrict = State.variables.location || book.home;
      Dialog.create(book.dialogTitle, "map-dialog");
      Dialog.wiki(Story.get("RegionMap").processText());
      Dialog.open();
    };
  }

  // Browser-only Region Map dialog & node interaction events
  if (typeof document !== "undefined" && typeof jQuery === "function") {
    jQuery(document).on("click keydown", "[data-map-select]", function (ev) {
      if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return;
      ev.preventDefault();
      var $node = jQuery(this);
      var districtId = $node.attr("data-map-select");
      var $card = $node.closest(".map-card");
      $card.find(".map-node").removeClass("is-selected");
      $node.addClass("is-selected");
      setup.uiSelectedDistrict = districtId;
      setup.renderMapFooter($card, districtId);
    });

    jQuery(document).on("click", "[data-map-travel]", function (ev) {
      ev.preventDefault();
      var target = jQuery(this).attr("data-map-travel");
      if (!target) return;
      if (Dialog.isOpen()) Dialog.close();
      Engine.play(target);
    });

    jQuery(document).on("click", "[data-open-map]", function (ev) {
      ev.preventDefault();
      setup.openMapDialog();
    });
  }
})();
