/**
 * Ashmere 2.5D Pet Battle Combat Module — Self-Contained `.ab-` Battle HUD & Overlays (Milestone 5).
 */

import { rotateLoadoutTuple } from "../bridge/campaign.js";
import type { ContentPack } from "../data/types.js";
import { getActiveUnit, getLegalActions } from "../engine/queries.js";
import { getMasteryRankTier, xpToNextLevel, type XpAwardResult } from "../engine/stats.js";
import type {
  AbilitySlot,
  BattleState,
  CombatantState,
  TeamState,
  TurnEvent
} from "../engine/types.js";
import type { CameraMode, FloatingCallout } from "../stage/types.js";
import {
  buildAbilityButtonViewModels,
  buildFieldDraughtViewModel,
  formatMasteryRankBadge,
  formatMasteryRankSheetLine,
  formatTurnEventsBatch,
  HUD_FAMILY_COLORS,
  resolveInitialTeamSelection,
  shouldOpenAllyPicker
} from "./formatters.js";
import { injectHudStyles } from "./styles.js";
import type {
  AbilityButtonViewModel,
  BattleHudCallbacks,
  BattleHudController,
  BattleHudOptions,
  CombatLogEntry,
  TeamSelectConfig
} from "./types.js";

const TOUCH_HOLD_MS = 350;
const CALLOUT_DURATION_MS = 980;
const MAX_LOG_ENTRIES = 120;

export class BattleHud implements BattleHudController {
  private readonly container: HTMLElement;
  private readonly pack: ContentPack;
  private readonly callbacks: BattleHudCallbacks;

  private readonly root: HTMLDivElement;
  private readonly arenaBgImg: HTMLImageElement;
  private readonly arenaBgFade: HTMLImageElement;
  private readonly arenaAtmo: HTMLDivElement;
  private currentBackdropUrl = "";
  private backdropSwapTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly roundBadge: HTMLSpanElement;
  private readonly weatherPill: HTMLDivElement;
  private readonly objectivePill: HTMLDivElement;
  private readonly logToggleBtn: HTMLButtonElement;
  private readonly inspectToggleBtn: HTMLButtonElement;
  private readonly settingsToggleBtn: HTMLButtonElement;

  private readonly playerFrame: HTMLDivElement;
  private readonly enemyFrame: HTMLDivElement;

  private readonly stageSlot: HTMLDivElement;
  private readonly calloutsLayer: HTMLDivElement;
  private readonly logPopover: HTMLElement;
  private readonly logBody: HTMLDivElement;
  private readonly settingsPopover: HTMLElement;
  private readonly camGentleBtn: HTMLButtonElement;
  private readonly camStaticBtn: HTMLButtonElement;
  private readonly tooltipEl: HTMLDivElement;

  private readonly dockBanner: HTMLDivElement;
  private readonly dockBannerText: HTMLSpanElement;
  private readonly passBtn: HTMLButtonElement;
  private readonly abilityBtns: [HTMLButtonElement, HTMLButtonElement, HTMLButtonElement];
  private readonly swapBtn: HTMLButtonElement;
  private readonly healBtn: HTMLButtonElement;

  private readonly swapBackdrop: HTMLDivElement;
  private readonly swapTitle: HTMLDivElement;
  private readonly swapCloseBtn: HTMLButtonElement;
  private readonly swapList: HTMLDivElement;

  private readonly teamOverlay: HTMLDivElement;
  private readonly resultOverlay: HTMLDivElement;

  private cameraMode: CameraMode;
  private inspectMode = false;
  private logOpen = false;
  private settingsOpen = false;
  private swapOpen = false;
  private swapForced = false;
  private allyTargetSlot: AbilitySlot | null = null;
  private inputLocked = false;
  private disposed = false;

  private currentState: BattleState | null = null;
  private currentViewModels: AbilityButtonViewModel[] = [];
  private logEntries: CombatLogEntry[] = [];

  private holdTimer: ReturnType<typeof setTimeout> | null = null;
  private suppressClickSlot: AbilitySlot | null = null;
  private calloutTimers = new Set<ReturnType<typeof setTimeout>>();

  private readonly onKeyDownBound: (e: KeyboardEvent) => void;

