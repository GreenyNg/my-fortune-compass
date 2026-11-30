import type { CSSProperties } from "react";
import type { Turn } from "../data/types";

/** A small compass whose needle swings and settles each time a note arrives. */
export function TurnNeedle({ turn }: { turn: Turn }) {
  const end = turn === "both" ? 90 : turn === 0 ? 25 : -25;
  return (
    <svg
      className="turn-needle"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      style={{ "--needle-end": `${end}deg` } as CSSProperties}
    >
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.2" />
      <g>
        <path d="M24 7 28 24H20L24 7Z" fill="currentColor" />
        <path d="M24 41 20 24h8l-4 17Z" stroke="currentColor" strokeWidth="1.2" />
      </g>
      <circle cx="24" cy="24" r="2" fill="var(--background)" stroke="currentColor" />
    </svg>
  );
}
