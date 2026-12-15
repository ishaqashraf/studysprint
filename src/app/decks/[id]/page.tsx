import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { BACK_LINK, PAGE, PAGE_TITLE, PRIMARY_BUTTON } from "@/app/styles";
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
    <main className={PAGE}>
      <header className="flex flex-col gap-3">
        <Link href="/" className={BACK_LINK}>
          All decks
        </Link>
        <h1 className={PAGE_TITLE}>{deck.name}</h1>
        <Link
          href={`/decks/${deck.id}/study`}
          className={`${PRIMARY_BUTTON} mt-2 w-full sm:w-auto sm:self-start sm:px-10`}
        >
          Study
        </Link>
      </header>
      <CardForm deckId={deck.id} />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards</h2>
        {cards.length === 0 ? (
          <p className="text-muted">No cards yet. Add your first one.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {cards.map((card) => (
              <li
                key={card.id}
                className="flex flex-col items-start gap-2 rounded-lg border border-line bg-surface p-4 wrap-anywhere"
              >
                <p className="font-semibold">{card.front}</p>
                <p>{card.back}</p>
                <p className="rounded bg-paper px-2 py-0.5 text-sm font-medium text-muted">
                  Box {card.box}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