  constructor(options: BattleHudOptions) {
    this.container = options.container;
    this.pack = options.pack;
    this.callbacks = options.callbacks ?? {};
    this.cameraMode = options.cameraMode ?? "gentle_pan";

    injectHudStyles();

    this.root = el("div", "ab-root");

    // ── Full-Bleed Enveloping Arena Backdrop ─────────────────────────────
    const arenaBg = el("div", "ab-arena-bg");
    this.arenaBgImg = document.createElement("img");
    this.arenaBgImg.className = "ab-arena-bg-img";
    this.arenaBgImg.alt = "";
    this.arenaBgImg.decoding = "async";
    this.arenaBgFade = document.createElement("img");
    this.arenaBgFade.className = "ab-arena-bg-fade";
    this.arenaBgFade.alt = "";
    this.arenaBgFade.decoding = "async";
    const arenaVignette = el("div", "ab-arena-bg-vignette");
    this.arenaAtmo = el("div", "ab-arena-atmo");
    this.arenaAtmo.append(el("div", "ab-arena-mist"), el("div", "ab-arena-glow"));
    arenaBg.append(this.arenaBgImg, this.arenaBgFade, this.arenaAtmo, arenaVignette);

    // ── Top Bar ──────────────────────────────────────────────────────────
    const topBar = el("header", "ab-top-bar");
    const topMeta = el("div", "ab-top-meta");

    this.roundBadge = el("span", "ab-round-badge", "Rd 1");
    this.weatherPill = el("div", "ab-weather-pill ab-hidden");
    this.objectivePill = el("div", "ab-objective-pill ab-hidden");

    const topTools = el("div", "ab-top-tools");
    this.logToggleBtn = btn("ab-icon-btn", "Log", "Toggle combat log");
    this.inspectToggleBtn = btn("ab-icon-btn", "?", "Toggle ability tooltip inspect mode");
    this.settingsToggleBtn = btn("ab-icon-btn", "⚙", "Battle settings");

    this.logToggleBtn.addEventListener("click", () => this.toggleLog());
    this.inspectToggleBtn.addEventListener("click", () => this.toggleInspectMode());
    this.settingsToggleBtn.addEventListener("click", () => this.toggleSettings());

    topTools.append(this.logToggleBtn, this.inspectToggleBtn, this.settingsToggleBtn);
    topMeta.append(this.roundBadge, this.weatherPill, this.objectivePill, topTools);

    const framesRow = el("div", "ab-frames-row");
    this.playerFrame = el("div", "ab-unit-frame ab-player");
    this.enemyFrame = el("div", "ab-unit-frame ab-enemy");
    framesRow.append(this.playerFrame, this.enemyFrame);

    topBar.append(topMeta, framesRow);

    // ── Stage Wrap ───────────────────────────────────────────────────────
    const stageWrap = el("div", "ab-stage-wrap");
    this.stageSlot = el("div", "ab-stage-slot");
    this.calloutsLayer = el("div", "ab-callouts-layer");

    // Collapsible Combat Log Popover
    this.logPopover = el("aside", "ab-popover ab-hidden");
    const logHeader = el("div", "ab-popover-header");
    logHeader.append(el("span", "", "Tactical Log"));
    const logClose = btn("ab-icon-btn", "✕", "Close log");
    logClose.addEventListener("click", () => this.setLogOpen(false));
    logHeader.append(logClose);
    this.logBody = el("div", "ab-log-body");
    this.logPopover.append(logHeader, this.logBody);

    // Settings Popover
    this.settingsPopover = el("aside", "ab-popover ab-hidden");
    const settingsHeader = el("div", "ab-popover-header");
    settingsHeader.append(el("span", "", "Settings"));
    const settingsClose = btn("ab-icon-btn", "✕", "Close settings");
    settingsClose.addEventListener("click", () => this.setSettingsOpen(false));
    settingsHeader.append(settingsClose);

    const settingsBody = el("div", "ab-settings-body");
    const camRow = el("div", "ab-setting-row");
    camRow.append(el("span", "", "Camera"));
    const camSeg = el("div", "ab-segmented");
    this.camGentleBtn = btn("", "Gentle Pan");
    this.camStaticBtn = btn("", "Locked Static");
    this.camGentleBtn.addEventListener("click", () => this.handleCameraSelect("gentle_pan"));
    this.camStaticBtn.addEventListener("click", () => this.handleCameraSelect("static"));
    camSeg.append(this.camGentleBtn, this.camStaticBtn);
    camRow.append(camSeg);
    settingsBody.append(camRow);
    this.settingsPopover.append(settingsHeader, settingsBody);
    this.syncCameraButtons();

    // Tooltip Popover
    this.tooltipEl = el("div", "ab-tooltip ab-hidden");
    this.tooltipEl.setAttribute("role", "tooltip");

    // Slide-up Swap Drawer
    this.swapBackdrop = el("div", "ab-drawer-backdrop ab-hidden");
    this.swapBackdrop.addEventListener("click", (e) => {
      if (e.target === this.swapBackdrop && !this.swapForced) {
        this.closeSwapDrawer();
      }
    });
    const drawer = el("div", "ab-drawer");
    const drawerHeader = el("div", "ab-drawer-header");
    this.swapTitle = el("div", "ab-drawer-title", "Swap Companion");
    this.swapCloseBtn = btn("ab-icon-btn", "✕", "Close swap drawer");
    this.swapCloseBtn.addEventListener("click", () => this.closeSwapDrawer());
    drawerHeader.append(this.swapTitle, this.swapCloseBtn);
    this.swapList = el("div", "ab-swap-list");
    drawer.append(drawerHeader, this.swapList);
    this.swapBackdrop.append(drawer);

    stageWrap.append(
      this.calloutsLayer,
      this.logPopover,
      this.settingsPopover,
      this.tooltipEl,
      this.swapBackdrop
    );

    // ── Bottom Action Dock ───────────────────────────────────────────────
    const dock = el("footer", "ab-dock");
    this.dockBanner = el("div", "ab-dock-banner ab-hidden");
    this.dockBannerText = el("span", "", "Active companion is stunned.");
    this.passBtn = btn("ab-pass-btn", "Pass Turn [P]");
    this.passBtn.addEventListener("click", () => {
      if (this.inputLocked) return;
      this.hideTooltip();
      this.callbacks.onAction?.({ type: "PASS" });
    });
    this.dockBanner.append(this.dockBannerText, this.passBtn);

    const dockGrid = el("div", "ab-dock-grid");
    const ab0 = this.createAbilityButton(0);
    const ab1 = this.createAbilityButton(1);
    const ab2 = this.createAbilityButton(2);
    this.abilityBtns = [ab0, ab1, ab2];

    this.swapBtn = btn("ab-action-btn ab-swap-btn", "");
    this.swapBtn.addEventListener("click", () => {
      if (!this.currentState || this.inputLocked) return;
      this.hideTooltip();
      this.openSwapDrawer(this.currentState, false);
    });

    this.healBtn = btn("ab-action-btn ab-heal-btn", "");
    this.healBtn.addEventListener("click", () => {
      if (!this.currentState || this.inputLocked || this.healBtn.disabled) return;
      this.hideTooltip();
      this.callbacks.onAction?.({ type: "HEAL" });
    });

    dockGrid.append(ab0, ab1, ab2, this.swapBtn, this.healBtn);
    dock.append(this.dockBanner, dockGrid);

    // ── Full In-Stage Overlays ───────────────────────────────────────────
    this.teamOverlay = el("div", "ab-overlay ab-hidden");
    this.resultOverlay = el("div", "ab-overlay ab-hidden");

    this.root.append(arenaBg, this.stageSlot, topBar, stageWrap, dock, this.teamOverlay, this.resultOverlay);
    this.container.appendChild(this.root);

    this.onKeyDownBound = (e: KeyboardEvent) => this.handleKeyDown(e);
    if (typeof window !== "undefined") {
      window.addEventListener("keydown", this.onKeyDownBound);
    }
  }

  public getStageContainer(): HTMLElement {
    return this.stageSlot;
  }

  public setArenaBackdrop(url: string): void {
    if (this.disposed || !url || url === this.currentBackdropUrl) return;
    if (!this.currentBackdropUrl) {
      this.currentBackdropUrl = url;
      this.arenaBgImg.onload = () => {
        this.arenaBgImg.classList.add("is-loaded");
      };
      this.arenaBgImg.src = url;
      if (this.arenaBgImg.complete) {
        this.arenaBgImg.classList.add("is-loaded");
      }
      return;
    }

    // Crossfade smoothly to new Boss Phase 2 / Weather backdrop
    if (this.backdropSwapTimer !== null) {
      clearTimeout(this.backdropSwapTimer);
      this.backdropSwapTimer = null;
    }
    this.currentBackdropUrl = url;
    this.arenaBgFade.classList.remove("is-visible");
    this.arenaBgFade.onload = () => {
      if (this.disposed) return;
      this.arenaBgFade.classList.add("is-visible");
      this.backdropSwapTimer = setTimeout(() => {
        if (this.disposed) return;
        this.arenaBgImg.src = url;
        this.arenaBgImg.classList.add("is-loaded");
        this.arenaBgFade.classList.remove("is-visible");
        this.backdropSwapTimer = null;
      }, 460);
    };
    this.arenaBgFade.src = url;
  }

