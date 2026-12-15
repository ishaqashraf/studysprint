const FIRST_BOX = 1;
const LAST_BOX = 5;

/** The box a card moves to: up one if correct (never past 5), back to 1 if missed. */
export function nextBox(box: number, gotIt: boolean): number {
  return gotIt ? Math.min(box + 1, LAST_BOX) : FIRST_BOX;
}

/**
 * Every card once, lowest box first, shuffled within each box.
 * Tests can pass their own `random` to control the shuffle.
 */
export function sessionOrder<T extends { box: number }>(
  cards: T[],
  random: () => number = Math.random,
): T[] {
  // Sorting keeps the shuffled order of cards that share a box.
  return shuffle(cards, random).sort((a, b) => a.box - b.box);
}

/** Fisher-Yates shuffle on a copy, so the original list is not changed. */
function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
