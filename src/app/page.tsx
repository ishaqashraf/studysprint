import Link from "next/link";
import { connection } from "next/server";
import { listDecks } from "@/lib/decks";
import { DeckForm } from "./deck-form";
import { PAGE, PAGE_TITLE } from "./styles";

export default async function HomePage() {
  // Load decks on every visit instead of once when the app is built.
  await connection();
  const decks = await listDecks();

  return (
    <main className={PAGE}>
      <h1 className={`${PAGE_TITLE} text-accent`}>StudySprint</h1>
      <DeckForm />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Decks</h2>
        {decks.length === 0 ? (
          <p className="text-muted">No decks yet. Create your first one.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {decks.map((deck) => (
              <li key={deck.id}>
                <Link
                  href={`/decks/${deck.id}`}
                  className="flex min-h-14 items-center rounded-lg border border-line bg-surface px-4 py-3 text-lg font-medium wrap-anywhere hover:border-accent"
                >
                  {deck.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