  public setBackdropParallax(offsetX: number): void {
    if (this.disposed) return;
    const px = Math.max(-18, Math.min(18, -offsetX * 14));
    const transform = `translate3d(${px.toFixed(1)}px, 0, 0)`;
    this.arenaBgImg.style.transform = transform;
    this.arenaBgFade.style.transform = transform;
  }

  public setArenaAtmosphere(arenaId: string): void {
    if (this.disposed) return;
    const mode =
      arenaId === "season-gates"
        ? "winter-braziers"
        : arenaId === "unnamed-hamlet"
          ? "rime-mist"
          : arenaId === "thaw-border-camp"
            ? "thaw-camp"
            : arenaId === "solstice-dais"
              ? "starlit-dome"
              : arenaId === "salt-refinery" || arenaId === "scorched-ring" || arenaId === "living-hoard"
                ? "ember-hearth"
                : arenaId === "greenwood" ||
                    arenaId === "old-harrow-manor" ||
                    arenaId === "granary-mill" ||
                    arenaId === "tourney-ground" ||
                    arenaId === "gaunts-keep"
                  ? "harvest-sun"
                  : "estuary-fog";
    this.arenaAtmo.dataset.atmosphere = mode;
  }

  public renderBattle(state: BattleState, inputLocked = false): void {
    if (this.disposed) return;
    this.currentState = state;
    this.inputLocked = inputLocked;

    this.roundBadge.textContent = `Rd ${state.round}`;
    this.renderWeatherPill(state);
    if (state.objectiveCount > 0) {
      this.objectivePill.textContent = `${state.objectiveLabel}: ${state.objectivesBroken} / ${state.objectiveCount}`;
      this.objectivePill.classList.remove("ab-hidden");
    } else {
      this.objectivePill.classList.add("ab-hidden");
    }
    this.renderUnitFrame(this.playerFrame, state.player, false);
    this.renderUnitFrame(this.enemyFrame, state.enemy, true, state.bearingDuel);
    this.renderDock(state, inputLocked);

    if (state.phase === "AWAITING_FORCED_SWAP" && !inputLocked) {
      this.openSwapDrawer(state, true);
    } else if (this.swapOpen && !this.swapForced) {
      if (this.allyTargetSlot !== null) {
        this.populateAllyTargetDrawer(state, this.allyTargetSlot);
      } else {
        this.populateSwapDrawer(state);
      }
    }
  }

  public appendLogEvents(events: readonly TurnEvent[], currentRound: number): void {
    if (this.disposed) return;
    const formatted = formatTurnEventsBatch(events, currentRound, this.pack, {
      bearingDuel: this.currentState?.bearingDuel
    });
    if (formatted.length === 0) return;

    for (const entry of formatted) {
      this.logEntries.push(entry);
    }
    if (this.logEntries.length > MAX_LOG_ENTRIES) {
      this.logEntries = this.logEntries.slice(-MAX_LOG_ENTRIES);
    }
    this.renderLogBody();
  }

  public appendLogEntry(entry: CombatLogEntry): void {
    if (this.disposed) return;
    this.logEntries.push(entry);
    if (this.logEntries.length > MAX_LOG_ENTRIES) {
      this.logEntries = this.logEntries.slice(-MAX_LOG_ENTRIES);
    }
    this.renderLogBody();
  }

  public clearLog(): void {
    this.logEntries = [];
    this.logBody.textContent = "";
  }

  public showCallout(callout: FloatingCallout): void {
    if (this.disposed) return;
    const node = el(
      "div",
      `ab-callout ab-side-${callout.side} ab-callout-${callout.kind}`,
      callout.text
    );
    this.calloutsLayer.appendChild(node);

    const timer = setTimeout(() => {
      this.calloutTimers.delete(timer);
      node.remove();
    }, CALLOUT_DURATION_MS);
    this.calloutTimers.add(timer);
  }

