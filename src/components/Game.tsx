import { useState } from "react";
import { Compass as CompassIcon, RotateCw, Star } from "lucide-react";
import type { Compass } from "../hooks/useCompass";
import { BrandCompass } from "./BrandCompass";
import { MenuSheet } from "./MenuSheet";
import { QuestionNote } from "./QuestionNote";
import { SeaScene } from "./SeaScene";

export function Game({ compass, onHome }: { compass: Compass; onHome: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { question, phase } = compass;
  const busy = phase !== "idle";

  return (
    <div className="game">
      <header className="game-header">
        <button type="button" className="brand-button" onClick={onHome} aria-label="Back to the start">
          <BrandCompass size={32} />
          <span>The Fortune Compass</span>
        </button>
        <button type="button" className="btn btn-outline" onClick={() => setMenuOpen(true)} aria-haspopup="dialog">
          <CompassIcon size={15} />
          <span className="truncate">{compass.seaName}</span>
          {compass.favourites.length > 0 && (
            <span className="count" aria-label={`${compass.favourites.length} starred`}>
              {compass.favourites.length}
            </span>
          )}
        </button>
      </header>

      <SeaScene phase={phase} open={compass.bottleOpen} onDraw={compass.draw} showInvitation={!question} />

      {question && compass.revealed && (
        <QuestionNote
          question={question}
          categoryName={compass.categoryName}
          turn={compass.turn}
          turnText={compass.turnText}
          flipped={compass.flipped}
        />
      )}

      <div className="controls">
        <button type="button" className="btn btn-primary btn-lg" onClick={compass.draw} disabled={busy}>
          <CompassIcon size={17} /> {question ? "Next Bottle" : "Draw a Bottle"}
        </button>
        {question && (
          <>
            <button
              type="button"
              className={`btn btn-ghost btn-icon btn-lg star ${compass.starred ? "star-on" : ""}`}
              aria-pressed={compass.starred}
              aria-label={compass.starred ? "Remove star from this question" : "Star this question"}
              onClick={() => compass.toggleStar()}
            >
              <Star size={19} fill={compass.starred ? "currentColor" : "none"} />
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-icon btn-lg"
              aria-pressed={compass.flipped}
              aria-label="Turn the note around for the person across the table"
              onClick={compass.toggleFlip}
            >
              <RotateCw size={18} />
            </button>
          </>
        )}
      </div>

      <MenuSheet compass={compass} open={menuOpen} onClose={() => setMenuOpen(false)} />
    </div>
  );
}
