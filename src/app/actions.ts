"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks";
import { validateDeckName } from "@/lib/validation";

export type DeckFormState = {
  /** What to show in the input after the form is submitted. */
  name: string;
  error: string | null;
};

export async function createDeckAction(
  _previous: DeckFormState,
  formData: FormData,
): Promise<DeckFormState> {
  const input = formData.get("name");
  const typed = typeof input === "string" ? input : "";

  const result = validateDeckName(input);
  if (!result.ok) return { name: typed, error: result.error };

  try {
    await createDeck(result.name);
  } catch (error) {
    console.error(error);
    return { name: typed, error: "Could not save the deck. Please try again." };
  }

  revalidatePath("/");
  return { name: "", error: null };
}
