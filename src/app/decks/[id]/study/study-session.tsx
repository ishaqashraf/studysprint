"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { PAGE_TITLE, PRIMARY_BUTTON, SECONDARY_BUTTON } from "@/app/styles";
import { answerCardAction } from "./actions";
import { FlipCard } from "./flip-card";

type StudyCard = { id: string; front: string; back: string };
type Props = { cards: StudyCard[]; deckUrl: string };

const BIG = "min-h-14 w-full text-lg";

// How long the card takes to turn over. Matches duration-500 in flip-card.tsx.
const FLIP_MS = 500;

export function StudySession({ cards, deckUrl }: Props) {
  // Keep the first order we were given, so it cannot change during the session.
  const [order] = useState(cards);
  const [position, setPosition] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);
  const flippedAt = useRef(0);

  if (position === order.length) return <Finished deckUrl={deckUrl} />;
  const card = order[position];

  function flip() {
    flippedAt.current = Date.now();
    setFlipped(true);
  }

  async function answer(gotIt: boolean) {
    // The answer buttons appear where "Flip" was, so a double click on "Flip"
    // would answer the card by accident. Ignore clicks while it is turning.
    if (Date.now() - flippedAt.current < FLIP_MS) return;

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
      <p className="text-center text-muted">
        Card {position + 1} of {order.length}
      </p>
      {/* The key gives each card a fresh start, so it never flips backwards. */}
      <FlipCard
        key={card.id}
        front={card.front}
        back={card.back}
        flipped={flipped}
      />
      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(false)}
            className={`${SECONDARY_BUTTON} ${BIG}`}
          >
            Missed it
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => answer(true)}
            className={`${PRIMARY_BUTTON} ${BIG}`}
          >
            Got it
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={flip}
          className={`${PRIMARY_BUTTON} ${BIG}`}
        >
          Flip
        </button>
      )}
      <p aria-live="polite" className="text-center text-danger">
        {failed && "Could not save your answer. Please try again."}
      </p>
    </div>
  );
}

function Finished({ deckUrl }: { deckUrl: string }) {
  return (
    <div className="flex flex-col gap-8 py-12 text-center">
      <h1 className={PAGE_TITLE}>Session finished</h1>
      <div className="grid grid-cols-2 gap-3">
        {/* A full reload fetches the new boxes and shuffles again. */}
        <button
          type="button"
          onClick={() => window.location.reload()}
          className={`${PRIMARY_BUTTON} ${BIG}`}
        >
          Study again
        </button>
        <Link href={deckUrl} className={`${SECONDARY_BUTTON} ${BIG}`}>
          Back to deck
        </Link>
      </div>
    </div>
  );
}
