import "server-only";
import { getSupabase } from "./supabase";

export type Card = { id: string; front: string; back: string; box: number };

/** A deck's cards, oldest first. */
export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true });

  if (error) throw new Error(`Could not load cards: ${error.message}`);
  return data;
}

/** Saves a card. The text must already be validated. The database puts it in box 1. */
export async function createCard(
  deckId: string,
  front: string,
  back: string,
): Promise<void> {
  const { error } = await getSupabase()
    .from("cards")
    .insert({ deck_id: deckId, front, back });

  if (error) throw new Error(`Could not save card: ${error.message}`);
}
