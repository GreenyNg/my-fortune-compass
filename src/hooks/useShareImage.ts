import { useEffect, useState } from "react";
import { deliverImage, makeQuestionImage, type QuestionImageContent } from "../lib/shareImage";

/**
 * Prepares the share image in the background as soon as a question is showing, so the
 * share sheet opens instantly on tap (phones only allow sharing right after a tap).
 */
export function useShareImage(card: QuestionImageContent | null) {
  const [prepared, setPrepared] = useState<{ key: string; blob: Blob } | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const key = card ? JSON.stringify([card.question, card.category, card.turn, card.turnText]) : "";

  useEffect(() => {
    if (!card) return;
    let live = true;
    makeQuestionImage(card)
      .then((blob) => live && setPrepared({ key, blob }))
      .catch(() => undefined);
    return () => {
      live = false;
    };
    // `key` captures every field of `card` that affects the image.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    if (!message) return;
    const timeout = window.setTimeout(() => setMessage(""), 3000);
    return () => window.clearTimeout(timeout);
  }, [message]);

  async function share() {
    if (!card || busy) return;
    setBusy(true);
    try {
      const blob = prepared?.key === key ? prepared.blob : await makeQuestionImage(card);
      const result = await deliverImage(blob);
      if (result === "saved") setMessage("Image saved to your device.");
    } catch {
      setMessage("Couldn't make the image. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return { share, busy, message };
}
