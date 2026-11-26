/** Bounded, public-field-only TF-IDF cosine ranking. Never equates free text to structured specifications. */
export function tokens(s: string): string[] {
  return (
    s
      .toLowerCase()
      .normalize("NFKC")
      .match(/[\p{L}\p{N}]+/gu) ?? []
  );
}
/** Parameter value for to_tsquery: alternatives within each term, AND between terms.
 * Only normalized letter/number tokens enter the expression, never raw query syntax.
 */
export function searchExpression(query: string, synonyms: Record<string, string[]> = {}): string {
  const term = (value: string) => tokens(value).map(token => "'" + token + "'").join(' <-> ');
  return tokens(query).map(token => {
    const alternatives = [...new Set([token, ...(synonyms[token] ?? [])].map(term).filter(Boolean))];
    return '(' + alternatives.map(value => '(' + value + ')').join(' | ') + ')';
  }).join(' & ');
}

export function rank(
  query: string,
  documents: { id: string; text: string }[],
  synonyms: Record<string, string[]> = {},
) {
  const expanded = tokens(query).flatMap((t) => [
    t,
    ...(synonyms[t] ?? []).flatMap(tokens),
  ]);
  const corpus = documents.map((d) => tokens(d.text));
  const df = new Map<string, number>();
  for (const ts of corpus)
    for (const t of new Set(ts)) df.set(t, (df.get(t) ?? 0) + 1);
  const idf = (t: string) =>
    Math.log((1 + corpus.length) / (1 + (df.get(t) ?? 0))) + 1;
  const vector = (ts: string[]) => {
    const counts = new Map<string, number>();
    for (const t of ts) counts.set(t, (counts.get(t) ?? 0) + 1);
    return new Map(
      [...counts].map(([t, n]) => [t, (n / (ts.length || 1)) * idf(t)]),
    );
  };
  const norm = (v: Map<string, number>) =>
      Math.sqrt([...v.values()].reduce((s, x) => s + x * x, 0)),
    q = vector(expanded),
    qn = norm(q);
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
