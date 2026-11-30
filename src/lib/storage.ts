import { config } from "../config";
import { categories } from "../data/categories";
import { questionById } from "../data/questions";
import type { Sea, Settings } from "../data/types";

export function defaultSettings(): Settings {
  return { names: [...config.defaultNames], favourites: [], sea: "all" };
}

/** Read saved settings, ignoring anything missing or malformed. */
export function loadSettings(): Settings {
  const settings = defaultSettings();
  try {
    const raw = window.localStorage.getItem(config.storageKey);
    if (!raw) return settings;
    const data = JSON.parse(raw) as Partial<Record<keyof Settings, unknown>>;
    const { names, favourites, sea } = data;
    if (Array.isArray(names) && names.length === 2 && names.every((n) => typeof n === "string")) {
      settings.names = [names[0] as string, names[1] as string];
    }
    if (Array.isArray(favourites)) {
      settings.favourites = favourites.filter((id): id is string => typeof id === "string" && questionById.has(id));
    }
    if (sea === "all" || categories.some((c) => c.id === sea)) {
      settings.sea = sea as Sea;
    }
  } catch {
    // Unreadable saved data: start fresh.
  }
  return settings;
}

export function saveSettings(settings: Settings): void {
  try {
    window.localStorage.setItem(config.storageKey, JSON.stringify(settings));
  } catch {
    // Storage unavailable (private mode, full): the game still works.
  }
}
