# OMEGA 70-Tool Batch — Repair Requirements

**Date:** 2026-11-28  
**Mode:** Independent audit — **DO NOT implement in the audit session**  

---

## CRITICAL

### C1. MongoDB `isDeveloped=false` while `isActive=true` (29 tools)

**Evidence:** Live Mongo read-only query 2026-11-28; `componentKey` bound; Completed packets present with prompts/screenshots; frontend modules generally present.

**Affected calculators (Mongo name):**

1. 20/20 Vision Calculator for 2020 — `6af46f12a27d8d1d4e990340` — `Vision2020Calculator`  
2. Adjusted Age Calculator — `6af46f12a27d8d1d4e990325` — `AdjustedAgeCalculator`  
3. Alvarado Score Calculator — `6af46f12a27d8d1d4e990315` — `AlvaradoScoreCalculator`  
4. APACHE II Calculator — `6af46f12a27d8d1d4e990316` — `ApacheIiCalculator`  
5. APGAR Score Calculator — `6af46f12a27d8d1d4e990326` — `ApgarScoreCalculator`  
6. Baby Eye Color Calculator — `6af46f12a27d8d1d4e990327` — `BabyEyeColorCalculator`  
7. Baby Formula Calculator — `6af46f12a27d8d1d4e990328` — `BabyFormulaCalculator`  
8. Baby's Milk Intake Calculator — `6af46f12a27d8d1d4e990329` — `BabysMilkIntakeCalculator`  
9. Biden's Vaccine Plan Calculator — `6af46f12a27d8d1d4e990305` — `BidensVaccinePlanCalculator`  
10. Coronavirus Protection - Swiss Cheese Model — `6af46f12a27d8d1d4e990333` — `CoronavirusSwissCheeseCalculator`  
11. COVID-19 Mortality Risk Calculator — `6af46f12a27d8d1d4e990334` — `Covid19MortalityRiskCalculator`  
12. COVID-19 Vaccine Production Calculator — `6af46f12a27d8d1d4e990306` — `Covid19VaccineProductionCalculator`  
13. Denver HIV Risk Score Calculator — `6af46f12a27d8d1d4e990335` — `DenverHivRiskScoreCalculator`  
14. DUDIT Calculator — `6af46f12a27d8d1d4e9902fc` — `DuditCalculator`  
15. EtG Calculator — `6af46f12a27d8d1d4e9902fd` — `EtgCalculator`  
16. Event Risk Calculator - Coronavirus — `6af46f12a27d8d1d4e990336` — `EventRiskCoronavirusCalculator`  
17. Exclusive Pumping Calculator — `6af46f12a27d8d1d4e99032a` — `ExclusivePumpingCalculator`  
18. Fagerstrom Test for Nicotine Dependence Calculator — `6af46f12a27d8d1d4e9902fe` — `FagerstromCalculator`  
19. Finnegan Score Calculator — `6af46f12a27d8d1d4e9902ff` — `FinneganCalculator`  
20. GCS Calculator (Glasgow Coma Scale) — `6af46f12a27d8d1d4e990317` — `GcsCalculator`  
21. GIR calculator (Glucose Infusion Rate) — `6af46f12a27d8d1d4e99032b` — `GirCalculator`  
22. Hand Sanitizer Calculator - Coronavirus — `6af46f12a27d8d1d4e990337` — `HandSanitizerCoronavirusCalculator`  
23. HSI Calculator — Heaviness of Smoking Index — `6af46f12a27d8d1d4e990300` — `HsiCalculator`  
24. ICH Score Calculator — `6af46f12a27d8d1d4e990318` — `IchScoreCalculator`  
25. Incidence Rate Calculator — `6af46f12a27d8d1d4e990338` — `IncidenceRateCalculator`  
26. Infectious Disease and Epidemic Calculator (SIR Model) — `6af46f12a27d8d1d4e990339` — `SirModelCalculator`  
27. Injury Severity Score Calculator — `6af46f12a27d8d1d4e990319` — `IssCalculator`  
28. LRINEC Score Calculator — `6af46f12a27d8d1d4e99031a` — `LrinecCalculator`  
29. Maintenance Fluids Calculator — `6af46f12a27d8d1d4e99032c` — `MaintenanceFluidsCalculator`  

**Required fix:** Re-run authorized `npm run tool:assign` (or approved equivalent) per tool with `--id` guardrails after verifying module/registry; ensure `isDeveloped=true` without inventing rows. Investigate why flags flipped.

**Code change?** Not required if modules already complete — **MongoDB flag repair**.  
**Approval?** Follow existing assign/activation policy; preserve `indexable`.

---

## HIGH

### H1. No runtime / browser verification for the 70

**Evidence:** Audit did not run builds, Playwright, or route smoke (policy: BUILD_NOT_AUTHORIZED / BROWSER_RUNTIME_NOT_VERIFIED).

**Required fix:** Authorized focused fixture runs + sample public `/tools/{slug}` + embed checks for high-risk clinical tools (APACHE, SOFA, NIHSS, PECARN, etc.).

**Code?** Only if defects found.  
**Approval?** Testing authorization.

### H2. Catalog vs development-report contradiction

**Evidence:** First-session report claimed Vision/Adjusted Age/Alvarado/APACHE `isDeveloped=true`; live Mongo shows `false`.

**Required fix:** Root-cause who/what cleared `isDeveloped` (script, admin UI, later assign without developed flag).

---

## MEDIUM

### M1. Folder title ≠ Mongo `name` (2 tools)

- Completed `2020 Vision Calculator for 2020` vs Mongo `20/20 Vision Calculator for 2020`  
- Completed `SAPS II Calculator Simplified…` vs Mongo `SAPS II Calculator: Simplified…`

**Required fix:** Align folder label or Mongo display name (cosmetic/ops); slug already matches.

**Code?** Optional. **Mongo?** Optional rename with care. **Approval?** Content/ops.

### M2. Incomplete per-row Git milestone hash table

CSV uses `SEE_GIT_AUDIT` for ui/engine/integration columns.

**Required fix:** Optional ledger regeneration from `git log -- frontend/src/tools/calculators/<module>` for release notes.

### M3. Export filename ≠ componentKey (SIR)

Registry: `SirModelCalculator` → `sir-model/SirCalculator.tsx`.

**Required fix:** None required for function; optional rename for consistency. Document for auditors.

---

## LOW

### L1. RSBI Completed packet lacks prompt/screenshots

Out of 70-batch scope; historical.

### L2. Archival tools have no numeric engines

By design (Vaccine Queue×12, Reopening, Social Distancing, Biden plan). Do not “repair” into live calculators without product change.

---

## Suggested repair order

1. **CRITICAL C1** — re-verify each of 29 modules quickly, then `tool:assign` to set `isDeveloped=true` (preserve indexable/active policy).  
2. **HIGH H1** — fixture + route sampling.  
3. **MEDIUM M1** — title alignment.  
4. Document H2 root cause in Brain/CHANGELOG.

**Do not** move folders out of Completed solely due to the flag bug without confirming code regression.
