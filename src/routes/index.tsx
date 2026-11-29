import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Anchor, ArrowRight, Compass, RotateCw, Star, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { SeaScene, type ScenePhase } from "@/components/SeaScene";
import captainArt from "@/assets/captain-coastal-hero.png";
import sealArt from "@/assets/scene/seal.webp";
import {
  categories,
  createInitialMemory,
  defaultParticipantNames,
  drawNextQuestion,
  questions,
  shuffleQuestionIds,
  type CategoryId,
  type ParticipantNames,
  type Question,
} from "@/lib/fortune-compass";

export const Route = createFileRoute("/")({
  component: FortuneCompass,
  head: () => ({
    meta: [
      { title: "The Fortune Compass — A Little Voyage Together" },
      {
        name: "description",
        content:
          "A message in a bottle, a question worth talking about, and a little adventure shared together.",
      },
      { property: "og:title", content: "The Fortune Compass — A Little Voyage Together" },
      {
        property: "og:description",
        content: "A message in a bottle and a little adventure shared together.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

type Sea = CategoryId | "all";
type Turn = 0 | 1 | "both";

const STORAGE_KEY = "fortune-compass-date-v2";
const LEGACY_KEY = "fortune-compass-voyage-v1";
const introduction = createInitialMemory().introduction;
const questionsById = new Map(questions.map((question) => [question.id, question]));

function buildDeck(sea: Sea): string[] {
  return shuffleQuestionIds().filter(
    (id) => sea === "all" || questionsById.get(id)?.category === sea,
  );
}

function FortuneCompass() {
  const [started, setStarted] = useState(false);
  const [names, setNames] = useState<ParticipantNames>([...defaultParticipantNames]);
  const [favourites, setFavourites] = useState<string[]>([]);
  const [sea, setSea] = useState<Sea>("all");
  const [ready, setReady] = useState(false);
  const [question, setQuestion] = useState<Question | null>(null);
  const [turn, setTurn] = useState<Turn>(0);
  const [phase, setPhase] = useState<ScenePhase>("idle");
  const [flipped, setFlipped] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [bottleOpen, setBottleOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const deck = useRef<string[]>([]);
  const lastSolo = useRef<0 | 1>(1);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY) ?? window.localStorage.getItem(LEGACY_KEY);
      if (raw) {
        const data = JSON.parse(raw) as { names?: unknown; favourites?: unknown; sea?: unknown };
        if (
          Array.isArray(data.names) &&
          data.names.length === 2 &&
          data.names.every((name) => typeof name === "string")
        ) {
          setNames([data.names[0], data.names[1]]);
        }
        if (Array.isArray(data.favourites)) {
          setFavourites(
            data.favourites.filter(
              (id): id is string => typeof id === "string" && questionsById.has(id),
            ),
          );
        }
        if (data.sea === "all" || categories.some((category) => category.id === data.sea)) {
          setSea(data.sea as Sea);
        }
      }
    } catch {
      // Unreadable saved data: start fresh.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ names, favourites, sea }));
    } catch {
      // Storage unavailable (private mode, full): the game still works.
    }
  }, [names, favourites, sea, ready]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const label = (index: 0 | 1) => names[index].trim() || defaultParticipantNames[index];
  const seaName =
    sea === "all" ? "All seas" : (categories.find((category) => category.id === sea)?.name ?? "All seas");
  const categoryName = question
    ? categories.find((category) => category.id === question.category)?.name
    : undefined;

  function pickTurn(): Turn {
    if (Math.random() < 0.2) return "both";
    const next: 0 | 1 = lastSolo.current === 0 ? 1 : 0;
    lastSolo.current = next;
    return next;
  }

  function showQuestion(next: Question) {
    setQuestion(next);
    setTurn(pickTurn());
    setFlipped(false);
  }

  function draw() {
    if (phase !== "idle") return;
    setRevealed(false);
    setPhase("swell");
    timers.current.push(
      window.setTimeout(() => {
        if (deck.current.length === 0) deck.current = buildDeck(sea);
        const drawn = drawNextQuestion(deck.current, question?.id ?? "");
        deck.current = drawn.remainingQuestionIds;
        showQuestion(drawn.question);
        setBottleOpen(false);
        setPhase("arrive");
      }, 650),
      window.setTimeout(() => {
        setPhase("uncork");
        setBottleOpen(true);
      }, 1650),
      window.setTimeout(() => setRevealed(true), 2050),
      window.setTimeout(() => setPhase("idle"), 2700),
    );
  }

  function chooseSea(next: Sea) {
    setSea(next);
    deck.current = [];
    setMenuOpen(false);
  }

  function toggleStar() {
    if (!question) return;
    setFavourites((previous) =>
      previous.includes(question.id)
        ? previous.filter((id) => id !== question.id)
        : [...previous, question.id],
    );
  }

  function openStarred(id: string) {
    const found = questionsById.get(id);
    if (!found) return;
    showQuestion(found);
    setRevealed(true);
    setMenuOpen(false);
  }

  const starred = question ? favourites.includes(question.id) : false;
  const turnText = turn === "both" ? "For both of you" : `For ${label(turn)}`;

  if (!started) {
    return (
      <Welcome
        names={[label(0), label(1)]}
        onBegin={() => setStarted(true)}
      />
    );
  }

  return (
    <div className="min-h-svh overflow-x-hidden bg-background text-foreground">
      <main className="mx-auto flex min-h-svh w-full max-w-[760px] flex-col px-4 pb-10 pt-4 sm:px-6">
        <header className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setStarted(false)}
            className="flex min-w-0 items-center gap-2.5 text-left"
            aria-label="Back to the start"
          >
            <BrandCompass size={32} />
            <span className="truncate font-display text-lg text-ink">The Fortune Compass</span>
          </button>
          <Button
            variant="outline"
            size="sm"
            className="paper-action shrink-0"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
          >
            <Compass size={15} />
            <span className="max-w-[9rem] truncate">{seaName}</span>
            {favourites.length > 0 && (
              <span className="tab-count" aria-label={`${favourites.length} starred`}>
                {favourites.length}
              </span>
            )}
          </Button>
        </header>

        <SeaScene phase={phase} open={bottleOpen} onDraw={draw} showInvitation={!question} />

        {question && revealed && (
          <section
            key={question.id}
            className={`question-paper date-paper ${flipped ? "paper-flipped" : ""}`}
            aria-live="polite"
          >
            <img src={sealArt} alt="" className="paper-seal" draggable={false} />
            <div className="turn-cue">
              <TurnNeedle turn={turn} />
              <p className="turn-text">{turnText}</p>
            </div>
            <p className="paper-category">{categoryName}</p>
            <h2 className="mx-auto mt-3 max-w-[540px] text-balance text-center font-display text-[28px] leading-[1.16] text-ink sm:text-[36px]">
              {question.text}
            </h2>
          </section>
        )}

        <div className="mt-6 flex items-center justify-center gap-2">
          <Button
            className="voyage-primary h-12 px-7 text-[15px]"
            onClick={draw}
            disabled={phase !== "idle"}
          >
            <Compass size={17} /> {question ? "Next Bottle" : "Draw a Bottle"}
          </Button>
          {question && (
            <>
              <Button
                variant="ghost"
                size="icon"
                className={`favourite-button h-12 w-12 ${starred ? "favourite-active" : ""}`}
                aria-pressed={starred}
                aria-label={starred ? "Remove star from this question" : "Star this question"}
                onClick={toggleStar}
              >
                <Star size={19} fill={starred ? "currentColor" : "none"} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 text-muted-foreground"
                aria-pressed={flipped}
                aria-label="Turn the note around for the person across the table"
                onClick={() => setFlipped((value) => !value)}
              >
                <RotateCw size={18} />
              </Button>
            </>
          )}
        </div>
      </main>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent
          side="bottom"
          className="mx-auto max-h-[85svh] max-w-[640px] overflow-y-auto rounded-t-lg bg-background px-5 pb-8"
        >
          <SheetHeader>
            <SheetTitle className="font-display text-2xl text-ink">The Compass</SheetTitle>
            <SheetDescription>
              Pick a sea, look back at your starred questions, or rename the sailors.
            </SheetDescription>
          </SheetHeader>

          <h3 className="field-label mt-5">Choose a sea</h3>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            <Button
              variant="ghost"
              size="sm"
              aria-pressed={sea === "all"}
              onClick={() => chooseSea("all")}
              className={`category-quick ${sea === "all" ? "category-quick-active" : ""}`}
            >
              All seas
            </Button>
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="ghost"
                size="sm"
                aria-pressed={sea === category.id}
                onClick={() => chooseSea(category.id)}
                className={`category-quick ${sea === category.id ? "category-quick-active" : ""}`}
              >
                {category.name}
              </Button>
            ))}
          </div>

          <h3 className="field-label mt-6">Starred questions</h3>
          {favourites.length === 0 ? (
            <p className="mt-2 text-sm text-muted-foreground">
              Tap the star on a question worth coming back to.
            </p>
          ) : (
            <ul className="mt-2 border-t border-border">
              {favourites.map((id) => {
                const item = questionsById.get(id);
                if (!item) return null;
                return (
                  <li key={id} className="flex items-center gap-2 border-b border-border py-3">
                    <button
                      type="button"
                      onClick={() => openStarred(id)}
                      className="min-w-0 flex-1 text-left font-display text-lg leading-snug text-ink hover:text-sea"
                    >
                      {item.text}
                    </button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 text-muted-foreground"
                      aria-label={`Remove “${item.text}” from starred`}
                      onClick={() => setFavourites((previous) => previous.filter((x) => x !== id))}
                    >
                      <X size={16} />
                    </Button>
                  </li>
                );
              })}
            </ul>
          )}

          <h3 className="field-label mt-6">The sailors</h3>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {([0, 1] as const).map((index) => (
              <div key={index}>
                <label className="sr-only" htmlFor={`sailor-${index}`}>
                  Sailor {index + 1}
                </label>
                <input
                  id={`sailor-${index}`}
                  className="answer-input"
                  maxLength={48}
                  value={names[index]}
                  onChange={(event) =>
                    setNames((previous) =>
                      index === 0 ? [event.target.value, previous[1]] : [previous[0], event.target.value],
                    )
                  }
                />
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">Everything stays on this device.</p>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function TurnNeedle({ turn }: { turn: Turn }) {
  const end = turn === "both" ? 90 : turn === 0 ? 25 : -25;
  return (
    <svg
      className="turn-needle"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      style={{ "--needle-end": `${end}deg` } as React.CSSProperties}
    >
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.2" />
      <g>
        <path d="M24 7 28 24H20L24 7Z" fill="currentColor" />
        <path d="M24 41 20 24h8l-4 17Z" stroke="currentColor" strokeWidth="1.2" />
      </g>
      <circle cx="24" cy="24" r="2" fill="var(--color-background)" stroke="currentColor" />
    </svg>
  );
}

function BrandCompass({ size = 43 }: { size?: number }) {
  return (
    <span className="brand-compass" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" />
        <circle cx="24" cy="24" r="15.5" />
        <path d="M24 5v38M5 24h38M24 9 28 24 24 39 20 24 24 9Zm0 15 10-10M24 24 14 34" />
        <circle cx="24" cy="24" r="2.2" />
        <path d="m24 1.8 1.5 4.5h-3L24 1.8ZM46.2 24l-4.5 1.5v-3l4.5 1.5ZM24 46.2l-1.5-4.5h3L24 46.2ZM1.8 24l4.5-1.5v3L1.8 24Z" />
      </svg>
    </span>
  );
}

function Welcome({ names, onBegin }: { names: [string, string]; onBegin: () => void }) {
  return (
    <div className="welcome-shell min-h-screen">
      <header className="welcome-header mx-auto flex w-full max-w-[1480px] items-center px-5 py-4 sm:px-9 sm:py-5">
        <div className="flex items-center gap-3">
          <BrandCompass />
          <span className="font-display text-xl leading-[0.92] text-ink sm:text-[24px]">
            The Fortune <span className="block">Compass</span>
          </span>
        </div>
      </header>
      <main className="welcome-main mx-auto grid w-full max-w-[1480px] grid-cols-1 items-center gap-7 px-5 pb-12 sm:px-9 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:px-12 lg:pb-14">
        <section className="order-2 max-w-[530px] py-2 lg:order-1 lg:py-0">
          <h1 className="font-display text-[53px] leading-[0.98] text-ink sm:text-[68px] lg:text-[76px]">
            The Fortune<br />Compass
          </h1>
          <div className="my-5 flex items-center gap-3 text-antique">
            <span className="h-px w-12 bg-antique/55" />
            <BrandCompass size={24} />
            <span className="h-px w-12 bg-antique/55" />
          </div>
          <p className="max-w-[450px] text-base leading-[1.85] text-muted-foreground sm:text-[17px]">
            {introduction}
          </p>
          <Button onClick={onBegin} className="voyage-primary mt-7 h-12 px-7 text-[15px]">
            <Compass size={18} /> Begin the Voyage <ArrowRight size={16} />
          </Button>
        </section>

        <figure className="welcome-portrait order-1 min-w-0 lg:order-2">
          <img
            src={captainArt}
            alt="A sea captain on sunlit green coastal lawns, with a sailing ship and the open ocean beyond"
            className="h-full min-h-[265px] w-full rounded-md object-cover sm:min-h-[390px] lg:min-h-[520px]"
          />
          <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-sm bg-background/90 px-3 py-1.5 font-display text-sm italic text-ink backdrop-blur-sm sm:bottom-4 sm:left-4 sm:text-[15px]">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
            Somewhere between the green fields and the sea
          </figcaption>
        </figure>
      </main>
      <footer className="welcome-footer mx-auto flex w-full max-w-[1480px] items-center justify-between gap-3 border-t border-border/70 px-5 py-4 text-xs text-muted-foreground sm:px-9 lg:px-12">
        <span>One phone on the table. One question at a time.</span>
        <span className="inline-flex items-center gap-2 font-display text-sm italic text-sea">
          <Anchor size={13} /> {names[0]} & {names[1]}
        </span>
      </footer>
    </div>
  );
}
