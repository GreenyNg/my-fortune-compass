import { config } from "../config";
import { questionById, questions } from "../data/questions";
import type { Question, Sea, Turn } from "../data/types";

/** Fisher–Yates shuffle that returns a new array. */
export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    const a = copy[i] as T;
    copy[i] = copy[j] as T;
    copy[j] = a;
  }
  return copy;
}

/** A shuffled list of question ids for one sea (or all of them). */
export function buildDeck(sea: Sea): string[] {
  const pool = sea === "all" ? questions : questions.filter((q) => q.category === sea);
  return shuffle(pool.map((q) => q.id));
}

/**
 * Take the next question off the deck, rebuilding it when empty.
 * Never repeats the previous question back to back.
 */
export function drawQuestion(
  deck: string[],
  sea: Sea,
  previousId?: string,
): { question: Question; deck: string[] } {
  let ids = deck.length > 0 ? [...deck] : buildDeck(sea);
  if (ids.length > 1 && ids[0] === previousId) {
    ids = [ids[1] as string, ids[0] as string, ...ids.slice(2)];
  }
  const [firstId, ...rest] = ids;
  const question = questionById.get(firstId ?? "") ?? (questions[0] as Question);
  return { question, deck: rest };
}

/** Alternate between the two sailors, with an occasional "both of you". */
export function pickTurn(lastSolo: 0 | 1, random: () => number = Math.random): { turn: Turn; lastSolo: 0 | 1 } {
  if (random() < config.bothChance) return { turn: "both", lastSolo };
  const next: 0 | 1 = lastSolo === 0 ? 1 : 0;
  return { turn: next, lastSolo: next };
}
