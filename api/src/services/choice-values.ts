import type { Pool, PoolClient } from 'pg';
import { ApiError, requireCondition as must } from '../core/errors';
import { spellingDistance } from './search';

type Db = Pool | PoolClient;
export function normalizeChoice(value: string): string {
  return value.normalize('NFKC').trim().replace(/\s+/gu, ' ');
}
export function choiceKey(value: string): string { return normalizeChoice(value).toLowerCase(); }
export function validChoice(value: string): string {
  must(!/[\u0000-\u001f\u007f]/u.test(value), 'VALUE_INVALID', 'Use text without control characters.');
  const normalized = normalizeChoice(value);
  must(normalized.length > 0 && normalized.length <= 50, 'VALUE_INVALID', 'Use 1 to 50 characters.');
  return normalized;
}
export function uniqueChoices(values: string[]): string[] {
  const unique = new Map<string, string>();
  for (const value of values) {
    const normalized = normalizeChoice(value);
    if (normalized && !unique.has(choiceKey(normalized))) unique.set(choiceKey(normalized), normalized);
  }
  return [...unique.values()];
}
export function suggestChoices(query: string, values: string[], limit = 10): string[] {
  const q = choiceKey(query);
  return uniqueChoices(values).flatMap(value => {
    const key = choiceKey(value);
    if (!q || key === q) return [{value, tier: 0, distance: 0}];
    if (key.startsWith(q)) return [{value, tier: 1, distance: key.length - q.length}];
    // Numeric sizes/model codes must not be corrected into a different number.
    if (q.length < 3 || /\d/u.test(q + key) || Math.abs(q.length - key.length) > 2) return [];
    const distance = spellingDistance(q, key);
    return distance <= (q.length < 5 ? 1 : 2) && distance / Math.max(q.length, key.length) <= 0.34
      ? [{value, tier: 2, distance}] : [];
  }).sort((a, b) => a.tier - b.tier || a.distance - b.distance || a.value.localeCompare(b.value))
    .slice(0, limit).map(match => match.value);
}

export async function brandValues(db: Db, supplierId: string): Promise<string[]> {
  // Public brands and the supplier's own drafts; never another supplier's private drafts.
  const rows = await db.query(`select distinct p.brand from public.product p join public.store s using(store_id)
    where p.status<>'removed' and ((s.is_published and p.status in ('active','out_of_stock')) or s.supplier_id=$1)
    order by p.brand`, [supplierId]);
  return uniqueChoices(['Generic', ...rows.rows.map(row => row.brand as string)]);
}
export async function canonicalBrand(db: Db, supplierId: string, value: string): Promise<string> {
  const normalized = validChoice(value);
  // Product writes use the same transaction lock so concurrent equivalent brands reuse spelling.
  await db.query("select pg_advisory_xact_lock(hashtextextended('canvas:brand-values',0))");
  return (await brandValues(db, supplierId)).find(brand => choiceKey(brand) === choiceKey(normalized)) ?? normalized;
}

export type ChoiceField = {category: string; itemType: string; key: string};
export async function specificationChoices(db: Db, field: ChoiceField) {
  const version = process.env.CANVAS_CATALOG_DATASET_VERSION;
  if (!version) throw new ApiError(503, 'CATALOG_DATASET_PENDING', 'Approved catalog dataset unavailable.');
  const definition = (await db.query(`select item_type,field_rules from canvas_private.catalog_rules
    where dataset_version=$1 and category=$2 and item_type in ($3,'Other') order by (item_type=$3) desc limit 1`,
  [version, field.category, field.itemType])).rows[0];
  const rule = definition?.field_rules?.[field.key];
  must(rule?.type === 'choice', 'SPECIFICATION_INVALID', 'Choose a defined choice specification field.');
  const rows = await db.query(`select value from canvas_private.specification_values
    where dataset_version=$1 and category=$2 and item_type=$3 and spec_key=$4 order by value`,
  [version, field.category, definition.item_type, field.key]);
  return {version, itemType: definition.item_type as string, values: uniqueChoices([...(rule.values ?? []), ...rows.rows.map(row => row.value as string)])};
}
