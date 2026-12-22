/**
 * Ashmere 2.5D Pet Battle Combat Module — Entrypoint (Milestone 6)
 *
 * Exposes `window.AshmereBattlefield` as an IIFE bundle at
 * `ashmere/assets/js/ashmere-battlefield.js`.
 */

import { watchSceneArt } from "./hud/sceneArt.js";
import {
  createContentLoader,
  type ContentLoader,
  type ContentLoaderOptions,
  type ContentPack
} from "./data/index.js";
import {
  createBook2FreshStartCampaign,
  createBook3FreshStartCampaign,
  createBook4FreshStartCampaign,
  createBook5FreshStartCampaign,
  createDefaultCampaign,
  createStoryCampaign,
  ensureCampaign,
  equipTrinket as equipUnitTrinket,
  exportCampaignCode as encodeCampaignCode,
  getCampaignRosterRows,
  getDownedCount as countDownedCompanions,
  importCampaignCode as decodeCampaignCode,
  prepareBook3CarryOverCampaign as transitionBook3CarryOver,
  recruitCompanion as recruitUnitIntoCampaign,
  restCompendium as healCompendium,
  rotateUnitLoadout as rotateCampaignUnitLoadout,
  setUnitLoadout as updateUnitLoadout,
  startBattleSession,
  unlockTrinket as unlockCampaignTrinket,
  type BattleSession,
  type BattleStartOptions,
  type CampaignRosterRow,
  type CampaignState,
  type RecruitCompanionOptions,
  type SugarCubeStateLike
} from "./bridge/index.js";

export * from "./data/index.js";
export * from "./engine/index.js";
export * from "./stage/index.js";
export * from "./hud/index.js";
export * from "./bridge/index.js";

export interface AshmereBattlefieldAPI {
  readonly version: string;
  start(options: BattleStartOptions): Promise<void>;
  destroy(): void;
  preload(bookId?: string): Promise<void>;
  exportCampaignCode(campaign?: unknown): string;
  importCampaignCode(code: string): CampaignState;
  restCompendium(campaign?: unknown): void;
  createDefaultCampaign(bookId?: string): CampaignState;
  createStoryCampaign(bookId?: string): CampaignState;
  createBook2FreshStartCampaign(): CampaignState;
  createBook3FreshStartCampaign(): CampaignState;
  createBook4FreshStartCampaign(): CampaignState;
  createBook5FreshStartCampaign(): CampaignState;
  prepareBook3CarryOverCampaign(campaign: unknown): CampaignState;
  recruitCompanion(campaign: unknown, unitId: string, options?: RecruitCompanionOptions): boolean;
  setUnitLoadout(campaign: unknown, unitId: string, loadout: [string, string, string]): boolean;
  rotateUnitLoadout(campaign: unknown, unitId: string, abilityId: string): boolean;
  unlockTrinket(campaign: unknown, trinketId: string): boolean;
  equipTrinket(campaign: unknown, unitId: string, trinketId: string | null): { movedFromUnitId?: string };
  getPack(bookId?: string): ContentPack | undefined;
  getDownedCount(campaign?: unknown): number;
  getRosterRows(campaign?: unknown): CampaignRosterRow[];
}

export const VERSION = "0.7.0-v2";

function readGlobalCampaign(): unknown {
  const g = globalThis as unknown as {
    State?: SugarCubeStateLike;
    SugarCube?: { State?: SugarCubeStateLike };
  };
  const scState = g.State ?? g.SugarCube?.State;
  return scState?.variables?.campaign;
}

