export const DECK_NAME_MAX = 80;

export type DeckNameResult =
  | { ok: true; name: string }
  | { ok: false; error: string };

/** Trims a deck name, then checks it. Takes `unknown` because form data can be anything. */
export function validateDeckName(input: unknown): DeckNameResult {
  const name = typeof input === "string" ? input.trim() : "";

  if (name === "") {
    return { ok: false, error: "Deck name is required" };
  }

  // Spreading counts an emoji as one character, the same way Postgres does.
  if ([...name].length > DECK_NAME_MAX) {
    return {
      ok: false,
      error: `Deck name must be ${DECK_NAME_MAX} characters or fewer`,
    };
  }

  return { ok: true, name };
}
