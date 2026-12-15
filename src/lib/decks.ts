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

// Postgres error code for text that is not a valid uuid, such as /decks/abc.
const INVALID_ID = "22P02";

/** One deck, or null if it does not exist. */
export async function getDeck(id: string): Promise<Deck | null> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name")
    .eq("id", id)
    .maybeSingle();

  if (error?.code === INVALID_ID) return null;
  if (error) throw new Error(`Could not load deck: ${error.message}`);
  return data;
}
