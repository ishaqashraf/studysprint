import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { listCards } from "@/lib/cards";
import { getDeck } from "@/lib/decks";
import { CardForm } from "./card-form";

export default async function DeckPage({ params }: PageProps<"/decks/[id]">) {
  // Load the deck on every visit, so new cards and boxes always show.
  await connection();
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const cards = await listCards(deck.id);

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 p-4">
      <Link href="/" className="text-blue-700 underline">
        All decks
      </Link>
      <h1 className="text-2xl font-bold wrap-anywhere">{deck.name}</h1>
      <Link
        href={`/decks/${deck.id}/study`}
        className="self-start rounded bg-blue-700 px-4 py-2 font-medium text-white"
      >
        Study
      </Link>
      <CardForm deckId={deck.id} />
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Cards</h2>
        {cards.length === 0 ? (
          <p>No cards yet. Add your first one.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex flex-col gap-1 rounded border border-gray-300 px-3 py-2 wrap-anywhere"
              >
                <p className="font-medium">{card.front}</p>
                <p>{card.back}</p>
                <p className="text-sm text-gray-600">Box {card.box}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
