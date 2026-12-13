/**
 * Ashmere 2.5D Pet Battle Combat Module — Runtime Data Pack Loader
 *
 * Fetches `assets/data/core.json` and `assets/data/<bookId>.json` at runtime
 * with in-memory session caching and in-flight request deduplication.
 */

import {
  CANONICAL_FAMILY_NAMES,
  type AbilityDef,
  type ArenaDef,
  type BookData,
  type ContentPack,
  type CoreData,
  type EncounterDef,
  type FamilyId,
  type StatusDef,
  type TrinketDef,
  type UnitDef,
  type WeatherDef
} from "./types.js";

export type FetchLike = (input: string) => Promise<{
  ok: boolean;
  status: number;
  statusText: string;
  json(): Promise<unknown>;
}>;

export interface ContentLoaderOptions {
  /** Base path for data packs (default: `"assets/data"`). */
  baseUrl?: string;
  /** Custom fetch implementation for testing or non-browser environments. */
  fetchImpl?: FetchLike;
}

export interface ContentLoader {
  loadCore(): Promise<CoreData>;
  loadBook(bookId: string): Promise<BookData>;
  loadContentPack(bookId: string): Promise<ContentPack>;
  preload(bookId?: string): Promise<ContentPack>;
  clearCache(): void;
  getCachedBookIds(): string[];
}

export class DataLoadError extends Error {
  readonly url: string;
  readonly status?: number;

  constructor(message: string, url: string, status?: number) {
    super(message);
    this.name = "DataLoadError";
    this.url = url;
    this.status = status;
  }
}

const BOOK_ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/i;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function assertCoreShape(data: unknown, url: string): CoreData {
  if (!isPlainObject(data)) {
    throw new DataLoadError("core.json root must be a JSON object.", url);
  }
  if (data.schemaVersion !== 1) {
    throw new DataLoadError(
      `core.json unsupported schemaVersion: ${String(data.schemaVersion)} (expected 1).`,
      url
    );
  }
  if (!isPlainObject(data.weathers) || !isPlainObject(data.statuses) || !isPlainObject(data.abilities)) {
    throw new DataLoadError("core.json is missing required weathers, statuses, or abilities tables.", url);
  }
  return data as unknown as CoreData;
}

function assertBookShape(data: unknown, expectedBookId: string, url: string): BookData {
  if (!isPlainObject(data)) {
    throw new DataLoadError(`${expectedBookId}.json root must be a JSON object.`, url);
  }
  if (data.schemaVersion !== 1) {
    throw new DataLoadError(
      `${expectedBookId}.json unsupported schemaVersion: ${String(data.schemaVersion)} (expected 1).`,
      url
    );
  }
  if (data.bookId !== expectedBookId) {
    throw new DataLoadError(
      `${expectedBookId}.json bookId "${String(data.bookId)}" does not match requested "${expectedBookId}".`,
      url
    );
  }
  if (!isPlainObject(data.arenas) || !isPlainObject(data.units) || !isPlainObject(data.encounters)) {
    throw new DataLoadError(
      `${expectedBookId}.json is missing required arenas, units, or encounters tables.`,
      url
    );
  }
  return data as unknown as BookData;
}

/**
 * Extracts the `<bookId>` prefix from a scoped ID such as `"ashmere:refinery-skirmish"`.
 * Returns `null` if the ID has no valid book prefix.
 */
export function extractBookId(scopedId: string): string | null {
  const colonIndex = scopedId.indexOf(":");
  if (colonIndex <= 0) {
    return null;
  }
  const bookId = scopedId.slice(0, colonIndex).trim();
  return BOOK_ID_PATTERN.test(bookId) ? bookId : null;
}

/**
 * Wraps loaded `CoreData` and `BookData` into a `ContentPack` with typed
 * lookup and display-name helpers.
 */
