import { it, expect } from "vitest";
import { appliedSynonyms, correctQuery, rank, searchExpression, spellingDistance } from "../src/services/search";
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

it('corrects missing and swapped letters without changing short words or numbers', () => {
  const words = [{term: 'cement', frequency: 5}, {term: 'white', frequency: 2}];
  expect(correctQuery('cemnt', words)).toBe('cement');
  expect(correctQuery('ceemnt', words)).toBe('cement');
  expect(correctQuery('cemt', words)).toBe('cement');
  expect(correctQuery('caemnt', words)).toBe('cement');
  expect(correctQuery('white cemnt', words)).toBe('white cement');
  expect(correctQuery('cement', words)).toBeNull();
  expect(correctQuery('led 001', words)).toBeNull();
  expect(correctQuery('unrelatedzzzz', words)).toBeNull();
  expect(spellingDistance('cement', 'ceemnt')).toBe(1);
});

it('requires a strong two-edit match and keeps unrelated short words unchanged', () => {
  const words = [{term: "cement", frequency: 3}, {term: "coat", frequency: 8}];
  expect(correctQuery("xyment", words)).toBeNull();
  expect(correctQuery("zqpt", words)).toBeNull();
  expect(correctQuery("coat", words)).toBeNull();
});

it('prioritizes product names over incidental descriptions and repeated words', () => {
  const products = [
    {id: "paint", text: "For interior walls", fields: {name: "White paint", category: "Paints and Coatings"}},
    {id: "brush", text: "white paint ".repeat(40), fields: {name: "Paint brush", category: "Tools"}},
  ];
  expect(rank("white paint", products)[0]!.id).toBe("paint");
});

it('prioritizes a brand field over a description mentioning that brand', () => {
  const products = [
    {id: "brand", text: "General purpose construction cement", fields: {name: "Excel Cement", brand: "Holcim"}},
    {id: "mention", text: "Can be used with Holcim cement", fields: {name: "Cement mixing tool", brand: "Generic"}},
  ];
  expect(rank("holcim cement", products)[0]!.id).toBe("brand");
});

it('avoids equally plausible corrections and preserves approved synonym terms', () => {
  expect(correctQuery('coats', [{term: 'coals', frequency: 1}, {term: 'coast', frequency: 1}])).toBeNull();
  expect(correctQuery('semento', [{term: 'cement', frequency: 5}], {semento: ['cement']})).toBeNull();
  expect(appliedSynonyms('SEMENTO semento', {semento: ['cement']})).toEqual([{term:'semento', alternatives:['cement']}]);
  expect(appliedSynonyms('cement', {semento: ['cement']})).toEqual([]);
});

it('weights rarer query terms more heavily and ranks every candidate', () => {
  const documents = [
    {id: 'rare', text: 'white coating'},
    ...Array.from({length: 600}, (_, i) => ({id: String(i).padStart(4, '0'), text: 'red paint'})),
    {id: 'best', text: 'white paint'},
  ];
  const results = rank('white paint', documents);
  expect(results).toHaveLength(602);
  expect(results[0]!.id).toBe('best');
  expect(results.find(row => row.id === 'rare')!.score).toBeGreaterThan(results.find(row => row.id === '0000')!.score);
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
  const expression = searchExpression('Semento, HOLCIM!', {semento:['cement']});
  expect(expression).toContain("'semento'");
  expect(expression).toContain("'cement'");
  expect(expression).toContain(" & ");
  expect(expression).toContain("'holcim'");
  expect(searchExpression('rebar', {rebar:['reinforcing bar']})).toContain(" <-> ");
});
it('normalizes full-width text and strips query operators from lexemes', () => {
  expect(searchExpression('ＳＥＭＥＮＴＯ', {semento:['cement']})).toContain("'cement'");
  expect(searchExpression("' | & ! : *")).toBe('');
  const expression = searchExpression('sand', {sand:["gravel' | !steel"]});
  expect(expression).not.toContain("!");
  expect(expression).toContain("'gravel'");
  expect(expression).toContain("'steel'");
});

it('recognizes noun forms in matching and relevance without suggesting a spelling change', () => {
  expect(searchExpression("paint")).toContain("'paints'");
  expect(searchExpression("bulb")).toContain("'bulbs'");
  expect(correctQuery("paint", [{term: "paints", frequency: 3}])).toBeNull();
  const results = rank("white paint", [
    {id: "white", text: "White coating Paints and Coatings"},
    {id: "door", text: "White hybrid door"},
  ]);
  expect(results[0]!.id).toBe("white");
});

it('treats object-property words as ordinary search text', () => {
  expect(() => searchExpression("constructor toString")).not.toThrow();
  expect(appliedSynonyms("constructor", {})).toEqual([]);
  expect(rank("constructor", [{id:"a", text:"constructor"}])[0]!.score).toBeGreaterThan(0);
});
