/** Public-field-only search. Free text never overrides structured filters. */
export const SEARCH_VERSION = "sea-v3";
export function tokens(s: string): string[] {
  return (
    s
      .toLowerCase()
      .normalize("NFKC")
      .match(/[\p{L}\p{N}]+/gu) ?? []
  );
}

function synonymValues(term: string, synonyms: Record<string, string[]>): string[] {
  return Object.hasOwn(synonyms, term) ? synonyms[term] ?? [] : [];
}
/** Conservative English noun forms keep paint/paints and bulb/bulbs together.
 * Filipino vocabulary continues to use the approved directional mappings.
 */
function singularWord(token: string): string {
  if (token.length < 4 || /\d/u.test(token) || ["series", "species"].includes(token)) return token;
  if (token.endsWith("ies") && token.length > 4) return token.slice(0, -3) + "y";
  if (/(sses|xes|ches|shes)$/u.test(token)) return token.slice(0, -2);
  if (token.endsWith("s") && !/(ss|us|is)$/u.test(token)) return token.slice(0, -1);
  return token;
}

function wordForms(token: string): string[] {
  if (token.length < 3 || /\d/u.test(token)) return [token];
  const singular = singularWord(token);
  const plural = /[^aeiou]y$/u.test(singular) ? singular.slice(0, -1) + "ies"
    : /(s|x|ch|sh)$/u.test(singular) ? singular + "es" : singular + "s";
  return [...new Set([token, singular, plural])];
}

/** Parameter value for to_tsquery: alternatives within each term, AND between terms.
 * Only normalized letter/number tokens enter the expression, never raw query syntax.
 */
export function searchExpression(query: string, synonyms: Record<string, string[]> = {}): string {
  const term = (value: string) => tokens(value).map(token =>
    "(" + wordForms(token).map(form => "'" + form + "'").join(" | ") + ")",
  ).join(' <-> ');
  return tokens(query).map(token => {
    const alternatives = [...new Set([token, ...synonymValues(token, synonyms)].map(term).filter(Boolean))];
    return '(' + alternatives.map(value => '(' + value + ')').join(' | ') + ')';
  }).join(' & ');
}

export type SearchVocabulary = { term: string; frequency: number };
export type SynonymMatch = { term: string; alternatives: string[] };

export function spellingLookups(query: string): string[] {
  const lookups = new Set<string>();
  for (const token of tokens(query)) {
    if (token.length < 4 || token.length > 100 || /\d/u.test(token)) continue;
    lookups.add(token);
    // Exact indexed lookups recover transpositions with few shared trigrams.
    const letters = [...token];
    for (let i = 0; i < letters.length - 1; i++) {
      const swapped = [...letters];
      [swapped[i], swapped[i + 1]] = [swapped[i + 1]!, swapped[i]!];
      lookups.add(swapped.join(""));
    }
  }
  return [...lookups];
}

/** Optimal string alignment distance includes adjacent swapped letters. */
export function spellingDistance(left: string, right: string): number {
  const a = [...left], b = [...right];
  const distances = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) distances[i]![0] = i;
  for (let j = 0; j <= b.length; j++) distances[0]![j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      distances[i]![j] = Math.min(
        distances[i - 1]![j]! + 1,
        distances[i]![j - 1]! + 1,
        distances[i - 1]![j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        distances[i]![j] = Math.min(distances[i]![j]!, distances[i - 2]![j - 2]! + 1);
    }
  }
  return distances[a.length]![b.length]!;
}

export function correctQuery(
  query: string,
  vocabulary: SearchVocabulary[],
  synonyms: Record<string, string[]> = {},
): string | null {
  const frequencies = new Map(vocabulary.map(row => [row.term, Number(row.frequency)]));
  for (const term of Object.keys(synonyms)) {
    if (!frequencies.has(term)) frequencies.set(term, 0);
  }
  const original = tokens(query);
  const corrected = original.map(token => {
    // Short words, numbers and known words are never silently reinterpreted.
    if (token.length < 4 || token.length > 100 || /\d/u.test(token) || wordForms(token).some(form => frequencies.has(form))) return token;
    const maximum = 2;
    const candidates = [...frequencies].flatMap(([term, frequency]) => {
      if (Math.abs(term.length - token.length) > maximum) return [];
      const distance = spellingDistance(token, term);
      // Two edits need enough shared spelling to avoid unrelated short words.
      const confidence = distance / Math.max(token.length, term.length);
      const sharedStart = token[0] === term[0];
      return distance <= maximum && confidence <= 0.34 && (distance < 2 || sharedStart)
        ? [{ term, frequency, distance, confidence }] : [];
    }).sort((a, b) => a.distance - b.distance || b.frequency - a.frequency || a.term.localeCompare(b.term));
    const best = candidates[0], second = candidates[1];
    if (!best || (second && second.distance === best.distance && second.frequency === best.frequency)) return token;
    return best.term;
  });
  return corrected.some((token, index) => token !== original[index]) ? corrected.join(" ") : null;
}

export function appliedSynonyms(query: string, synonyms: Record<string, string[]>): SynonymMatch[] {
  return [...new Set(tokens(query))].flatMap(term => {
    const alternatives = [...new Set(synonymValues(term, synonyms))].filter(value => tokens(value).length > 0);
    return alternatives.length ? [{ term, alternatives }] : [];
  });
}

export function rank(
  query: string,
  documents: {
    id: string;
    text: string;
    fields?: Partial<Record<"name" | "brand" | "category" | "itemType" | "specifications" | "store", string>>;
  }[],
  synonyms: Record<string, string[]> = {},
) {
  const expanded = tokens(query).flatMap((t) => [
    t,
    ...synonymValues(t, synonyms).flatMap(tokens),
  ]).map(singularWord);
  const fieldWeights = {name: 4, brand: 2, category: 2, itemType: 2, specifications: 2, store: 1} as const;
  const addField = (counts: Map<string, number>, text: string, weight: number) => {
    const terms = tokens(text).map(singularWord);
    for (const term of terms) counts.set(term, (counts.get(term) ?? 0) + weight / terms.length);
  };
  const corpus = documents.map(document => {
    const counts = new Map<string, number>();
    addField(counts, document.text, 1);
    for (const field of Object.keys(fieldWeights) as (keyof typeof fieldWeights)[])
      addField(counts, document.fields?.[field] ?? "", fieldWeights[field]);
    return counts;
  });
  const df = new Map<string, number>();
  for (const counts of corpus)
    for (const term of counts.keys()) df.set(term, (df.get(term) ?? 0) + 1);
  const idf = (t: string) =>
    Math.log((1 + corpus.length) / (1 + (df.get(t) ?? 0))) + 1;
  const vector = (counts: Map<string, number>) => {
    return new Map(
      [...counts].map(([t, n]) => [t, n * idf(t)]),
    );
  };
  const norm = (v: Map<string, number>) =>
    Math.sqrt([...v.values()].reduce((sum, weight) => sum + weight * weight, 0));
  const queryCounts = new Map<string, number>();
  for (const term of expanded) queryCounts.set(term, (queryCounts.get(term) ?? 0) + 1);
  const q = vector(queryCounts);
  const qn = norm(q);
  return documents
    .map((d, i) => {
      const v = vector(corpus[i]!),
        vn = norm(v);
      let dot = 0;
      for (const [t, w] of q) dot += w * (v.get(t) ?? 0);
      return { id: d.id, score: qn && vn ? dot / (qn * vn) : 0 };
    })
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
}
