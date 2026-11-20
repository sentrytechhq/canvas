import { it, expect } from "vitest";
import { rank, searchExpression } from "../src/services/search";
it("expands approved synonyms and ranks matching construction products", () => {
  const r = rank(
    "semento",
    [
      { id: "steel", text: "steel bar" },
      { id: "cement", text: "portland cement bag" },
    ],
    { semento: ["cement"] },
  );
  expect(r[0]!.id).toBe("cement");
  expect(r[0]!.score).toBeGreaterThan(0);
  expect(r[1]!.score).toBe(0);
});
it("returns deterministic ties and finite scores for empty inputs", () => {
  const r = rank("", [
    { id: "b", text: "" },
    { id: "a", text: "" },
  ]);
  expect(r.map((x) => x.id)).toEqual(["a", "b"]);
  expect(r.every((x) => x.score === 0)).toBe(true);
});

it('groups synonym alternatives and preserves other query terms', () => {
  expect(searchExpression('Semento, HOLCIM!', {semento:['cement']})).toBe("(('semento') | ('cement')) & (('holcim'))");
  expect(searchExpression('rebar', {rebar:['reinforcing bar']})).toContain("'reinforcing' <-> 'bar'");
});
it('normalizes full-width text and strips query operators from lexemes', () => {
  expect(searchExpression('ＳＥＭＥＮＴＯ', {semento:['cement']})).toContain("'cement'");
  expect(searchExpression("' | & ! : *")).toBe('');
  expect(searchExpression('sand', {sand:["gravel' | !steel"]})).toBe("(('sand') | ('gravel' <-> 'steel'))");
});
