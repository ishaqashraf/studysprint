"use server";

import { revalidatePath } from "next/cache";
import { createCard } from "@/lib/cards";
import { type CardErrors, validateCard } from "@/lib/validation";

export type CardFormState = {
  /** What to show in the inputs after the form is submitted. */
  front: string;
  back: string;
  errors: CardErrors;
  saveError: string | null;
};

const NO_ERRORS: CardErrors = { front: null, back: null };

export async function createCardAction(
  deckId: string,
  _previous: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const typed = {
    front: String(formData.get("front") ?? ""),
    back: String(formData.get("back") ?? ""),
  };

  const result = validateCard(typed.front, typed.back);
  if (!result.ok) return { ...typed, errors: result.errors, saveError: null };

  try {
    await createCard(deckId, result.front, result.back);
  } catch (error) {
    console.error(error);
    return {
      ...typed,
      errors: NO_ERRORS,
      saveError: "Could not save the card. Please try again.",
    };
  }

  revalidatePath(`/decks/${deckId}`);
  return { front: "", back: "", errors: NO_ERRORS, saveError: null };
}
