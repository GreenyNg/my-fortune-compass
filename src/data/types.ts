export type CategoryId =
  | "unknown"
  | "beyond-horizon"
  | "hearts-compass"
  | "captains-log"
  | "faith-providence"
  | "open-waters"
  | "strange-seas"
  | "building-life";

/** "all" means shuffle every collection together. */
export type Sea = CategoryId | "all";

/** Who a question is for: sailor 0, sailor 1, or both. */
export type Turn = 0 | 1 | "both";

export type Names = [string, string];

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export interface Question {
  id: string;
  category: CategoryId;
  text: string;
}

/** Everything saved on the device. */
export interface Settings {
  names: Names;
  favourites: string[];
  sea: Sea;
}
