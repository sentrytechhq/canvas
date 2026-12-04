# Synthetic product image extraction

Source workbook: CANVAS_Synthetic_3_Stores_150_Products_Finalized.xlsx, sheet `150 Products`, rows 2-151.

The workbook maps 150 product rows (50 for each CVS-001, CVS-002 and CVS-003) to 149 unique candidate image URLs. Preserve the workbook's image-match status: its audit says the links were not fetched and candidate matches need visual confirmation. Download success is not proof that a photo depicts the correct product.

Files are organized by synthetic Store ID and Demo Product ID, not product names. This avoids filename ambiguity and retains the intended product mapping.

- `source-rows.json`: original product/store/link mapping extracted from the workbook.
- `image-manifest.csv` and `.json`: per-product download result, original/resolved URL, local filename, image format, byte count and SHA-256 when downloaded.
- `images/<store-id>/<demo-product-id>.<extension>`: downloaded candidate files, when available.
- `summary.json`: totals from the completed extraction.

The downloader verifies raster signatures, prefers HTTPS for old HTTP source links, and refuses redirects outside the workbook source hosts. PNG/JPEG files up to 5 MB meet the current app's type/size boundary. Other raster formats are retained and flagged for conversion, rather than silently treated as import-ready. Failed URLs are retained in the manifest; no replacement images are invented.

No product, store or Supabase Storage records are created by extraction. Keep original sources for attribution. The existing workbook's visual-match and reuse-review notes remain applicable before publication/import.
