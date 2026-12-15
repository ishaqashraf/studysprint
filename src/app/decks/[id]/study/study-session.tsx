"use client";

import Link from "next/link";
import { useState } from "react";
import { answerCardAction } from "./actions";

type StudyCard = { id: string; front: string; back: string };
type Props = { cards: StudyCard[]; deckUrl: string };

const BUTTON =
  "rounded bg-blue-700 px-4 py-2 font-medium text-white disabled:opacity-60";

export function StudySession({ cards, deckUrl }: Props) {
  // Keep the first order we were given, so it cannot change during the session.
  const [order] = useState(cards);
  const [position, setPosition] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  if (position === order.length) return <Finished deckUrl={deckUrl} />;
  const card = order[position];

  async function answer(gotIt: boolean) {
    setSaving(true);
    setFailed(false);
    // The call itself rejects when the browser is offline.
    const saved = await answerCardAction(card.id, gotIt).catch(() => false);
    setSaving(false);

    if (!saved) {
      setFailed(true);
      return;
    }
    setFlipped(false);
    setPosition(position + 1);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-gray-600">
        Card {position + 1} of {order.length}
      </p>
      <div className="flex flex-col gap-4 rounded border border-gray-300 p-4 text-xl wrap-anywhere">
        <p className="font-medium">{card.front}</p>
        {flipped && <p className="border-t border-gray-300 pt-4">{card.back}</p>}
      </div>
      {flipped ? (
        <div className="flex gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className={BUTTON}
          >
            Missed it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className={BUTTON}
          >
            Got it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setFlipped(true)}
          className={`${BUTTON} self-start`}
        >
          Flip
        </button>
      )}
      <p aria-live="polite" className="text-red-700">
        {failed && "Could not save your answer. Please try again."}
      </p>
    </div>
  );
}

function Finished({ deckUrl }: { deckUrl: string }) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Session finished</h1>
      <div className="flex gap-2">
        {/* A full reload fetches the new boxes and shuffles again. */}
        <button
          type="button"
          onClick={() => window.location.reload()}
          className={BUTTON}
        >
          Study again
        </button>
        <Link href={deckUrl} className={BUTTON}>
          Back to deck
        </Link>
      </div>
    </div>
  );
}