  public showTeamSelect(config: TeamSelectConfig): void {
    if (this.disposed) return;
    const maxSize = config.maxSquadSize ?? 3;
    let selected = resolveInitialTeamSelection(
      config.roster,
      config.lastSquadIds,
      config.hardMode,
      maxSize
    );
    const unlockedTrinkets = config.unlockedTrinkets ?? [];
    let expandedUnitId: string | null = null;
    let noticeText: string | null = null;

    // Local mutable copies of loadout & trinket state so modal stays responsive
    const loadoutByUnit = new Map<string, [string, string, string]>();
    const trinketByUnit = new Map<string, string | null>();
    for (const entry of config.roster) {
      const def = config.pack.getUnit(entry.unitId);
      const baseLoadout = entry.loadout ?? def.abilities;
      loadoutByUnit.set(entry.unitId, [baseLoadout[0], baseLoadout[1], baseLoadout[2]]);
      trinketByUnit.set(entry.unitId, entry.trinketId ?? null);
    }

    const renderModal = (): void => {
      this.teamOverlay.textContent = "";
      const modal = el("div", "ab-modal");

      const header = el("div", "ab-modal-header");
      header.append(
        el("div", "ab-modal-kicker", config.hardMode ? "Team Select · Hard Mode" : "Team Select"),
        el("div", "ab-modal-title", config.encounter.title)
      );

      const body = el("div", "ab-modal-body");

      // Enemy preview strip
      const enemyStrip = el("div", "ab-enemy-preview");
      for (const enemySpec of config.encounter.enemies) {
        const uDef = config.pack.getUnit(enemySpec.unitId);
        const chip = el("span", "ab-enemy-chip");
        const dot = el("span", "ab-family-dot");
        dot.style.backgroundColor = HUD_FAMILY_COLORS[uDef.family] ?? "#d8a24c";
        chip.append(
          dot,
          document.createTextNode(
            `${uDef.name} · Lv ${enemySpec.level} ${config.pack.getFamilyDisplayName(uDef.family)}`
          )
        );
        if (config.encounter.isBoss) {
          chip.append(el("span", "ab-boss-tag", "Boss"));
        }
        enemyStrip.append(chip);
      }
      body.append(enemyStrip);

      if (config.autoRallied) {
        body.append(
          el(
            "div",
            "ab-notice-banner",
            "All companions were Downed — rallied your squad at 1 HP to prevent soft-lock."
          )
        );
      }
      if (noticeText) {
        body.append(el("div", "ab-notice-banner", noticeText));
      }

      const rosterGrid = el("div", "ab-roster-grid");
      for (const entry of config.roster) {
        const isDowned = config.hardMode && entry.hp <= 0;
        const selIdx = selected.indexOf(entry.unitId);
        const isSelected = selIdx >= 0;
        const uDef = config.pack.getUnit(entry.unitId);
        const pool = uDef.abilityPool ?? uDef.abilities.map((id) => ({ id, unlockLevel: 1 }));
        const unlockedSet = new Set(
          entry.unlockedAbilities ??
            pool.filter((p) => p.unlockLevel <= entry.level).map((p) => p.id)
        );
        const curLoadout = loadoutByUnit.get(entry.unitId) ?? [...uDef.abilities];
        const curTrinketId = trinketByUnit.get(entry.unitId) ?? null;
        const canCustomize = unlockedSet.size > 3 || unlockedTrinkets.length > 0;

        const itemWrap = el("div", "ab-roster-item");
        const card = btn(
          `ab-roster-card${isSelected ? " ab-selected" : ""}`,
          ""
        );
        card.disabled = isDowned;

        const left = el("div", "");
        left.style.display = "flex";
        left.style.alignItems = "center";
        left.style.gap = "9px";

        const slotNum = el("span", "ab-roster-slot-num", isSelected ? String(selIdx + 1) : "");
        const info = el("div", "");
        const nameRow = el("div", "ab-unit-name", entry.name);
        const subRow = el("div", "ab-unit-subrow");
        const famTag = el("span", "ab-family-tag");
        const dot = el("span", "ab-family-dot");
        dot.style.backgroundColor = HUD_FAMILY_COLORS[entry.family] ?? "#d8a24c";
        famTag.append(
          dot,
          document.createTextNode(`${config.pack.getFamilyDisplayName(entry.family)} · Lv ${entry.level}`)
        );
        subRow.append(famTag);
        if (curTrinketId) {
          const tDef = config.pack.getTrinket(curTrinketId);
          subRow.append(el("span", "ab-status-pill ab-status-trinket", tDef?.name ?? curTrinketId));
        }
        info.append(nameRow, subRow);
        left.append(slotNum, info);

        const right = el("div", "");
        right.style.textAlign = "right";
        if (isDowned) {
          right.append(el("span", "ab-badge ab-badge-stunned", "Downed · 0 HP"));
        } else {
          const hpVal = config.hardMode ? entry.hp : entry.maxHp;
          right.append(
            el("div", "ab-unit-level", `${hpVal} / ${entry.maxHp} HP`)
          );
        }

        card.append(left, right);
        card.addEventListener("click", () => {
          if (isDowned) return;
          if (isSelected) {
            selected = selected.filter((id) => id !== entry.unitId);
          } else if (selected.length < maxSize) {
            selected = [...selected, entry.unitId];
          }
          renderModal();
        });
        itemWrap.append(card);

        if (canCustomize) {
          const isExpanded = expandedUnitId === entry.unitId;
          const toggleBtn = btn(
            "ab-loadout-toggle",
            isExpanded ? "Hide Moves & Trinket ▲" : "Moves & Trinket ▼"
          );
          toggleBtn.addEventListener("click", () => {
            expandedUnitId = isExpanded ? null : entry.unitId;
            renderModal();
          });
          itemWrap.append(toggleBtn);

          if (isExpanded) {
            const panel = el("div", "ab-loadout-panel");

            // Ability pool picker (pick any 3 unlocked moves)
            panel.append(el("div", "ab-loadout-section-title", "Active Moves (Pick 3)"));
            const moveRow = el("div", "ab-pill-row");
            for (const poolEntry of pool) {
              const ab = config.pack.getAbility(poolEntry.id);
              const isUnlocked = unlockedSet.has(poolEntry.id);
              const isEquipped = curLoadout.includes(poolEntry.id);
              const pill = btn(
                `ab-pick-pill${isEquipped ? " ab-active" : ""}`,
                isUnlocked ? ab.name : `${ab.name} (Lv ${poolEntry.unlockLevel})`
              );
              pill.title = ab.description;
              pill.disabled = !isUnlocked;
              pill.addEventListener("click", () => {
                if (!isUnlocked) return;
                const tuple = rotateLoadoutTuple(curLoadout, poolEntry.id);
                if (!tuple) return;
                loadoutByUnit.set(entry.unitId, tuple);
                this.callbacks.onLoadoutChange?.(entry.unitId, tuple);
                noticeText = `${entry.name} equipped ${ab.name}.`;
                renderModal();
              });
              moveRow.append(pill);
            }
            panel.append(moveRow);

            // Field Trinket picker (1-tap reassignment across squad)
            if (unlockedTrinkets.length > 0) {
              panel.append(el("div", "ab-loadout-section-title", "Field Trinket (1 Slot)"));
              const trinketRow = el("div", "ab-pill-row");
              const nonePill = btn(`ab-pick-pill${curTrinketId === null ? " ab-active" : ""}`, "None");
              nonePill.addEventListener("click", () => {
                trinketByUnit.set(entry.unitId, null);
                this.callbacks.onTrinketEquip?.(entry.unitId, null);
                noticeText = null;
                renderModal();
              });
              trinketRow.append(nonePill);

              for (const tId of unlockedTrinkets) {
                const tDef = config.pack.getTrinket(tId);
                const wornHere = curTrinketId === tId;
                const pill = btn(
                  `ab-pick-pill${wornHere ? " ab-active" : ""}`,
                  tDef?.name ?? tId
                );
                pill.title = tDef?.description ?? tId;
                pill.addEventListener("click", () => {
                  const res = this.callbacks.onTrinketEquip?.(entry.unitId, tId);
                  for (const [otherId, otherTrinket] of trinketByUnit.entries()) {
                    if (otherId !== entry.unitId && otherTrinket === tId) {
                      trinketByUnit.set(otherId, null);
                    }
                  }
                  trinketByUnit.set(entry.unitId, tId);
                  if (res?.movedFromUnitId) {
                    const prevName = config.pack.book.units[res.movedFromUnitId]?.name ?? res.movedFromUnitId;
                    noticeText = `Moved ${tDef?.name ?? tId} from ${prevName}.`;
                  } else {
                    noticeText = `${entry.name} equipped ${tDef?.name ?? tId}.`;
                  }
                  renderModal();
                });
                trinketRow.append(pill);
              }
              panel.append(trinketRow);
            }

            itemWrap.append(panel);
          }
        }

        rosterGrid.append(itemWrap);
      }
      body.append(rosterGrid);

      const footer = el("div", "ab-modal-footer");
      const countLabel = el("span", "ab-round-badge", `${selected.length} / ${maxSize} Selected`);
      const startBtn = btn("ab-btn-primary", "Start Battle");
      startBtn.disabled = selected.length === 0;
      startBtn.addEventListener("click", () => {
        if (selected.length === 0) return;
        this.hideTeamSelect();
        this.callbacks.onTeamConfirm?.([...selected]);
      });

      footer.append(countLabel, startBtn);
      modal.append(header, body, footer);
      this.teamOverlay.append(modal);
    };

    renderModal();
    this.teamOverlay.classList.remove("ab-hidden");
  }

