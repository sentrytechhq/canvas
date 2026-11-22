# Canvas search synonyms

The approved combined version is `canvas-search-synonyms-v2`. It contains all eleven Northline terms from Draft v1 and the six BuilderHunt mappings approved on 22 November 2026, for seventeen terms total. Mappings are directional. The original datasets remain available as source records.

From the API folder, validate and import with the existing guarded importer.

```powershell
npm.cmd run reference:import -- data/reference/CANVAS_Search_Synonyms_v2.json
npm.cmd run reference:import -- data/reference/CANVAS_Search_Synonyms_v2.json --apply-canvas-dev
```

Set `CANVAS_SYNONYM_DATASET_VERSION=canvas-search-synonyms-v2` in the API environment and restart the API process. The mobile app uses the vocabulary selected by its API. Configure the same value in Railway when releasing there.

The importer preserves earlier versions and treats an identical reimport as a replay. Reverting the environment setting to `canvas-search-synonyms-draft-v1` restores the previous vocabulary.

## Verification on 22 November 2026

Installed seventeen rows in canvas-dev. Exact database mappings matched the source file. All six BuilderHunt synonym queries returned products. Northline synonym and mixed-query regression checks passed after replacing an invalid placeholder UUID in the read-only test harness. Type checking and four search unit tests passed.

The broader BuilderHunt sample-data check found an existing inventory difference for CVS-002-017, with live stock 129 versus the original import value 130. Inventory was left as recorded.
