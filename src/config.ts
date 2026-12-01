import type { Names } from "./data/types";

/**
 * The personalisation layer. Nothing else in the app hardcodes names or copy,
 * so another pair can reuse the project by changing this file (or the in-app menu).
 */
export const config = {
  defaultNames: ["Fortunate Fortune", "Forevergreen"] as Names,
  introduction:
    "Every voyage begins somewhere. Somewhere between the green fields and the open sea, a little conversation became a memorable beginning.",
  /** Chance that a note is "for both of you". */
  bothChance: 0.2,
  siteName: "The Fortune Compass",
  /** Shown at the bottom of shared images so the other person can find the game. */
  siteUrl: "https://my-fortune-compass.vercel.app",
  storageKey: "fortune-compass:v1",
  /** Milliseconds from the tap: bottle sinks, new bottle uncorks, note appears, scene settles. */
  timing: { sink: 650, uncork: 1650, reveal: 2050, settle: 2700 },
};
