export const DECK_NAME_MAX = 80;
export const CARD_TEXT_MAX = 200;

export type DeckNameResult =
  | { ok: true; name: string }
  | { ok: false; error: string };

export type CardErrors = { front: string | null; back: string | null };

export type CardResult =
  | { ok: true; front: string; back: string }
  | { ok: false; errors: CardErrors };

/** Trims a deck name, then checks it. Takes `unknown` because form data can be anything. */
export function validateDeckName(input: unknown): DeckNameResult {
  const { text, error } = checkText(input, "Deck name", DECK_NAME_MAX);
  return error === null ? { ok: true, name: text } : { ok: false, error };
}

/** Trims both sides of a card, then checks them. Reports problems on both sides at once. */
export function validateCard(
  frontInput: unknown,
  backInput: unknown,
): CardResult {
  const front = checkText(frontInput, "Front", CARD_TEXT_MAX);
  const back = checkText(backInput, "Back", CARD_TEXT_MAX);

  if (front.error !== null || back.error !== null) {
    return { ok: false, errors: { front: front.error, back: back.error } };
  }
  return { ok: true, front: front.text, back: back.text };
}

function checkText(
  input: unknown,
  label: string,
  max: number,
): { text: string; error: string | null } {
  const text = typeof input === "string" ? input.trim() : "";

  if (text === "") return { text, error: `${label} is required` };

  // Spreading counts an emoji as one character, the same way Postgres does.
  if ([...text].length > max) {
    return { text, error: `${label} must be ${max} characters or fewer` };
  }
  return { text, error: null };
}