export function createBattlefieldAPI(loaderOptions?: ContentLoaderOptions): AshmereBattlefieldAPI {
  const loader: ContentLoader = createContentLoader(loaderOptions);
  const cachedPacks = new Map<string, ContentPack>();
  let activeSession: BattleSession | null = null;

  function destroy(): void {
    if (activeSession) {
      const session = activeSession;
      activeSession = null;
      session.dispose();
    }
  }

  const resolveCampaignContext = (
    campaign?: unknown
  ): { state: CampaignState; pack: ContentPack | undefined } | null => {
    const target = campaign ?? readGlobalCampaign();
    if (!target || typeof target !== "object") return null;
    const state = target as CampaignState;
    const bookId = typeof state.bookId === "string" ? state.bookId : "ashmere";
    const pack = cachedPacks.get(bookId) ?? cachedPacks.get("ashmere");
    return { state, pack };
  };

  return {
    version: VERSION,
    async start(options: BattleStartOptions): Promise<void> {
      destroy();
      const bookId = options.bookId ?? "ashmere";
      const pack = await loader.loadContentPack(bookId);
      cachedPacks.set(bookId, pack);

      const session = await startBattleSession(loader, options, () => {
        if (activeSession === session) {
          activeSession = null;
        }
      });
      activeSession = session;
    },
    destroy,
    async preload(bookId = "ashmere"): Promise<void> {
      const pack = await loader.preload(bookId);
      cachedPacks.set(bookId, pack);
    },
    exportCampaignCode(campaign?: unknown): string {
      const target = campaign ?? readGlobalCampaign();
      const pack = cachedPacks.get("ashmere");
      const normalized = ensureCampaign(target, pack, "ashmere");
      return encodeCampaignCode(normalized);
    },
    importCampaignCode(code: string): CampaignState {
      return decodeCampaignCode(code);
    },
    restCompendium(campaign?: unknown): void {
      const ctx = resolveCampaignContext(campaign);
      if (ctx) healCompendium(ctx.state, ctx.pack);
    },
    createDefaultCampaign(bookId = "ashmere"): CampaignState {
      return createDefaultCampaign(cachedPacks.get(bookId), bookId);
    },
    createStoryCampaign(bookId = "ashmere"): CampaignState {
      return createStoryCampaign(cachedPacks.get(bookId), bookId);
    },
    createBook2FreshStartCampaign(): CampaignState {
      return createBook2FreshStartCampaign(cachedPacks.get("book2"));
    },
    createBook3FreshStartCampaign(): CampaignState {
      return createBook3FreshStartCampaign(cachedPacks.get("book3"));
    },
    createBook4FreshStartCampaign(): CampaignState {
      return createBook4FreshStartCampaign(cachedPacks.get("book4"));
    },
    createBook5FreshStartCampaign(): CampaignState {
      return createBook5FreshStartCampaign(cachedPacks.get("book5"));
    },
    prepareBook3CarryOverCampaign(campaign: unknown): CampaignState {
      const ctx = resolveCampaignContext(campaign);
      if (!ctx) return createBook3FreshStartCampaign(cachedPacks.get("book3"));
      return transitionBook3CarryOver(ctx.state, cachedPacks.get("book3"));
    },
    recruitCompanion(campaign: unknown, unitId: string, options?: RecruitCompanionOptions): boolean {
      const ctx = resolveCampaignContext(campaign);
      return ctx ? recruitUnitIntoCampaign(ctx.state, unitId, ctx.pack, options) : false;
    },
    setUnitLoadout(campaign: unknown, unitId: string, loadout: [string, string, string]): boolean {
      const ctx = resolveCampaignContext(campaign);
      return ctx && ctx.pack ? updateUnitLoadout(ctx.state, unitId, loadout, ctx.pack) : false;
    },
    rotateUnitLoadout(campaign: unknown, unitId: string, abilityId: string): boolean {
      const ctx = resolveCampaignContext(campaign);
      return ctx && ctx.pack ? rotateCampaignUnitLoadout(ctx.state, unitId, abilityId, ctx.pack) : false;
    },
    unlockTrinket(campaign: unknown, trinketId: string): boolean {
      const ctx = resolveCampaignContext(campaign);
      return ctx ? unlockCampaignTrinket(ctx.state, trinketId) : false;
    },
    equipTrinket(
      campaign: unknown,
      unitId: string,
      trinketId: string | null
    ): { movedFromUnitId?: string } {
      const ctx = resolveCampaignContext(campaign);
      return ctx ? equipUnitTrinket(ctx.state, unitId, trinketId) : {};
    },
    getPack(bookId = "ashmere"): ContentPack | undefined {
      return cachedPacks.get(bookId);
    },
    getDownedCount(campaign?: unknown): number {
      const ctx = resolveCampaignContext(campaign);
      return ctx ? countDownedCompanions(ctx.state) : 0;
    },
    getRosterRows(campaign?: unknown): CampaignRosterRow[] {
      const ctx = resolveCampaignContext(campaign);
      return ctx ? getCampaignRosterRows(ctx.state, ctx.pack) : [];
    }
  };
}

export const AshmereBattlefield: AshmereBattlefieldAPI = createBattlefieldAPI();

declare global {
  interface Window {
    AshmereBattlefield?: AshmereBattlefieldAPI;
  }
}

if (typeof window !== "undefined") {
  window.AshmereBattlefield = AshmereBattlefield;
  watchSceneArt();
}
