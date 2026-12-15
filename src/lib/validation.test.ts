import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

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
