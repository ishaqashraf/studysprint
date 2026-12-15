"use server";

import { answerCard } from "@/lib/cards";

/** Returns true if the answer was saved. */
export async function answerCardAction(
  cardId: string,
  gotIt: boolean,
): Promise<boolean> {
  // The browser can send anything, so check the types again here.
  if (typeof cardId !== "string" || typeof gotIt !== "boolean") return false;

  try {
    await answerCard(cardId, gotIt);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}
