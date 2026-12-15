import "server-only";
import { nextBox } from "./leitner";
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

/** Moves a card to its new box. The current box comes from the database, not the browser. */
export async function answerCard(
  cardId: string,
  gotIt: boolean,
): Promise<void> {
  const cards = getSupabase().from("cards");

  const { data: card, error: loadError } = await cards
    .select("box")
    .eq("id", cardId)
    .single();
  if (loadError) throw new Error(`Could not load card: ${loadError.message}`);

  const { error: saveError } = await cards
    .update({ box: nextBox(card.box, gotIt) })
    .eq("id", cardId);
  if (saveError) throw new Error(`Could not save answer: ${saveError.message}`);
}
