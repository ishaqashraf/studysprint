import Link from "next/link";
import { BACK_LINK, PAGE, PAGE_TITLE } from "@/app/styles";

export default function DeckNotFound() {
  return (
    <main className={PAGE}>
      <h1 className={PAGE_TITLE}>Deck not found</h1>
      <Link href="/" className={BACK_LINK}>
        All decks
      </Link>
    </main>
  );
}
