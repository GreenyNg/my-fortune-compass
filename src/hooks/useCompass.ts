import { useEffect, useRef, useState } from "react";
import { config } from "../config";
import { categories } from "../data/categories";
import { questionById } from "../data/questions";
import type { Names, Question, Sea, Settings, Turn } from "../data/types";
import { drawQuestion, pickTurn } from "../lib/deck";
import { loadSettings, saveSettings } from "../lib/storage";

/** idle: bottle bobs. swell: bottle sinks. arrive: new bottle drifts in. uncork: cork pops, scroll rises. */
export type ScenePhase = "idle" | "swell" | "arrive" | "uncork";

/**
 * All game state and behaviour lives here, so components stay presentational.
 * The draw sequence is a small timeline: swell → arrive → uncork → reveal → idle.
 */
export function useCompass() {
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [question, setQuestion] = useState<Question | null>(null);
  const [turn, setTurn] = useState<Turn>(0);
  const [phase, setPhase] = useState<ScenePhase>("idle");
  const [revealed, setRevealed] = useState(false);
  const [bottleOpen, setBottleOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const deck = useRef<string[]>([]);
  const lastSolo = useRef<0 | 1>(1);
  const timers = useRef<number[]>([]);

  useEffect(() => saveSettings(settings), [settings]);
  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  const labels: Names = [
    settings.names[0].trim() || config.defaultNames[0],
    settings.names[1].trim() || config.defaultNames[1],
  ];
  const seaName =
    settings.sea === "all" ? "All seas" : (categories.find((c) => c.id === settings.sea)?.name ?? "All seas");
  const categoryName = question ? categories.find((c) => c.id === question.category)?.name : undefined;
  const turnText = turn === "both" ? "For both of you" : `For ${labels[turn]}`;
  const starred = question ? settings.favourites.includes(question.id) : false;

  function present(next: Question) {
    const picked = pickTurn(lastSolo.current);
    lastSolo.current = picked.lastSolo;
    setQuestion(next);
    setTurn(picked.turn);
    setFlipped(false);
  }

  function draw() {
    if (phase !== "idle") return;
    const { sink, uncork, reveal, settle } = config.timing;
    setRevealed(false);
    setPhase("swell");
    timers.current.push(
      window.setTimeout(() => {
        const drawn = drawQuestion(deck.current, settings.sea, question?.id);
        deck.current = drawn.deck;
        present(drawn.question);
        setBottleOpen(false);
        setPhase("arrive");
      }, sink),
      window.setTimeout(() => {
        setPhase("uncork");
        setBottleOpen(true);
      }, uncork),
      window.setTimeout(() => setRevealed(true), reveal),
      window.setTimeout(() => setPhase("idle"), settle),
    );
  }

  function chooseSea(sea: Sea) {
    deck.current = [];
    setSettings((s) => ({ ...s, sea }));
  }

  function toggleStar(id: string | undefined = question?.id) {
    if (!id) return;
    setSettings((s) => ({
      ...s,
      favourites: s.favourites.includes(id) ? s.favourites.filter((x) => x !== id) : [...s.favourites, id],
    }));
  }

  /** Bring a starred question back onto the table without replaying the sea animation. */
  function open(id: string) {
    const found = questionById.get(id);
    if (!found) return;
    present(found);
    setRevealed(true);
  }

  function setName(index: 0 | 1, value: string) {
    setSettings((s) => ({
      ...s,
      names: index === 0 ? [value, s.names[1]] : [s.names[0], value],
    }));
  }

  return {
    names: settings.names,
    labels,
    favourites: settings.favourites,
    sea: settings.sea,
    seaName,
    question,
    categoryName,
    turn,
    turnText,
    phase,
    revealed,
    bottleOpen,
    flipped,
    starred,
    draw,
    chooseSea,
    toggleStar,
    open,
    setName,
    toggleFlip: () => setFlipped((f) => !f),
  };
}

export type Compass = ReturnType<typeof useCompass>;
