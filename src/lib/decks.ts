import "server-only";
import { getSupabase } from "./supabase";

export type Deck = { id: string; name: string };

/** All decks, newest first. */
export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Could not load decks: ${error.message}`);
  return data;
}

/** Saves a deck. The name must already be validated. */
export async function createDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });

  if (error) throw new Error(`Could not save deck: ${error.message}`);
}