  public hideTeamSelect(): void {
    this.teamOverlay.classList.add("ab-hidden");
    this.teamOverlay.textContent = "";
  }

  public openSwapDrawer(state: BattleState, forced = false): void {
    if (this.disposed) return;
    this.currentState = state;
    this.allyTargetSlot = null;
    this.swapOpen = true;
    this.swapForced = forced;
    this.swapTitle.textContent = forced ? "Choose Next Companion" : "Swap Companion (Braced 50% DR)";
    this.swapCloseBtn.style.display = forced ? "none" : "";
    this.populateSwapDrawer(state);
    this.swapBackdrop.classList.remove("ab-hidden");
  }

  private openAllyTargetDrawer(state: BattleState, slot: AbilitySlot, abilityName: string): void {
    if (this.disposed) return;
    this.currentState = state;
    this.allyTargetSlot = slot;
    this.swapOpen = true;
    this.swapForced = false;
    this.swapTitle.textContent = `${abilityName} — Choose Ally`;
    this.swapCloseBtn.style.display = "";
    this.populateAllyTargetDrawer(state, slot);
    this.swapBackdrop.classList.remove("ab-hidden");
  }

  public closeSwapDrawer(): void {
    if (this.swapForced) return;
    this.swapOpen = false;
    this.allyTargetSlot = null;
    this.swapBackdrop.classList.add("ab-hidden");
  }

  public showVictory(state: BattleState, xpResults: readonly XpAwardResult[]): void {
    if (this.disposed) return;
    this.swapForced = false;
    this.closeSwapDrawer();
    this.hideTooltip();

    this.resultOverlay.textContent = "";
    const modal = el("div", "ab-modal");

    const header = el("div", "ab-modal-header");
    header.append(
      el("div", "ab-modal-kicker", state.bearingDuel ? "Formal Yield" : "Victory"),
      el("div", "ab-modal-title", state.encounterTitle)
    );

    const body = el("div", "ab-modal-body");
    const xpList = el("div", "ab-xp-list");

    for (const res of xpResults) {
      const unitState = state.player.units.find((u) => u.unitId === res.unitId);
      const unitName = unitState?.name ?? this.pack.getUnit(res.unitId).name;

      const row = el("div", "ab-xp-row");
      const top = el("div", "ab-xp-top");
      top.append(el("span", "ab-unit-name", unitName));

      const rightWrap = el("div", "");
      rightWrap.style.display = "flex";
      rightWrap.style.alignItems = "center";
      rightWrap.style.gap = "6px";
      rightWrap.append(el("span", "ab-unit-level", `+${res.xpGained} XP`));
      if (res.leveledUp) {
        rightWrap.append(
          el("span", "ab-levelup-chip", `Lv ${res.oldLevel} → Lv ${res.newLevel}`)
        );
      } else {
        rightWrap.append(el("span", "ab-round-badge", `Lv ${res.newLevel}`));
      }
      top.append(rightWrap);
      row.append(top);

      // XP bar
      const needed = xpToNextLevel(res.newLevel, this.pack.getLevelCap());
      const pct = needed > 0 ? Math.min(100, Math.round((res.newXp / needed) * 100)) : 100;
      const bar = el("div", "ab-xp-bar");
      const fill = el("div", "ab-xp-bar-fill");
      fill.style.width = `${pct}%`;
      bar.append(fill);
      row.append(bar);

      if (res.leveledUp) {
        const dHp = res.newStats.maxHp - res.oldStats.maxHp;
        const dPwr = res.newStats.power - res.oldStats.power;
        const dSpd = res.newStats.speed - res.oldStats.speed;
        row.append(
          el("div", "ab-stat-deltas", `Level Up! +${dHp} HP · +${dPwr} Power · +${dSpd} Speed`)
        );
      }

      if (res.unlockedAbilityIds && res.unlockedAbilityIds.length > 0) {
        for (const abId of res.unlockedAbilityIds) {
          const ab = this.pack.core.abilities[abId];
          if (ab) {
            row.append(
              el("div", "ab-move-unlock", `New Move Unlocked: ${ab.name} — ${ab.description}`)
            );
          }
        }
      }

      xpList.append(row);
    }

    body.append(xpList);

    const footer = el("div", "ab-modal-footer");
    const continueBtn = btn("ab-btn-primary", "Continue");
    continueBtn.addEventListener("click", () => {
      this.hideResultOverlay();
      this.callbacks.onVictoryContinue?.();
    });
    footer.append(continueBtn);

    modal.append(header, body, footer);
    this.resultOverlay.append(modal);
    this.resultOverlay.classList.remove("ab-hidden");
  }

  public showDefeat(state: BattleState): void {
    if (this.disposed) return;
    this.swapForced = false;
    this.closeSwapDrawer();
    this.hideTooltip();

    this.resultOverlay.textContent = "";
    const modal = el("div", "ab-modal");

    const header = el("div", "ab-modal-header");
    header.append(
      el("div", "ab-modal-kicker", "Defeat"),
      el("div", "ab-modal-title", state.encounterTitle)
    );

    // A Bearing duel fails forward: no Retry, the story carries the loss.
    const body = el("div", "ab-modal-body");
    body.append(
      el(
        "div",
        "",
        state.bearingDuel
          ? "Your squad can stand no longer. The Trial is decided; the tale goes on."
          : "Your squad has fallen. Retry this encounter from Turn 1 or continue on."
      )
    );

    const footer = el("div", "ab-modal-footer");
    const retryBtn = btn("ab-btn-secondary", "Retry Battle");
    retryBtn.addEventListener("click", () => {
      this.hideResultOverlay();
      this.callbacks.onDefeatRetry?.();
    });

    const continueBtn = btn("ab-btn-primary", "Continue");
    continueBtn.addEventListener("click", () => {
      this.hideResultOverlay();
      this.callbacks.onDefeatContinue?.();
    });

    if (state.bearingDuel) {
      footer.append(continueBtn);
    } else {
      footer.append(retryBtn, continueBtn);
    }
    modal.append(header, body, footer);
    this.resultOverlay.append(modal);
    this.resultOverlay.classList.remove("ab-hidden");
  }

  public hideResultOverlay(): void {
    this.resultOverlay.classList.add("ab-hidden");
    this.resultOverlay.textContent = "";
  }

  public setCameraMode(mode: CameraMode): void {
    this.cameraMode = mode;
    this.syncCameraButtons();
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    if (this.holdTimer) {
      clearTimeout(this.holdTimer);
      this.holdTimer = null;
    }
    if (this.backdropSwapTimer !== null) {
      clearTimeout(this.backdropSwapTimer);
      this.backdropSwapTimer = null;
    }
    for (const timer of this.calloutTimers) {
      clearTimeout(timer);
    }
    this.calloutTimers.clear();

    if (typeof window !== "undefined") {
      window.removeEventListener("keydown", this.onKeyDownBound);
    }

    this.root.remove();
  }