export function createContentPack(core: CoreData, book: BookData): ContentPack {
  return {
    core,
    book,
    getUnit(unitId: string): UnitDef {
      const unit = book.units[unitId];
      if (!unit) {
        throw new Error(`Unit "${unitId}" not found in book "${book.bookId}".`);
      }
      return unit;
    },
    getAbility(abilityId: string): AbilityDef {
      const ability = core.abilities[abilityId];
      if (!ability) {
        throw new Error(`Ability "${abilityId}" not found in core.json.`);
      }
      return ability;
    },
    getStatus(statusId: string): StatusDef {
      const status = core.statuses[statusId];
      if (!status) {
        throw new Error(`Status "${statusId}" not found in core.json.`);
      }
      return status;
    },
    getWeather(weatherId: string): WeatherDef {
      const weather = core.weathers[weatherId];
      if (!weather) {
        throw new Error(`Weather "${weatherId}" not found in core.json.`);
      }
      return weather;
    },
    getArena(arenaId: string): ArenaDef {
      const arena = book.arenas[arenaId];
      if (!arena) {
        throw new Error(`Arena "${arenaId}" not found in book "${book.bookId}".`);
      }
      return arena;
    },
    getEncounter(encounterId: string): EncounterDef {
      const encounter = book.encounters[encounterId];
      if (!encounter) {
        throw new Error(`Encounter "${encounterId}" not found in book "${book.bookId}".`);
      }
      return encounter;
    },
    getTrinket(trinketId: string): TrinketDef | undefined {
      return book.trinkets?.[trinketId];
    },
    getLevelCap(): number {
      return typeof book.levelCap === "number" && book.levelCap >= 1 ? Math.floor(book.levelCap) : 25;
    },
    getWeatherDisplayName(weatherId: string): string {
      return book.weatherDisplayNames?.[weatherId] ?? core.weathers[weatherId]?.name ?? weatherId;
    },
    getFamilyDisplayName(family: FamilyId): string {
      return book.familyDisplayNames?.[family] ?? CANONICAL_FAMILY_NAMES[family];
    }
  };
}

/**
 * Creates a content loader with an isolated in-memory session cache.
 */
export function createContentLoader(options: ContentLoaderOptions = {}): ContentLoader {
  const baseUrl = (options.baseUrl ?? "assets/data").replace(/\/+$/, "");

  let corePromise: Promise<CoreData> | null = null;
  const bookPromises = new Map<string, Promise<BookData>>();
  const packPromises = new Map<string, Promise<ContentPack>>();

  function resolveFetch(): FetchLike {
    const fn = options.fetchImpl ?? (globalThis.fetch as FetchLike | undefined);
    if (typeof fn !== "function") {
      throw new Error("No fetch implementation available for AshmereBattlefield data loader.");
    }
    return fn;
  }

  async function fetchJson(url: string): Promise<unknown> {
    const fetchFn = resolveFetch();
    let response;
    try {
      response = await fetchFn(url);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      throw new DataLoadError(`Network error fetching "${url}": ${message}`, url);
    }

    if (!response.ok) {
      throw new DataLoadError(
        `Failed to fetch "${url}": HTTP ${response.status} ${response.statusText}`.trim(),
        url,
        response.status
      );
    }

    try {
      return await response.json();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      throw new DataLoadError(`Invalid JSON in "${url}": ${message}`, url);
    }
  }

  async function loadCore(): Promise<CoreData> {
    if (!corePromise) {
      const url = `${baseUrl}/core.json`;
      corePromise = fetchJson(url)
        .then((raw) => assertCoreShape(raw, url))
        .catch((err) => {
          corePromise = null;
          throw err;
        });
    }
    return corePromise;
  }

  async function loadBook(bookId: string): Promise<BookData> {
    const trimmed = bookId.trim();
    if (!BOOK_ID_PATTERN.test(trimmed)) {
      throw new DataLoadError(`Invalid bookId "${bookId}".`, `${baseUrl}/${bookId}.json`);
    }

    let pending = bookPromises.get(trimmed);
    if (!pending) {
      const url = `${baseUrl}/${trimmed}.json`;
      pending = fetchJson(url)
        .then((raw) => assertBookShape(raw, trimmed, url))
        .catch((err) => {
          bookPromises.delete(trimmed);
          packPromises.delete(trimmed);
          throw err;
        });
      bookPromises.set(trimmed, pending);
    }
    return pending;
  }

  function loadContentPack(bookId: string): Promise<ContentPack> {
    const trimmed = bookId.trim();
    let pending = packPromises.get(trimmed);
    if (!pending) {
      pending = Promise.all([loadCore(), loadBook(trimmed)])
        .then(([core, book]) => createContentPack(core, book))
        .catch((err) => {
          packPromises.delete(trimmed);
          throw err;
        });
      packPromises.set(trimmed, pending);
    }
    return pending;
  }

  return {
    loadCore,
    loadBook,
    loadContentPack,
    preload(bookId = "ashmere"): Promise<ContentPack> {
      return loadContentPack(bookId);
    },
    clearCache(): void {
      corePromise = null;
      bookPromises.clear();
      packPromises.clear();
    },
    getCachedBookIds(): string[] {
      return Array.from(bookPromises.keys());
    }
  };
}

const defaultLoader = createContentLoader();

export function loadCore(): Promise<CoreData> {
  return defaultLoader.loadCore();
}

export function loadBook(bookId: string): Promise<BookData> {
  return defaultLoader.loadBook(bookId);
}

export function loadContentPack(bookId: string): Promise<ContentPack> {
  return defaultLoader.loadContentPack(bookId);
}

export function preloadData(bookId = "ashmere"): Promise<ContentPack> {
  return defaultLoader.preload(bookId);
}

export function clearDataCache(): void {
  defaultLoader.clearCache();
}
