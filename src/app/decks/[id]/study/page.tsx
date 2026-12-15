import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BACK_LINK, PAGE } from "@/app/styles";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { sessionOrder } from "@/lib/leitner";
import { StudySession } from "./study-session";

export default async function StudyPage({
  params,
}: PageProps<"/decks/[id]/study">) {
  // Every visit starts a new session with the cards' current boxes.
  await connection();
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = sessionOrder(await listCards(deck.id));
  const deckUrl = `/decks/${deck.id}`;

  return (
    <main className={PAGE}>
      <Link href={deckUrl} className={BACK_LINK}>
        {deck.name}
      </Link>
      {cards.length === 0 ? (
        <p className="text-xl font-semibold">Add a card first</p>
      ) : (
        <StudySession cards={cards} deckUrl={deckUrl} />
      )}
    </main>
  );
}
