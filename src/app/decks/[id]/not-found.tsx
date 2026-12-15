import Link from "next/link";

export default function DeckNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-4 p-4">
      <h1 className="text-2xl font-bold">Deck not found</h1>
      <Link href="/" className="text-blue-700 underline">
        All decks
      </Link>
    </main>
  );
}
