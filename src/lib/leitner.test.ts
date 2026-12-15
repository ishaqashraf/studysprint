import { describe, expect, it } from "vitest";
import { nextBox, sessionOrder } from "./leitner";

describe("nextBox", () => {
  it.each([
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
  ])("moves a correct card from box %i to box %i", (box, expected) => {
    expect(nextBox(box, true)).toBe(expected);
  });

  it("keeps a correct card in box 5", () => {
    expect(nextBox(5, true)).toBe(5);
  });

  it.each([1, 2, 3, 4, 5])("moves a missed card from box %i to box 1", (box) => {
    expect(nextBox(box, false)).toBe(1);
  });
});

describe("sessionOrder", () => {
  const ids = (cards: { id: string }[]) => cards.map((card) => card.id);

  it("puts lower boxes first", () => {
    const cards = [
      { id: "c", box: 3 },
      { id: "a", box: 1 },
      { id: "b", box: 2 },
    ];
    expect(ids(sessionOrder(cards))).toEqual(["a", "b", "c"]);
  });

  it("shuffles cards in the same box", () => {
    const cards = [
      { id: "a", box: 1 },
      { id: "b", box: 1 },
      { id: "c", box: 1 },
    ];
    // Always picking 0 and always picking the top of the range give different orders.
    const low = ids(sessionOrder(cards, () => 0));
    const high = ids(sessionOrder(cards, () => 0.999));
    expect(low).not.toEqual(high);
  });

  it("can put any card of a box first", () => {
    const cards = ["a", "b", "c"].map((id) => ({ id, box: 1 }));
    const firsts = new Set(
      Array.from({ length: 200 }, () => sessionOrder(cards)[0].id),
    );
    expect(firsts).toEqual(new Set(["a", "b", "c"]));
  });

  it("keeps boxes in order and shows every card exactly once", () => {
    const cards = Array.from({ length: 20 }, (_, i) => ({
      id: `card-${i}`,
      box: (i % 5) + 1,
    }));
    for (let run = 0; run < 50; run++) {
      const order = sessionOrder(cards);
      const boxes = order.map((card) => card.box);
      expect(boxes).toEqual([...boxes].sort((a, b) => a - b));
      expect(ids(order).sort()).toEqual(ids(cards).sort());
    }
  });

  it("does not change the list it is given", () => {
    const cards = [
      { id: "b", box: 2 },
      { id: "a", box: 1 },
    ];
    sessionOrder(cards);
    expect(ids(cards)).toEqual(["b", "a"]);
  });

  it("returns an empty session for an empty deck", () => {
    expect(sessionOrder([])).toEqual([]);
  });
});