  // ── Private Rendering Helpers ────────────────────────────────────────────

  private renderWeatherPill(state: BattleState): void {
    if (!state.weather) {
      this.weatherPill.classList.add("ab-hidden");
      this.weatherPill.textContent = "";
      return;
    }
    const wDef = this.pack.core.weathers[state.weather.id];
    const displayName = this.pack.getWeatherDisplayName(state.weather.id) || state.weather.name;

    this.weatherPill.textContent = "";
    this.weatherPill.append(
      el("span", "", displayName),
      el("span", "ab-weather-turns", `${state.weather.roundsRemaining}r`)
    );
    this.weatherPill.title = wDef?.description ?? displayName;
    this.weatherPill.classList.remove("ab-hidden");
  }

  private renderUnitFrame(
    frame: HTMLDivElement,
    team: TeamState,
    isEnemy: boolean,
    bearingDuel = false
  ): void {
    const unit = team.units[team.activeIndex];
    frame.textContent = "";
    if (!unit) return;

    const header = el("div", "ab-unit-header");
    const nameWrap = el("div", "");
    nameWrap.style.display = "flex";
    nameWrap.style.alignItems = "center";
    nameWrap.style.gap = "5px";
    nameWrap.style.minWidth = "0";
    if (isEnemy) {
      nameWrap.style.flexDirection = "row-reverse";
    }
    nameWrap.append(el("span", "ab-unit-name", unit.name));
    if (unit.isBoss) {
      nameWrap.append(el("span", "ab-boss-tag", "Boss"));
    }
    const masteryRoman = formatMasteryRankBadge(unit.level, isEnemy);
    if (masteryRoman) {
      const masteryBadge = el("span", "ab-mastery-badge", masteryRoman);
      masteryBadge.title =
        formatMasteryRankSheetLine(getMasteryRankTier(unit.level)) ?? `Mastery Rank ${masteryRoman}`;
      nameWrap.append(masteryBadge);
    }

    header.append(nameWrap, el("span", "ab-unit-level", `Lv ${unit.level}`));

    const subrow = el("div", "ab-unit-subrow");
    const famTag = el("span", "ab-family-tag");
    const dot = el("span", "ab-family-dot");
    dot.style.backgroundColor = HUD_FAMILY_COLORS[unit.family] ?? "#d8a24c";
    famTag.append(dot, document.createTextNode(this.pack.getFamilyDisplayName(unit.family)));

    const pips = el("span", "ab-reserve-pips");
    team.units.forEach((member, idx) => {
      const pip = el(
        "span",
        `ab-pip${idx === team.activeIndex ? " ab-pip-active" : member.hp <= 0 ? " ab-pip-ko" : ""}`
      );
      pip.title = `${member.name} (${member.hp}/${member.maxHp} HP)`;
      pips.append(pip);
    });
    subrow.append(famTag, pips);

    const hpPct = unit.maxHp > 0 ? Math.max(0, Math.min(100, (unit.hp / unit.maxHp) * 100)) : 0;
    // Bearing duel: the enemy's HP pool is skinned as a pewter-and-gold "BEARING" bar.
    const hpTrack = el("div", `ab-hp-track${bearingDuel ? " ab-bearing-track" : ""}`);
    const hpFill = el(
      "div",
      bearingDuel
        ? "ab-hp-fill ab-bearing-fill"
        : `ab-hp-fill${hpPct <= 25 ? " ab-hp-low" : hpPct <= 55 ? " ab-hp-mid" : ""}`
    );
    hpFill.style.width = `${hpPct}%`;
    const hpText = el(
      "div",
      "ab-hp-text",
      unit.invulnerable
        ? "UNMOVED"
        : bearingDuel
          ? `BEARING ${unit.hp} / ${unit.maxHp}`
          : `${unit.hp} / ${unit.maxHp}`
    );
    hpTrack.append(hpFill, hpText);

    const statusRow = el("div", "ab-status-row");
    if (unit.pendingTelegraph) {
      const warn = el(
        "span",
        "ab-status-pill ab-status-telegraph",
        `⚠ Charging: ${unit.pendingTelegraph.label}`
      );
      warn.title = "Incoming next turn — Deflect, Swap-Brace, or Stun to counter!";
      statusRow.append(warn);
    }
    if (this.inspectMode && unit.trinketId) {
      const tDef = this.pack.getTrinket(unit.trinketId);
      const tPill = el(
        "span",
        "ab-status-pill ab-status-trinket",
        `${tDef?.name ?? unit.trinketId}: ${tDef?.shortEffect ?? ""}`
      );
      tPill.title = tDef?.description ?? unit.trinketId;
      statusRow.append(tPill);
    }
    for (const status of unit.statuses) {
      const sDef = this.pack.core.statuses[status.id];
      const pill = el(
        "span",
        `ab-status-pill ab-status-${sDef?.kind ?? "buff"}`,
        `${sDef?.name ?? status.id} ${status.duration}r`
      );
      pill.title = sDef?.description ?? status.id;
      statusRow.append(pill);
    }

    frame.append(header, subrow, hpTrack, statusRow);
  }

