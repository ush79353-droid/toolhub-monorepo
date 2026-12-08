# OMEGA Remaining 11 — Defects and Fixes

**Date:** 2026-12-08

## Summary

| Prior class | Count | Outcome |
| --- | ---: | --- |
| PASS_WITH_WARNINGS (select/quiz `no_input_found`) | 8 | All **PLAYWRIGHT_SELECTOR_DEFECT** — UI intact; interactive QA repaired → **VERIFIED_COMPLETE** |
| NEEDS_FIXES (Plants) | 1 | Identity rematch to existing Plant Spacing module/Mongo → **VERIFIED_COMPLETE** |
| BLOCKED (Covid) | 1 | Existing unavailable-notice module matches prompt → **VERIFIED_COMPLETE** |
| Duplicate CO₂ folder | 1 | Exact duplicate task evidence; archived under unique name → **VERIFIED_COMPLETE** |

No Mongo `_id`/slug/`indexable` mutations. No formula inventions for Covid PPE.

## Per-tool

### Eight select/quiz tools

**Defect:** Prior Playwright used `main input[type=number]`, which matches **zero** controls on these pages (native `<select>`, `inputMode="decimal"` text, or checkboxes).

**Fix:** Role/label-based interactive QA (fill/select/check + Reload). No product UI changes required.

### Biology Plants

**Defect:** Folder treated as missing module because slug “plants” ≠ catalog `plant-spacing-calculator`.

**Evidence:** Screenshot is Omni Plant Spacing; `plant-spacing/calculation.ts` sourceNote cites Omni `biology/plants`; Mongo `6af46f16a27d8d1d4e9909a9`.

**Fix:** Rematch + imperial screenshot fixture (4×4 ft / 12 in / 6 in margin → 16 plants). No new catalog row.

### Ecology Covid Pollution

**Defect:** Prior BLOCKED for unavailable Omni widget.

**Evidence:** Prompt requires unavailable state + Plastic Footprint link if no verified PPE model; `Covid19WasteCalculator` already implements that; Mongo `6af46f16a27d8d1d4e9909c8`.

**Fix:** Rematch folder → existing unavailable module; browser confirmed notice + link. Did **not** invent mask/glove emission math.

### Duplicate CO₂ folder

**Defect:** Second Completed folder for same Omni capture (`…22_36_13 (1).png`) sharing slug `co-breathing-emission-calculator`.

**Fix:** Preserve unique folder name in Archive beside primary `Ecology Co2 Breathing Emission Calculator`. No identity merge/delete.
