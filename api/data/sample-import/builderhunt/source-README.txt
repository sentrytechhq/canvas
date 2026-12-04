CANVAS STORE 2 DATASET
Store: BuilderHunt Materials Inc.
External store ID: CVS-002
Template: Northline_Store1_CVS-001_Updated.zip

CONTENTS
BuilderHunt_Store2_CVS-002.xlsx: Products, UUID Mapping, and Store and Import Notes.
products.csv: same import fields in CSV format.
uuid_mapping.csv: external store/product IDs mapped to proposed UUIDs.
images/: 50 supplied images renamed by product ID and product name.
image_mapping.csv: original image names, new image paths and verification notes.

USE
Extract the entire ZIP before opening Excel. Keep images/ beside the workbook.
Each image_path cell is a clickable relative link to its included image.
The product names and price bounds come from store2_synthetic-data.pdf.
Images come from STORE2DATA(1).zip. All 50 source image files are used once.

IMPORT MAPPING
product_id/store_id are external seed IDs. product_uuid/store_uuid are proposed
UUIDv4 database IDs. All 50 products belong to CVS-002 and its one proposed UUID.
If CVS-002 already exists, replace the proposed store_uuid throughout with the
actual store UUID and confirm the intended existing supplier owns the store.
Reuse mappings on repeat imports. Do not create duplicate stores or products.
Map product_name, price (PHP), category, description, stock_quantity, item_type,
specifications, sale_unit, brand and max_deliverable_qty to the actual schema.
Use image_path to upload each image, then persist the returned URL/key on the
product record. Source-price/page columns are reference-only.
The actual checked-in CANVAS database schema was not supplied here. Validate
column names, required fields, enums, units and constraints before importing.
The sample item_type value physical follows Northline and is not a verified
CANVAS enum. Sale units piece/set also require actual schema validation.
No database/storage upload or application import has been performed.

SAMPLE VALUES AND SOURCE LIMITS
Stocks are fixed random integers 80-150. Delivery limits are sample integers
10-40 and do not exceed stock. Specifications describe product category/use;
dimensions, function, finish, fire rating and exact variants are not invented.
Brands follow names; Ultra is inferred from the laminated door listing names.
Generic is used for the unbranded Door Lock and Fire Exit Door.
All descriptions use: Lorem ipsum dolor sit amet, consectetur adipiscing elit.
28 products use the lower listed price from a range. Original bounds remain
in Excel. The exact size/finish/function at that price is unspecified.
This sample pricing does not establish that the pictured variant has that price.

SOURCE ROW HANDLING
Walnut-104 spans PDF pages 1-2; PRIME PVC DOORS AB-2A spans pages 2-3.
Each remains a single product with the page where the row starts as its source.
Entries 49 and 50 share the original title Hafele Tubular Lever Lockset Standard
Duty Residential 489.10.29. They have different price ranges and supplied images.
PDF Entry 49/50 suffixes distinguish these listings without inventing a variant.
The original base names remain intact. Both records are retained.

IMAGE VERIFICATION
All images were reviewed in contact sheets and all bytes are preserved.
Distinct door model names were matched to the named image files. The retailer's
Door Closer catalog confirms that 489.30.001 uses Hafele-Door-Closer-489.jpg,
489.30.000 uses Hafele-Door-Closer-489.3000.jpg, and 004-007 uses
Hafele-Door-Closer-489.30.jpg.
Four exact model/variant pairings remain provisional because their supplied
filenames omit the exact model/variant and retailer detail pages deny access:
CVS-002-046: handle 462 -> Hafele-Mortise-Lever-Handle-Set-4.jpg
CVS-002-047: handle 460 -> Hafele-Mortise-Lever-Handle-Set-6.jpg
CVS-002-049: PDF entry 49 -> Standard-Duty-Residential-2 image
CVS-002-050: PDF entry 50 -> Standard-Duty-Residential-3 image
These are candidate image assignments, not confirmed exact model matches.
Review these four images before publishing the catalog. No images were omitted.

SUPPORTING RETAILER REFERENCES
https://const.ph/product-tag/door-closer/
https://const.ph/product/hafele-mortise-lever-handle-set-078/
https://const.ph/product/hafele-mortise-lever-handle-set-076/
https://const.ph/product/hafele-tubular-lever-lockset-standard-duty-residential-489-10-29-2/
https://const.ph/product/hafele-tubular-lever-lockset-standard-duty-residential-489-10-29/
The PDF prices are authoritative for this dataset; current web prices do not replace them.

VALIDATION
50 unique product IDs, UUIDs and prepared product names.
50 image paths resolve, 50 clickable Excel image links verified.
50 readable images preserved byte for byte from the supplied ZIP.
All 5 additional fields populated. Prices positive. Stock and delivery limits valid.
CSV values match the Excel values. Proposed store UUID matches across all records.
