/**
 * Ashmere 2.5D Pet Battle Combat Module — Battle Session & SugarCube Bridge (Milestone 6).
 *
 * Orchestrates:
 * - ContentPack loading
 * - Team Select (with Hard Mode 0-standing 1 HP auto-rally)
 * - BattleStage + BattleHud mounting and sequential TurnEvent[] playback
 * - Stunned auto-skip when active unit has no legal swaps
 * - Victory XP / level-up + Normal/Hard HP write-back + Engine.play(onWin)
 * - Defeat Retry Battle (clean Turn-1 restart) & Continue (HP write-back + Engine.play(onLose))
 * - One-shot `:passagestart` WebGL teardown for SugarCube navigation & Undo
 */

import type { ContentLoader, ContentPack } from "../data/index.js";
import {
  createBattle,
  getActiveUnit,
  getLegalActions,
  resolveRound,
  submitForcedSwap,
  type BattleAction,
  type BattleState,
  type CombatantState,
  type PlayerSquadMemberInput,
  type Side,
  type TurnEvent,
  type XpAwardResult
} from "../engine/index.js";
import { createBattleHud, type BattleHudController } from "../hud/index.js";
import {
  BattleStage,
  type BattleStageController,
  type CameraMode,
  type StageUnitSpec
} from "../stage/index.js";
import {
  applyBattleResultToCampaign,
  applyHardModeAutoRally,
  buildCompendiumRoster,
  buildPlayerSquadInputs,
  ensureCampaign,
  equipTrinket,
  setUnitLoadout
} from "./campaign.js";
import type {
  BattleStartOptions,
  CampaignState,
  JQueryLike,
  SugarCubeEngineLike,
  SugarCubeStateLike
} from "./types.js";

/** One-line HUD notice for an Ashen-exposure (`weathered`) battle. */
export const WEATHERED_NOTICE = "The Wyrm's Breath weighs on you — no Gilt-grain carried";

