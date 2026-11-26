# BuilderHunt Store 2: Step 4C verification

20 November 2026. Backend verification passed all 16 checks against canvas-dev, including the store-name search regression check. Phone login and visual acceptance remain pending.

The opt-in test invokes the real marketplace and catalog route handlers with an explicitly supplied test identity and a real database connection held in a read-only repeatable-read transaction. Auth verification is not mocked in the application; only the isolated test harness substitutes actorFor. This is not a test of real sign-in, OTP, session validation, HTTP middleware, or device rendering.

## Results

| Check | Result |
|---|---|
| Active catalog version | canvas-product-catalog-20261120-v2, 199 definitions; all 50 imported products validate |
| Supplier product list | 50 products, 46 active and four inactive |
| Buyer list | Exactly the 46 approved active IDs |
| Product details and mobile data mapping | All 46 preserve names, descriptions, units, prices, stock, delivery limits, item types, brands and origins |
| Inactive product access | 046, 047, 049 and 050 remain unavailable to buyers |
| Store details | Seven operating-hour records with day labels; delivery only, six-day lead time |
| Exact search | Jbosch Hybrid Doors Teak 109 appears first |
| Typo search | Hafele Door Closer 489.30.00l retrieves model 489.30.001 |
| Supplier-name search | BuilderHunt returns all 46 active products |
| Store-name search regression | Full names, partial names, case changes and BuilderHnt spelling variation pass through the mobile /catalog/products alias; BuilderHunt and Northline return their visible products; an unrelated query stays empty |
| Category and brand filters | Exact matching sets across 11 categories and Hafele brand |
| Price filtering and sorting | Inclusive price bounds and ascending/descending ordering pass |
| Pagination | 46 unique IDs retrieved exactly once across five pages |
| Shop options | Active BuilderHunt categories and brands present |
| Synonyms | Existing dictionary remains active; BuilderHunt additions uninstalled |
| Public images | All 50 return HTTP 200 with image MIME and matching SHA-256 |

API TypeScript checking also passed. No business records, stock, orders, listing statuses or dictionary activations were changed by verification.

## Reproduce

From api in PowerShell:

```powershell
node scripts/verify-builderhunt.cjs --canvas-dev
```

The opt-in gate skips the live check during normal unit runs. The machine-readable report is api/data/sample-import/builderhunt/verification-4c.json.

Store-name matching now checks normalized substrings and pg_trgm word similarity in the same buyer search query as product matching. Previously substring and typo candidates considered only product names, so partial store-name queries could return no results. Active filters, publication, supplier agreements and product-status restrictions still apply. No UI redesign or synonym activation was needed. The eight focused search/filter unit tests and API TypeScript checking also passed.

## Device acceptance still required

1. Sign in as Seller 2 and confirm all 50 products, including the four inactive listings.
2. As a buyer, open BuilderHunt and confirm 46 visible listings and matching images, prices and units.
3. Search Teak 109 and BuilderHunt, then try a category, Hafele brand, and price sorting.
4. Open product details and check stock, quantity/subtotal updates and delivery-only presentation.

Cart/order writes, source variant confirmation for 28 range-priced products, and approval of the four provisional image pairings were outside these read-only checks. Dictionary activation requires separate approval.
