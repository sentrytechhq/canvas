import type { Pool, PoolClient } from "pg";
import { ApiError, requireCondition as must } from "../core/errors";
import { choiceKey, specificationChoices, validChoice } from './choice-values';
type Db = Pool | PoolClient;
export async function location(
  db: Db,
  b: { province: string; cityMunicipality: string; barangay: string },
) {
  const v = process.env.CANVAS_LOCATION_DATASET_VERSION;
  if (!v)
    throw new ApiError(
      503,
      "LOCATION_DATASET_PENDING",
      "The approved location dataset is not configured.",
    );
  const rows = await db.query(
    "select 1 from canvas_private.locations where dataset_version=$1 and province=$2 and city_municipality=$3 and barangay=$4",
    [v, b.province, b.cityMunicipality, b.barangay],
  );
  if (!rows.rowCount) {
    const populated = await db.query(
      "select 1 from canvas_private.locations where dataset_version=$1 limit 1",
      [v],
    );
    if (!populated.rowCount)
      throw new ApiError(
        503,
        "LOCATION_DATASET_PENDING",
        "The configured location dataset is not installed.",
      );
  }
  must(
    rows.rowCount,
    "LOCATION_INVALID",
    "Choose a supported province, city and barangay.",
  );
}
export async function catalog(
  db: Db,
  b: {
    category: string;
    itemType: string;
    specifications: Record<string, unknown>;
    saleUnit: string;
    countryOfOrigin: string;
  },
) {
  const v = process.env.CANVAS_CATALOG_DATASET_VERSION;
  if (!v)
    throw new ApiError(
      503,
      "CATALOG_DATASET_PENDING",
      "The approved product catalog is not configured.",
    );
  const r = (
    await db.query(
      "select * from canvas_private.catalog_rules where dataset_version=$1 and category=$2 and item_type in ($3, 'Other') order by (item_type=$3) desc limit 1",
      [v, b.category, b.itemType],
    )
  ).rows[0];
  must(r, "CATALOG_INVALID", "Unsupported category or item type.");
  must(
    typeof b.itemType === "string" && b.itemType.trim().length > 0 && b.itemType.length <= 50 &&
      !/[\u0000-\u001f\u007f]/.test(b.itemType) &&
      typeof b.saleUnit === "string" && b.saleUnit.trim().length > 0 && b.saleUnit.length <= 30 &&
      !/[\u0000-\u001f\u007f]/.test(b.saleUnit) &&
      r.required_specs.every(
        (k: string) => b.specifications[k] !== undefined,
      ) &&
      Object.keys(b.specifications).every((k) => r.allowed_specs.includes(k)),
    "SPECIFICATIONS_INVALID",
    "Check the required product specifications and sale unit.",
  );
  must(
    r.field_rules?.$countryOfOrigin?.values?.includes(b.countryOfOrigin),
    "ORIGIN_INVALID",
    "Choose a country of origin from the configured catalog.",
  );
  for (const [key, value] of Object.entries(b.specifications)) {
    const rule = r.field_rules?.[key];
    must(
      rule,
      "SPECIFICATION_DEFINITION_PENDING",
      "The specification field definition is unavailable.",
    );
    if (rule.type === "number")
      must(
        typeof value === "number" &&
          Number.isFinite(value) &&
          value > 0 &&
          Number(value.toFixed(2)) === value &&
          (rule.minimum === undefined || value >= rule.minimum) &&
          (rule.maximum === undefined || value <= rule.maximum),
        "SPECIFICATION_RANGE",
        "Check numeric specification values in the displayed fixed unit.",
      );
    else
      must(
        typeof value === "string" &&
          value.trim().length > 0 &&
          value.length <= 50 &&
          (rule.type !== "enum" || rule.values?.includes(value)),
        "SPECIFICATION_CHOICE",
        "Choose or enter an allowed specification value.",
      );
    if (rule.type === 'choice') {
      const normalized = validChoice(value as string);
      const choices = await specificationChoices(db, {category: b.category, itemType: r.item_type, key});
      const existing = choices.values.find(option => choiceKey(option) === choiceKey(normalized));
      must(existing, 'SPECIFICATION_UNCONFIRMED', 'Confirm the new specification value before saving.');
      b.specifications[key] = existing;
    }
  }
}
