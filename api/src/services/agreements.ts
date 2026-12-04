import type { Pool, PoolClient } from "pg";
import { ApiError, requireCondition as must } from "../core/errors";
export function policyVersions() {
  const {
    CANVAS_TERMS_VERSION: t,
    CANVAS_PRIVACY_VERSION: p,
    CANVAS_SUPPLIER_TERMS_VERSION: s,
  } = process.env;
  if (!t || !p || !s)
    throw new ApiError(
      503,
      "POLICY_NOT_CONFIGURED",
      "Current agreements are not configured.",
    );
  return [t, p, s];
}
export async function supplierAgreements(
  db: Pool | PoolClient,
  supplierId: string,
) {
  const v = policyVersions();
  must(
    (
      await db.query(
        "select canvas_private.supplier_agreements($1,$2,$3,$4) as eligible",
        [supplierId, ...v],
      )
    ).rows[0].eligible,
    "SUPPLIER_AGREEMENT_REQUIRED",
    "Store is unavailable for new orders pending agreement acceptance.",
  );
}