  private renderDock(state: BattleState, inputLocked: boolean): void {
    const legal = getLegalActions(state, "player", this.pack);
    const vms = buildAbilityButtonViewModels(state, this.pack, inputLocked);
    this.currentViewModels = vms;

    for (let i = 0; i < 3; i++) {
      const vm = vms[i]!;
      const button = this.abilityBtns[i]!;
      button.disabled = vm.disabled && !this.inspectMode;
      button.style.borderLeftColor = HUD_FAMILY_COLORS[vm.ability.family] ?? "#d8a24c";
      button.textContent = "";

      const top = el("div", "ab-action-top");
      top.append(
        el("span", "ab-action-name", vm.ability.name),
        el("span", "ab-hotkey", `[${vm.hotkey}]`)
      );

      const badges = el("div", "ab-action-badges");
      if (vm.stunned) {
        badges.append(el("span", "ab-badge ab-badge-stunned", "Stunned"));
      } else {
        if (vm.effectiveness === "strong") {
          badges.append(el("span", "ab-badge ab-badge-strong", "Strong ▲"));
        } else if (vm.effectiveness === "weak") {
          badges.append(el("span", "ab-badge ab-badge-weak", "Weak ▼"));
        }
        if (vm.cooldown > 0) {
          badges.append(el("span", "ab-badge ab-badge-cd", `CD ${vm.cooldown}`));
        }
        if (vm.accuracy < 100) {
          badges.append(el("span", "ab-badge ab-badge-acc", `${vm.accuracy}%`));
        }
        if (vm.conditionMet) {
          badges.append(el("span", "ab-badge ab-badge-bonus", "★ Bonus"));
        }
        if (badges.childNodes.length === 0) {
          badges.append(el("span", "", vm.familyName));
        }
      }

      button.append(top, badges);
    }

    // Swap button [4]
    const canSwap =
      !inputLocked &&
      (state.phase === "AWAITING_ACTION" || state.phase === "AWAITING_FORCED_SWAP") &&
      legal.legalSwapIndices.length > 0;
    this.swapBtn.disabled = !canSwap;
    this.swapBtn.textContent = "";
    const swapTop = el("div", "ab-action-top");
    swapTop.append(el("span", "ab-action-name", "Swap"), el("span", "ab-hotkey", "[4]"));
    const swapSub = el("div", "ab-action-badges");
    swapSub.append(
      el(
        "span",
        "",
        legal.legalSwapIndices.length > 0
          ? `${legal.legalSwapIndices.length} reserve${legal.legalSwapIndices.length === 1 ? "" : "s"} · 50% Guard`
          : "No reserves"
      )
    );
    this.swapBtn.append(swapTop, swapSub);

    // Universal Self-Heal button [H] (Field Draught — per-companion CD)
    const healVm = buildFieldDraughtViewModel(state, this.pack, inputLocked);
    this.healBtn.disabled = healVm.disabled;
    this.healBtn.textContent = "";
    const healTop = el("div", "ab-action-top");
    healTop.append(el("span", "ab-action-name", "Field Draught"), el("span", "ab-hotkey", "[H]"));
    const healBadges = el("div", "ab-action-badges");
    if (healVm.stunned) {
      healBadges.append(el("span", "ab-badge ab-badge-stunned", "Stunned"));
    } else if (healVm.cooldown > 0) {
      healBadges.append(el("span", "ab-badge ab-badge-cd", `CD ${healVm.cooldown}`));
    } else {
      healBadges.append(
        el("span", "ab-badge ab-badge-strong", `+${healVm.healAmount} HP (${healVm.healPctLabel}%)`)
      );
    }
    this.healBtn.append(healTop, healBadges);

    // Stunned / Pass Turn banner
    const showPass =
      !inputLocked && state.phase === "AWAITING_ACTION" && legal.canPass;
    if (showPass) {
      const active = getActiveUnit(state, "player");
      this.dockBannerText.textContent = legal.isStunned
        ? `${active.name} is stunned — Swap or Pass Turn`
        : "No abilities ready — Pass Turn";
      this.passBtn.disabled = false;
      this.dockBanner.classList.remove("ab-hidden");
    } else {
      this.dockBanner.classList.add("ab-hidden");
    }
  }

