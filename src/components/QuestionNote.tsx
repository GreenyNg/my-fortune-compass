import sealArt from "../assets/scene/seal.webp";
import type { Question, Turn } from "../data/types";
import { TurnNeedle } from "./TurnNeedle";

export function QuestionNote({
  question,
  categoryName,
  turn,
  turnText,
  flipped,
}: {
  question: Question;
  categoryName?: string;
  turn: Turn;
  turnText: string;
  flipped: boolean;
}) {
  return (
    <section key={question.id} className={`note ${flipped ? "note-flipped" : ""}`} aria-live="polite">
      <img src={sealArt} alt="" className="note-seal" draggable={false} />
      <div className="turn-cue">
        <TurnNeedle turn={turn} />
        <p className="turn-text">{turnText}</p>
      </div>
      <p className="note-category">{categoryName}</p>
      <h2 className="note-question">{question.text}</h2>
    </section>
  );
}