function resolveContainer(target: HTMLElement | string): HTMLElement {
  if (typeof target !== "string") {
    return target;
  }
  if (typeof document === "undefined") {
    throw new Error("Cannot resolve container selector without a DOM document.");
  }
  const el =
    document.getElementById(target.replace(/^#/, "")) ?? document.querySelector<HTMLElement>(target);
  if (!el) {
    throw new Error(`Battle container "${target}" not found in document.`);
  }
  return el;
}

function getGlobalSugarCubeState(): SugarCubeStateLike | undefined {
  const g = globalThis as unknown as {
    State?: SugarCubeStateLike;
    SugarCube?: { State?: SugarCubeStateLike };
  };
  return g.State ?? g.SugarCube?.State;
}

function getGlobalSugarCubeEngine(): SugarCubeEngineLike | undefined {
  const g = globalThis as unknown as {
    Engine?: SugarCubeEngineLike;
    SugarCube?: { Engine?: SugarCubeEngineLike };
  };
  return g.Engine ?? g.SugarCube?.Engine;
}

function getGlobalJQuery(): JQueryLike | undefined {
  const g = globalThis as unknown as { jQuery?: JQueryLike; $?: JQueryLike };
  return typeof g.jQuery === "function" ? g.jQuery : typeof g.$ === "function" ? g.$ : undefined;
}

function toStageUnitSpec(unit: CombatantState, pack?: ContentPack): StageUnitSpec {
  const def = pack?.getUnit(unit.unitId);
  return {
    side: unit.side,
    unitId: unit.unitId,
    name: unit.name,
    family: unit.family,
    sprite: unit.sprite,
    attackSprite: def?.attackSprite,
    castSprite: def?.castSprite,
    attackSheet: def?.attackSheet,
    scale: unit.scale,
    isBoss: unit.isBoss,
    hp: unit.hp,
    maxHp: unit.maxHp
  };
}

export interface BattleSession {
  readonly state: BattleState | null;
  readonly campaign: CampaignState;
  dispose(): void;
}

export async function startBattleSession(
  loader: ContentLoader,
  options: BattleStartOptions,
  onDisposed?: () => void
): Promise<BattleSession> {
  const bookId = options.bookId ?? "ashmere";
  const pack: ContentPack = await loader.loadContentPack(bookId);
  const encounter = pack.getEncounter(options.encounterId);
  const arena = pack.getArena(encounter.arenaId);
  if (options.container === undefined && !options.createHud) {
    throw new Error("Battle container is required when createHud is not provided.");
  }
  const container =
    options.container !== undefined
      ? resolveContainer(options.container)
      : (null as unknown as HTMLElement);

  // Resolve CampaignState from explicit option or SugarCube State.variables.campaign
  const scState = getGlobalSugarCubeState();
  let campaign: CampaignState;
  if (options.campaign) {
    campaign = ensureCampaign(options.campaign, pack, bookId);
  } else if (scState?.variables) {
    campaign = ensureCampaign(scState.variables.campaign, pack, bookId);
    scState.variables.campaign = campaign;
  } else {
    campaign = ensureCampaign(undefined, pack, bookId);
  }

  // Hard Mode anti-soft-lock: auto-rally to 1 HP if 0 companions are standing
  const autoRallied = applyHardModeAutoRally(campaign, pack);

  let disposed = false;
  let resolving = false;
  let state: BattleState | null = null;
  let lastXpResults: XpAwardResult[] = [];
  let preBattleSquadSnapshot: PlayerSquadMemberInput[] = [];
  let retryCount = 0;

  let hud: BattleHudController | null = null;
  let stage: BattleStageController | null = null;

  // Teardown hook (custom adapter or one-shot SugarCube `:passagestart` WebGL teardown)
  const jq = getGlobalJQuery();
  const passageStartHandler = () => {
    dispose();
  };
  let unregisterTeardown: (() => void) | null = null;
  if (options.registerTeardown) {
    unregisterTeardown = options.registerTeardown(() => dispose());
  } else if (jq && typeof document !== "undefined") {
    jq(document).one(":passagestart", passageStartHandler);
    unregisterTeardown = () => {
      jq(document).off(":passagestart", passageStartHandler);
    };
  }

  const navigate = (passageName: string | undefined, outcome: "victory" | "defeat") => {
    dispose();
    if (!passageName) return;
    if (options.onNavigate) {
      options.onNavigate(passageName, outcome);
      return;
    }
    const engine = getGlobalSugarCubeEngine();
    if (engine && typeof engine.play === "function") {
      engine.play(passageName);
    }
  };

  const resolveStageUnit = (side: Side, unitId: string): StageUnitSpec | undefined => {
    if (!state) return undefined;
    const team = side === "player" ? state.player : state.enemy;
    const unit = team.units.find((u) => u.unitId === unitId);
    return unit ? toStageUnitSpec(unit, pack) : undefined;
  };

  const syncStageReserves = () => {
    if (!state || !stage || !stage.setReserves) return;
    const playerReserves = state.player.units
      .filter((u, idx) => idx !== state!.player.activeIndex && u.hp > 0)
      .map((u) => toStageUnitSpec(u, pack));
    const enemyReserves = state.enemy.units
      .filter((u, idx) => idx !== state!.enemy.activeIndex && u.hp > 0)
      .map((u) => toStageUnitSpec(u, pack));
    stage.setReserves(playerReserves, enemyReserves);
  };

  const beginCombat = (squadInputs: PlayerSquadMemberInput[]) => {
    if (disposed || !hud || !stage) return;

    const baseSeed = options.seed !== undefined ? options.seed + retryCount : (Date.now() ^ (retryCount * 2654435761)) >>> 0;
    state = createBattle(pack, {
      encounterId: options.encounterId,
      playerSquad: squadInputs.map((m) => ({ ...m })),
      seed: baseSeed,
      startHpPct: options.startHpPct,
      startWeather: options.startWeather,
      weathered: options.weathered,
      startObjectivesBroken: options.startObjectivesBroken
    });
    lastXpResults = [];

    const activePlayer = getActiveUnit(state, "player");
    const activeEnemy = getActiveUnit(state, "enemy");

    stage.setUnits(toStageUnitSpec(activePlayer, pack), toStageUnitSpec(activeEnemy, pack));
    syncStageReserves();
    stage.setWeather(state.weather?.id ?? null);

    hud.hideTeamSelect();
    hud.hideResultOverlay();
    hud.clearLog();
    if (state.weathered) {
      hud.appendLogEntry?.({ round: 1, text: WEATHERED_NOTICE, tone: "weather" });
    }
    if (state.objectiveCount > 0 && state.objectivesBroken > 0) {
      const leadIn = options.encounterId.startsWith("book4:")
        ? "Pell drives the first lock home before you've drawn breath"
        : options.encounterId.startsWith("book3:")
          ? "Seren rings the Frost-Bell under their chosen name"
          : "Pip steps away from the rite";
      hud.appendLogEntry?.({
        round: 1,
        text: `${leadIn} — ${state.objectiveLabel}: ${state.objectivesBroken} / ${state.objectiveCount}.`,
        tone: "system"
      });
    }
    // Book 4 lantern pin: the Lamplighter's lanterns are ready.
    if (options.encounterId === "book4:tension-locks-lanterns") {
      hud.appendLogEntry?.({
        round: 1,
        text: "The Lamplighter's lanterns are lit along the chain — they'll pin the Anchor-Wrought once.",
        tone: "system"
      });
    }
    hud.renderBattle(state, false);
  };

  const processTurnResult = async (events: readonly TurnEvent[]) => {
    if (disposed || !state || !hud || !stage) return;

    hud.appendLogEvents(events, state.round);
    await stage.playEvents(events, {
      resolveUnit: resolveStageUnit,
      beatMs: options.beatMs,
      bearingDuel: state.bearingDuel
    });

    if (disposed || !state || !hud) return;
    syncStageReserves();

    if (state.phase === "FINISHED") {
      const endEvent = events.find((e) => e.type === "BATTLE_END");
      lastXpResults = endEvent && endEvent.type === "BATTLE_END" ? [...endEvent.xpResults] : [];
      hud.renderBattle(state, true);

      if (state.winner === "player") {
        applyBattleResultToCampaign(campaign, state, lastXpResults, pack);
        hud.showVictory(state, lastXpResults);
      } else {
        // Defer defeat HP write-back until Continue so Retry restarts cleanly from Turn 1
        hud.showDefeat(state);
      }
      return;
    }

    hud.renderBattle(state, false);

    // If active player unit is stunned with NO legal swaps, auto-skip the round
    if (state.phase === "AWAITING_ACTION") {
      const legal = getLegalActions(state, "player", pack);
      if (legal.autoSkip) {
        // Say why the foe is about to move again before the skipped turn plays out.
        hud.showCallout({ side: "player", text: "STUNNED · TURN LOST", kind: "status" });
        await new Promise((resolve) => setTimeout(resolve, (options.beatMs ?? 550) * 2));
        await handlePlayerAction(undefined);
      }
    }
  };

  const handlePlayerAction = async (action: BattleAction | undefined) => {
    if (disposed || resolving || !state || !hud || !stage) return;
    if (state.phase === "FINISHED") return;

    resolving = true;
    hud.renderBattle(state, true);

    try {
      let events: TurnEvent[];
      if (state.phase === "AWAITING_FORCED_SWAP") {
        if (!action || action.type !== "SWAP") {
          resolving = false;
          hud.renderBattle(state, false);
          return;
        }
        const res = submitForcedSwap(state, action.targetIndex);
        events = res.events;
      } else {
        const res = resolveRound(state, pack, action);
        events = res.events;
      }

      resolving = false;
      await processTurnResult(events);
    } catch (err) {
      resolving = false;
      if (!disposed && state && hud) {
        hud.renderBattle(state, false);
      }
      console.error("[AshmereBattlefield] Error resolving battle turn:", err);
    }
  };

  const openTeamSelect = () => {
    if (disposed || !hud) return;
    const roster = buildCompendiumRoster(campaign, pack);
    hud.showTeamSelect({
      encounter,
      roster,
      lastSquadIds: campaign.lastSquadIds,
      unlockedTrinkets: campaign.unlockedTrinkets ?? [],
      hardMode: campaign.hardMode,
      autoRallied,
      maxSquadSize: 3,
      pack
    });
  };

  const hudFactory = options.createHud ?? createBattleHud;
  hud = hudFactory({
    container,
    pack,
    cameraMode: campaign.cameraMode,
    callbacks: {
      onTeamConfirm: (selectedUnitIds: string[]) => {
        if (disposed) return;
        campaign.lastSquadIds = [...selectedUnitIds];
        preBattleSquadSnapshot = buildPlayerSquadInputs(campaign, selectedUnitIds, pack);
        beginCombat(preBattleSquadSnapshot);
      },
      onLoadoutChange: (unitId: string, loadout: [string, string, string]) => {
        if (disposed) return;
        setUnitLoadout(campaign, unitId, loadout, pack);
      },
      onTrinketEquip: (unitId: string, trinketId: string | null) => {
        if (disposed) return {};
        return equipTrinket(campaign, unitId, trinketId);
      },
      onAction: (action: BattleAction) => {
        void handlePlayerAction(action);
      },
      onCameraModeChange: (mode: CameraMode) => {
        if (disposed) return;
        campaign.cameraMode = mode;
        stage?.setCameraMode(mode);
        hud?.setCameraMode(mode);
      },
      onVictoryContinue: () => {
        if (disposed) return;
        navigate(options.onWin, "victory");
      },
      onDefeatRetry: () => {
        if (disposed || resolving) return;
        retryCount += 1;
        hud?.hideResultOverlay();
        openTeamSelect();
      },
      onDefeatContinue: () => {
        if (disposed) return;
        if (state) {
          applyBattleResultToCampaign(campaign, state, [], pack);
        }
        navigate(options.onLose, "defeat");
      }
    }
  });

  if (arena.backdrop) {
    hud.setArenaBackdrop?.(arena.backdrop);
  }

  const stageFactory =
    options.createStage ?? ((stageOpts) => new BattleStage(stageOpts));

  stage = stageFactory({
    container: hud.getStageContainer(),
    arenaId: encounter.arenaId,
    arenaBackdropUrl: arena.backdrop,
    arenaForegroundUrl: arena.foregroundLayer,
    phaseBackdrops: arena.phaseBackdrops,
    weatherBackdrops: arena.weatherBackdrops,
    cameraMode: campaign.cameraMode,
    onCallout: (callout) => {
      if (!disposed) {
        hud?.showCallout(callout);
      }
    },
    onEvent: (event) => {
      if (!disposed) {
        hud?.handleLiveEvent?.(event);
      }
    },
    onBackdropChange: (url) => {
      if (!disposed) {
        hud?.setArenaBackdrop?.(url);
      }
    },
    onParallaxChange: (offsetX) => {
      if (!disposed) {
        hud?.setBackdropParallax?.(offsetX);
      }
    }
  });

  openTeamSelect();

  function dispose(): void {
    if (disposed) return;
    disposed = true;

    if (unregisterTeardown) {
      const cleanup = unregisterTeardown;
      unregisterTeardown = null;
      cleanup();
    }

    if (stage) {
      stage.cancelPlayback();
      stage.dispose();
      stage = null;
    }

    if (hud) {
      hud.dispose();
      hud = null;
    }

    onDisposed?.();
  }

  return {
    get state() {
      return state;
    },
    campaign,
    dispose
  };
}