  private createAbilityButton(slot: AbilitySlot): HTMLButtonElement {
    const button = btn("ab-action-btn", "");

    button.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") {
        const vm = this.currentViewModels[slot];
        if (vm) this.showTooltip(vm);
      }
    });

    button.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse") {
        this.hideTooltip();
      }
    });

    button.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") return;
      this.clearHoldTimer();
      this.suppressClickSlot = null;
      this.holdTimer = setTimeout(() => {
        this.holdTimer = null;
        this.suppressClickSlot = slot;
        const vm = this.currentViewModels[slot];
        if (vm) this.showTooltip(vm);
      }, TOUCH_HOLD_MS);
    });

    const cancelHold = (): void => {
      this.clearHoldTimer();
    };
    button.addEventListener("pointerup", cancelHold);
    button.addEventListener("pointercancel", cancelHold);

    button.addEventListener("click", () => {
      if (this.suppressClickSlot === slot) {
        this.suppressClickSlot = null;
        return;
      }
      const vm = this.currentViewModels[slot];
      if (!vm) return;

      if (this.inspectMode) {
        this.showTooltip(vm);
        return;
      }
      if (vm.disabled || this.inputLocked) return;

      this.hideTooltip();
      this.triggerAbilitySlot(slot);
    });

    return button;
  }

  private triggerAbilitySlot(slot: AbilitySlot): void {
    const vm = this.currentViewModels[slot];
    if (!vm || vm.disabled || this.inputLocked || !this.currentState) return;
    if (vm.ability.targetAlly) {
      if (shouldOpenAllyPicker(this.currentState, vm.ability)) {
        this.openAllyTargetDrawer(this.currentState, slot, vm.ability.name);
        return;
      }
      this.callbacks.onAction?.({
        type: "ABILITY",
        abilityIndex: slot,
        allyTargetIndex: this.currentState.player.activeIndex
      });
      return;
    }
    this.callbacks.onAction?.({ type: "ABILITY", abilityIndex: slot });
  }

  private populateAllyTargetDrawer(state: BattleState, slot: AbilitySlot): void {
    this.swapList.textContent = "";
    state.player.units.forEach((unit: CombatantState, index: number) => {
      const isActive = index === state.player.activeIndex;
      const isKo = unit.hp <= 0;
      const card = btn("ab-swap-card", "");
      card.disabled = isKo || this.inputLocked;

      const left = el("div", "");
      left.append(el("div", "ab-unit-name", unit.name));
      const sub = el("div", "ab-unit-subrow");
      const fam = el("span", "ab-family-tag");
      const dot = el("span", "ab-family-dot");
      dot.style.backgroundColor = HUD_FAMILY_COLORS[unit.family] ?? "#d8a24c";
      fam.append(
        dot,
        document.createTextNode(
          `${this.pack.getFamilyDisplayName(unit.family)} · ${isActive ? "Active" : "Backline"}`
        )
      );
      sub.append(fam);
      left.append(sub);

      const right = el("div", "");
      right.style.textAlign = "right";
      if (isKo) {
        right.append(el("span", "ab-badge ab-badge-stunned", "KO"));
      } else {
        right.append(el("div", "ab-unit-level", `${unit.hp} / ${unit.maxHp} HP`));
      }

      card.append(left, right);
      card.addEventListener("click", () => {
        if (card.disabled) return;
        this.closeSwapDrawer();
        this.callbacks.onAction?.({
          type: "ABILITY",
          abilityIndex: slot,
          allyTargetIndex: index
        });
      });
      this.swapList.append(card);
    });
  }

  private populateSwapDrawer(state: BattleState): void {
    this.swapList.textContent = "";
    state.player.units.forEach((unit: CombatantState, index: number) => {
      const isActive = index === state.player.activeIndex;
      const isKo = unit.hp <= 0;
      const card = btn("ab-swap-card", "");
      card.disabled = isActive || isKo || this.inputLocked;

      const left = el("div", "");
      left.append(el("div", "ab-unit-name", unit.name));
      const sub = el("div", "ab-unit-subrow");
      const fam = el("span", "ab-family-tag");
      const dot = el("span", "ab-family-dot");
      dot.style.backgroundColor = HUD_FAMILY_COLORS[unit.family] ?? "#d8a24c";
      fam.append(dot, document.createTextNode(`${this.pack.getFamilyDisplayName(unit.family)} · Lv ${unit.level}`));
      sub.append(fam);
      left.append(sub);

      const right = el("div", "");
      right.style.textAlign = "right";
      if (isActive) {
        right.append(el("span", "ab-badge ab-badge-bonus", "Active"));
      } else if (isKo) {
        right.append(el("span", "ab-badge ab-badge-stunned", "KO"));
      } else {
        right.append(el("div", "ab-unit-level", `${unit.hp} / ${unit.maxHp} HP`));
      }

      card.append(left, right);
      card.addEventListener("click", () => {
        if (card.disabled) return;
        this.swapForced = false;
        this.closeSwapDrawer();
        this.callbacks.onAction?.({ type: "SWAP", targetIndex: index });
      });
      this.swapList.append(card);
    });
  }

  private showTooltip(vm: AbilityButtonViewModel): void {
    this.tooltipEl.textContent = "";

    const title = el("div", "ab-tooltip-title");
    title.append(
      el("span", "", vm.ability.name),
      el("span", "ab-unit-level", vm.familyName)
    );

    const meta = el("div", "ab-tooltip-meta");
    const bits: string[] = [
      `Hit ${vm.accuracy}%`,
      vm.ability.cooldown > 0 ? `CD ${vm.ability.cooldown}r` : "No CD"
    ];
    if (vm.ability.priority > 0) bits.push("Priority +1");
    if (vm.estimatedDamage > 0) bits.push(`Est. ~${vm.estimatedDamage} dmg`);
    if (vm.effectiveness === "strong") bits.push("Strong ▲ (+50%)");
    if (vm.effectiveness === "weak") bits.push("Weak ▼ (-33%)");
    if (vm.conditionMet) bits.push("★ Bonus Active");
    for (const bit of bits) {
      meta.append(el("span", "", bit));
    }

    const desc = el("div", "ab-tooltip-desc", vm.ability.description);

    this.tooltipEl.append(title, meta, desc);
    this.tooltipEl.classList.remove("ab-hidden");
  }

  private hideTooltip(): void {
    this.tooltipEl.classList.add("ab-hidden");
  }

  private renderLogBody(): void {
    this.logBody.textContent = "";
    for (const entry of this.logEntries) {
      this.logBody.append(el("div", `ab-log-row ab-tone-${entry.tone}`, entry.text));
    }
    this.logBody.scrollTop = this.logBody.scrollHeight;
  }

  private toggleLog(): void {
    this.setLogOpen(!this.logOpen);
  }

  private setLogOpen(open: boolean): void {
    this.logOpen = open;
    if (open) this.setSettingsOpen(false);
    this.logPopover.classList.toggle("ab-hidden", !open);
    this.logToggleBtn.classList.toggle("ab-active", open);
    if (open) {
      this.logBody.scrollTop = this.logBody.scrollHeight;
    }
  }

  private toggleSettings(): void {
    this.setSettingsOpen(!this.settingsOpen);
  }

  private setSettingsOpen(open: boolean): void {
    this.settingsOpen = open;
    if (open) this.setLogOpen(false);
    this.settingsPopover.classList.toggle("ab-hidden", !open);
    this.settingsToggleBtn.classList.toggle("ab-active", open);
  }

  private toggleInspectMode(): void {
    this.inspectMode = !this.inspectMode;
    this.inspectToggleBtn.classList.toggle("ab-active", this.inspectMode);
    if (!this.inspectMode) {
      this.hideTooltip();
    }
    if (this.currentState) {
      this.renderUnitFrame(this.playerFrame, this.currentState.player, false);
      this.renderUnitFrame(
        this.enemyFrame,
        this.currentState.enemy,
        true,
        this.currentState.bearingDuel
      );
      this.renderDock(this.currentState, this.inputLocked);
    }
  }

  private handleCameraSelect(mode: CameraMode): void {
    if (this.cameraMode === mode) return;
    this.cameraMode = mode;
    this.syncCameraButtons();
    this.callbacks.onCameraModeChange?.(mode);
  }

  private syncCameraButtons(): void {
    this.camGentleBtn.classList.toggle("ab-active", this.cameraMode === "gentle_pan");
    this.camStaticBtn.classList.toggle("ab-active", this.cameraMode === "static");
  }

  private handleKeyDown(e: KeyboardEvent): void {
    if (this.disposed) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    if (e.key === "Escape") {
      this.hideTooltip();
      if (this.logOpen) this.setLogOpen(false);
      if (this.settingsOpen) this.setSettingsOpen(false);
      if (this.swapOpen && !this.swapForced) this.closeSwapDrawer();
      return;
    }

    // Ignore combat hotkeys while modals or swap drawer are open
    if (
      this.inputLocked ||
      !this.currentState ||
      this.swapOpen ||
      !this.teamOverlay.classList.contains("ab-hidden") ||
      !this.resultOverlay.classList.contains("ab-hidden")
    ) {
      return;
    }

    if (e.key === "1" || e.key === "2" || e.key === "3") {
      const slot = (Number(e.key) - 1) as AbilitySlot;
      const vm = this.currentViewModels[slot];
      if (vm && !vm.disabled) {
        this.hideTooltip();
        this.triggerAbilitySlot(slot);
      }
      return;
    }

    if (e.key === "4") {
      if (!this.swapBtn.disabled) {
        this.hideTooltip();
        this.openSwapDrawer(this.currentState, false);
      }
      return;
    }

    if (e.key === "h" || e.key === "H") {
      if (!this.healBtn.disabled) {
        this.hideTooltip();
        this.callbacks.onAction?.({ type: "HEAL" });
      }
      return;
    }

    if (e.key === "p" || e.key === "P") {
      const legal = getLegalActions(this.currentState, "player", this.pack);
      if (this.currentState.phase === "AWAITING_ACTION" && legal.canPass) {
        this.hideTooltip();
        this.callbacks.onAction?.({ type: "PASS" });
      }
    }
  }

  private clearHoldTimer(): void {
    if (this.holdTimer) {
      clearTimeout(this.holdTimer);
      this.holdTimer = null;
    }
    if (this.backdropSwapTimer !== null) {
      clearTimeout(this.backdropSwapTimer);
      this.backdropSwapTimer = null;
    }
  }
}

export function createBattleHud(options: BattleHudOptions): BattleHudController {
  return new BattleHud(options);
}

// ── Tiny DOM builders ────────────────────────────────────────────────────────

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function btn(className: string, text: string, ariaLabel?: string): HTMLButtonElement {
  const node = document.createElement("button");
  node.type = "button";
  if (className) node.className = className;
  if (text) node.textContent = text;
  if (ariaLabel) node.setAttribute("aria-label", ariaLabel);
  return node;
}
