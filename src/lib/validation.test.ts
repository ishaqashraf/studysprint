import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

const REQUIRED = { ok: false, error: "Deck name is required" };
const TOO_LONG = {
  ok: false,
  error: "Deck name must be 80 characters or fewer",
};

describe("validateDeckName", () => {
  it("accepts a normal name", () => {
    expect(validateDeckName("Biology")).toEqual({ ok: true, name: "Biology" });
  });

  it("rejects an empty name", () => {
    expect(validateDeckName("")).toEqual(REQUIRED);
  });

  it("rejects a name that is only spaces", () => {
    expect(validateDeckName("   ")).toEqual(REQUIRED);
  });

  it("rejects a value that is not text", () => {
    expect(validateDeckName(null)).toEqual(REQUIRED);
  });

  it("accepts exactly 80 characters", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, name });
  });

  it("rejects 81 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual(TOO_LONG);
  });

  it("removes spaces at the start and end", () => {
    expect(validateDeckName("  Cell Biology  ")).toEqual({
      ok: true,
      name: "Cell Biology",
    });
  });

  it("removes outer spaces before counting characters", () => {
    const name = "a".repeat(80);
    expect(validateDeckName(`  ${name}  `)).toEqual({ ok: true, name });
  });

  it("counts an emoji as one character, like the database does", () => {
    const name = "🧬".repeat(80);
    expect(validateDeckName(name)).toEqual({ ok: true, name });
    expect(validateDeckName(`${name}🧬`)).toEqual(TOO_LONG);
  });
});

describe("validateCard", () => {
  it("accepts a front and a back", () => {
    expect(validateCard("What is DNA?", "Genetic material")).toEqual({
      ok: true,
      front: "What is DNA?",
      back: "Genetic material",
    });
  });

  it.each(["", "   ", null])("rejects a missing front: %j", (front) => {
    expect(validateCard(front, "Answer")).toEqual({
      ok: false,
      errors: { front: "Front is required", back: null },
    });
  });

  it.each(["", "   ", null])("rejects a missing back: %j", (back) => {
    expect(validateCard("Question", back)).toEqual({
      ok: false,
      errors: { front: null, back: "Back is required" },
    });
  });

  it("accepts exactly 200 characters on both sides", () => {
    const text = "a".repeat(200);
    expect(validateCard(text, text)).toEqual({
      ok: true,
      front: text,
      back: text,
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard("a".repeat(201), "Answer")).toEqual({
      ok: false,
      errors: {
        front: "Front must be 200 characters or fewer",
        back: null,
      },
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard("Question", "a".repeat(201))).toEqual({
      ok: false,
      errors: { front: null, back: "Back must be 200 characters or fewer" },
    });
  });

  it("reports both sides at once", () => {
    expect(validateCard("", "a".repeat(201))).toEqual({
      ok: false,
      errors: {
        front: "Front is required",
        back: "Back must be 200 characters or fewer",
      },
    });
  });

  it("removes outer spaces before counting characters", () => {
    const text = "a".repeat(200);
    expect(validateCard(`  ${text}  `, "  Answer ")).toEqual({
      ok: true,
      front: text,
      back: "Answer",
    });
  });
});
