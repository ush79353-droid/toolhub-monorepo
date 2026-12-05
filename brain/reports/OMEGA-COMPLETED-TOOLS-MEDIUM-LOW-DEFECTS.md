# OMEGA Completed Tools — Medium / Low Defects & Observations

**Audit date:** 2026-12-05  
**Scope:** 29 Completed calculators

## MEDIUM

None identified in this audit pass.

## LOW

### L1 — Duplicate entries in `APPROVED_COMPONENT_KEYS` (`tool.key.ts`)

- **Tools:** BASDAI, Beighton, Berg Balance  
- **Keys:** `BasdaiScoreCalculator`, `BeightonScoreCalculator`, `BergBalanceTestCalculator`  
- **Evidence:** Each key appears **twice** inside `APPROVED_COMPONENT_KEYS` (batch insert region + later alphabetical region). Confirmed by regex count on APPROVED block = 2.  
- **Impact:** Allowlist still accepts the key; self-check loop passes the duplicate. Hygiene / future merge conflict risk.  
- **Recommended fix (separate repair session):** Keep a single entry per key in `APPROVED_COMPONENT_KEYS`.

### L2 — Glycemic Index food catalog completeness

- **Tool:** Glycemic Index Calculator  
- **Issue:** Implementation uses a curated food extract. Full International Tables completeness vs Omni screenshot food list was **not** exhaustively cross-checked food-by-food.  
- **Band classification** (≤55 / 56–69 / ≥70) independently verified PASS.  
- **Recommended fix:** Optional repair pass to diff curated list against screenshot/source table if product requires Omni-complete foods.

## INFO

### I1 — Deep interactive browser QA not run

- All 29 tools: `Browser QA Status = NOT_RUN`.  
- No local Next.js interactive session exercised in this audit.  
- Route/registry/code/Mongo evidence still collected.

### I2 — Clinical / educational limitation (by design)

- Medical scores (Aldrete, BASDAI, Beighton, Berg, Centor, DASI, Diabetes Risk, EASI, ESS, Pediatric ESS, FSS, Free T, HOMA/QUICKI, STOP-BANG, Warsaw, A1c/eAG, AHI) disclose educational-only disclaimers.  
- **Technical formula verification ≠ clinical validation / clinical sign-off.**

### I3 — Accepted distinct sleep-timing family

- Related but separate catalog identities: 90-Minute Sleep Cycle, Sleep Cycle, Sleep Time, Wake Up, Circadian Rhythm, REM Sleep.  
- Overlapping ~90 min arithmetic is intentional product differentiation, not an identity collision.

### I4 — Unrelated working-tree noise

- Pre-existing unstaged edits to `brain/NEW_TOOL_DEVELOPMENT_PLAYBOOK.md` and `brain/TOOL_DETAIL_PAGE_STANDARDS.md` were **not** part of this audit and were not modified.
