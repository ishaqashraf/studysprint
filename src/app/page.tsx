import { connection } from "next/server";
import { listDecks } from "@/lib/decks";
import { DeckForm } from "./deck-form";

export default async function HomePage() {
  // Load decks on every visit instead of once when the app is built.
  await connection();
  const decks = await listDecks();

  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 p-4">
      <h1 className="text-2xl font-bold">StudySprint</h1>
      <DeckForm />
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">Decks</h2>
        {decks.length === 0 ? (
          <p>No decks yet. Create your first one.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {decks.map((deck) => (
              <li
                key={deck.id}
                className="rounded border border-gray-300 px-3 py-2 wrap-anywhere"
              >
                {deck.name}
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
