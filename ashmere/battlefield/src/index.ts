/**
 * Ashmere 2.5D Pet Battle Combat Module — Entrypoint (Milestone 6)
 *
 * Exposes `window.AshmereBattlefield` as an IIFE bundle at
 * `ashmere/assets/js/ashmere-battlefield.js`.
 */

import {
  createContentLoader,
  type ContentLoader,
  type ContentLoaderOptions,
  type ContentPack
} from "./data/index.js";
import {
  createDefaultCampaign,
  createStoryCampaign,
  ensureCampaign,
  equipTrinket as equipUnitTrinket,
  exportCampaignCode as encodeCampaignCode,
  getCampaignRosterRows,
  getDownedCount as countDownedCompanions,
  importCampaignCode as decodeCampaignCode,
  recruitCompanion as recruitUnitIntoCampaign,
  restCompendium as healCompendium,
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
  recruitCompanion(campaign: unknown, unitId: string, options?: RecruitCompanionOptions): boolean;
  setUnitLoadout(campaign: unknown, unitId: string, loadout: [string, string, string]): boolean;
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
      const target = campaign ?? readGlobalCampaign();
      if (!target || typeof target !== "object") return;
      const obj = target as CampaignState;
      const bookId = typeof obj.bookId === "string" ? obj.bookId : "ashmere";
      const pack = cachedPacks.get(bookId) ?? cachedPacks.get("ashmere");
      healCompendium(obj, pack);
    },
    createDefaultCampaign(bookId = "ashmere"): CampaignState {
      return createDefaultCampaign(cachedPacks.get(bookId), bookId);
    },
    createStoryCampaign(bookId = "ashmere"): CampaignState {
      return createStoryCampaign(cachedPacks.get(bookId), bookId);
    },
    recruitCompanion(campaign: unknown, unitId: string, options?: RecruitCompanionOptions): boolean {
      const target = campaign ?? readGlobalCampaign();
      if (!target || typeof target !== "object") return false;
      const obj = target as CampaignState;
      const bookId = typeof obj.bookId === "string" ? obj.bookId : "ashmere";
      const pack = cachedPacks.get(bookId) ?? cachedPacks.get("ashmere");
      return recruitUnitIntoCampaign(obj, unitId, pack, options);
    },
    setUnitLoadout(campaign: unknown, unitId: string, loadout: [string, string, string]): boolean {
      const target = campaign ?? readGlobalCampaign();
      if (!target || typeof target !== "object") return false;
      const obj = target as CampaignState;
      const bookId = typeof obj.bookId === "string" ? obj.bookId : "ashmere";
      const pack = cachedPacks.get(bookId) ?? cachedPacks.get("ashmere");
      if (!pack) return false;
      return updateUnitLoadout(obj, unitId, loadout, pack);
    },
    unlockTrinket(campaign: unknown, trinketId: string): boolean {
      const target = campaign ?? readGlobalCampaign();
      if (!target || typeof target !== "object") return false;
      return unlockCampaignTrinket(target as CampaignState, trinketId);
    },
    equipTrinket(
      campaign: unknown,
      unitId: string,
      trinketId: string | null
    ): { movedFromUnitId?: string } {
      const target = campaign ?? readGlobalCampaign();
      if (!target || typeof target !== "object") return {};
      return equipUnitTrinket(target as CampaignState, unitId, trinketId);
    },
    getPack(bookId = "ashmere"): ContentPack | undefined {
      return cachedPacks.get(bookId);
    },
    getDownedCount(campaign?: unknown): number {
      const target = campaign ?? readGlobalCampaign();
      if (!target || typeof target !== "object") return 0;
      return countDownedCompanions(target as CampaignState);
    },
    getRosterRows(campaign?: unknown): CampaignRosterRow[] {
      const target = campaign ?? readGlobalCampaign();
      if (!target || typeof target !== "object") return [];
      const obj = target as CampaignState;
      const bookId = typeof obj.bookId === "string" ? obj.bookId : "ashmere";
      const pack = cachedPacks.get(bookId) ?? cachedPacks.get("ashmere");
      return getCampaignRosterRows(obj, pack);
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
}
