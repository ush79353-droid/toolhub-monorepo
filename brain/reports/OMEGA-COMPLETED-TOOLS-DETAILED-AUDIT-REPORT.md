# OMEGA Completed Tools — Detailed Audit Report

**Date:** 2026-12-05  
**Auditor mode:** Independent read-only  
**Completed folders:** 29 (entire directory)  
**HEAD observed:** `f06747119` (no commits made)

## Method

For every folder in `Tools/Completed`:

1. Confirmed `prompt.txt` + ≥1 screenshot present.  
2. Mapped slug / `componentKey` / Mongo `_id` from live read-only Mongo + registries.  
3. Located ADR-018 module under `frontend/src/tools/calculators/...`.  
4. Verified `keys.ts` (APPROVED+REGISTERED), `index.ts` lazy import, `details.ts`, `backend/.../tool.key.ts`.  
5. Executed existing `calculation.test.ts` (29/29 PASS).  
6. Ran **independent** fixtures in `OMEGA-COMPLETED-TOOLS-FORMULA-VERIFICATION.csv` (30/30 PASS) — expected values from published formulas / prompt fixtures, not copied from test assertions.  
7. Browser deep QA: **NOT_RUN** (no interactive Next session).  

---

## Per-calculator summaries

### 1. 90 Minute Sleep Cycle Calculator
- **Slug/Key/ID:** `90-minute-sleep-cycle-calculator` / `NinetyMinuteSleepCycleCalculator` / `…0355`  
- **Source:** `frontend/src/tools/calculators/ninety-minute-sleep-cycle/`  
- **Expected:** Bidirectional cycle schedule; latency 15; custom lengths; Shen panel.  
- **Formula:** wake/bed = ±(latency + N×cycle); fixture wake 07:00 /15 /5 → **23:15** PASS.  
- **Mongo:** developed/active; indexable false.  
- **Classification:** PASS_WITH_WARNINGS (browser NOT_RUN; educational mortality panel).

### 2. A1c Calculator – Hemoglobin A1c to Average Blood Sugar
- **Slug/Key/ID:** `a1c-calculator-hemoglobin-a1c-to-average-blood-sugar` / `A1cHemoglobinCalculator` / `…034b`  
- **Formula:** ADAG `eAG = 28.7×A1c − 46.7`; A1c 7% → **154.2** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 3. AHI Calculator - Apnea-Hypopnea Index
- **Slug/Key/ID:** `ahi-calculator-apnea-hypopnea-index` / `AhiCalculator` / `…0356`  
- **Formula:** `(apneas+hypopneas)/hours`; 20+10 / 6 → **5** PASS; adult bands coded.  
- **Classification:** PASS_WITH_WARNINGS.

### 4. Aldrete Score Calculator
- **Slug/Key/ID:** `aldrete-score-calculator` / `AldreteScoreCalculator` / `…0341`  
- **Formula:** five categories 0–2 (1970 color form); all-2 → **10** PASS.  
- **Classification:** PASS_WITH_WARNINGS (educational PACU score).

### 5. BASDAI Score Calculator
- **Slug/Key/ID:** `basdai-score-calculator` / `BasdaiScoreCalculator` / `…0342`  
- **Formula:** Garrett `(Q1+Q2+Q3+Q4+(Q5+Q6)/2)/5`; 6,6,6,0,8,8 → **5.2** PASS.  
- **Defect:** LOW — duplicate APPROVED key listing.  
- **Classification:** PASS_WITH_WARNINGS.

### 6. Beighton Score Calculator
- **Slug/Key/ID:** `beighton-score-calculator` / `BeightonScoreCalculator` / `…0343`  
- **Formula:** 9 binary maneuvers; all yes → **9** PASS.  
- **Defect:** LOW — duplicate APPROVED key.  
- **Classification:** PASS_WITH_WARNINGS.

### 7. Berg Balance Test Calculator
- **Slug/Key/ID:** `berg-balance-test-calculator` / `BergBalanceTestCalculator` / `…0344`  
- **Formula:** 14×0–4; all 4 → **56** PASS.  
- **Defect:** LOW — duplicate APPROVED key.  
- **Classification:** PASS_WITH_WARNINGS.

### 8. Blood Sugar Converter
- **Slug/Key/ID:** `blood-sugar-converter` / `BloodSugarConverter` / `…034c`  
- **Formula:** factor **18.018**; 180 mg/dL → mmol PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 9. Centor Score Calculator (Modified - McIsaac)
- **Slug/Key/ID:** `centor-score-calculator-modifiedmcisaac` / `CentorMcIsaacCalculator` / `…0345`  
- **Formula:** McIsaac −1…5; all positive + age 3–14 → **5** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 10. Circadian Rhythm Calculator
- **Slug/Key/ID:** `circadian-rhythm-calculator` / `CircadianRhythmCalculator` / `…0357`  
- **Formula:** bedtime = wake − latency − N×90; **23:15** PASS.  
- **Note:** Timing arithmetic — not circadian phase measurement (disclaimer present).  
- **Classification:** PASS_WITH_WARNINGS.

### 11. DASI Calculator (Duke Activity Status Index)
- **Slug/Key/ID:** `dasi-calculator-duke-activity-status-index` / `DasiCalculator` / `…0346`  
- **Formula:** Hlatky weights sum max **58.2**; VO₂ = 0.43×DASI+9.6 PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 12. Diabetes Risk Calculator
- **Slug/Key/ID:** `diabetes-risk-calculator` / `DiabetesRiskCalculator` / `…034d`  
- **Formula:** Stern logistic coefficients independently recomputed → probability match PASS.  
- **Classification:** PASS_WITH_WARNINGS (population model; not individual clinical prediction).

### 13. EASI Score Calculator
- **Slug/Key/ID:** `easi-score-calculator` / `EasiScoreCalculator` / `…0347`  
- **Formula:** area×severity×age multiplier; adult HN A1 sev4 → **0.4** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 14. Epworth Sleepiness Scale Calculator
- **Slug/Key/ID:** `epworth-sleepiness-scale-calculator` / `EpworthSleepinessScaleCalculator` / `…0358`  
- **Formula:** 8×0–3; all 3 → **24** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 15. Estimated Average Glucose Calculator
- **Slug/Key/ID:** `estimated-average-glucose-calculator` / `EstimatedAverageGlucoseCalculator` / `…034f`  
- **Formula:** same ADAG as A1c module; A1c 7 → **154.2** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 16. Fatigue Severity Scale Calculator
- **Slug/Key/ID:** `fatigue-severity-scale-calculator` / `FatigueSeverityScaleCalculator` / `…0348`  
- **Formula:** mean of 9 Likert 1–7; all 7 → **7** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 17. Free Testosterone Calculator — with Bioavailable Levels
- **Slug/Key/ID:** `free-testosterone-calculator-with-bioavailable-levels` / `FreeTestosteroneCalculator` / `…0349`  
- **Formula:** Vermeulen quadratic; TT 500 / SHBG 30 / Alb 4.3 → free>0, free&lt;TT, bio&gt;free PASS (sanity + algebra path).  
- **Classification:** PASS_WITH_WARNINGS.

### 18. Glycemic Index Calculator
- **Slug/Key/ID:** `glycemic-index-calculator` / `GlycemicIndexCalculator` / `…0350`  
- **Formula:** band classify 55/56/70 → low/medium/high PASS.  
- **Defect:** LOW — curated food list completeness vs full tables not exhaustively verified.  
- **Classification:** PASS_WITH_WARNINGS.

### 19. Glycemic Load Calculator
- **Slug/Key/ID:** `glycemic-load-calculator` / `GlycemicLoadCalculator` / `…0351`  
- **Formula:** `GI×carbs/100`; 70×20/100 → **14** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 20. HOMA-IR Calculator - Insulin Resistance
- **Slug/Key/ID:** `homa-ir-calculator-insulin-resistance` / `HomaIrCalculator` / `…0352`  
- **Formula:** `I×G/405`; 10×100/405 PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 21. Pediatric Epworth Sleepiness Scale Calculator
- **Slug/Key/ID:** `pediatric-epworth-sleepiness-scale-calculator` / `PediatricEpworthSleepinessScaleCalculator` / `…0359`  
- **Formula:** ESS-CHAD 8 items; all 3 → **24** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 22. QUICKI Calculator
- **Slug/Key/ID:** `quicki-calculator` / `QuickiCalculator` / `…0353`  
- **Formula:** `1/(log10 I + log10 G)`; I10 G100 → **≈0.333** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 23. REM Sleep Calculator
- **Slug/Key/ID:** `rem-sleep-calculator` / `RemSleepCalculator` / `…035a`  
- **Formula:** onset + N×cycle; 23:00+15+5×90 wake → **06:45** PASS.  
- **Classification:** PASS_WITH_WARNINGS (illustrative; not PSG).

### 24. Sleep Cycle Calculator
- **Slug/Key/ID:** `sleep-cycle-calculator` / `SleepCycleCalculator` / `…035b`  
- **Formula:** bidirectional; wake 07:00 /15 /5 → **23:15** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 25. Sleep Debt Calculator
- **Slug/Key/ID:** `sleep-debt-calculator` / `SleepDebtCalculator` / `…035c`  
- **Formula:** desired×7 − weekly sum; Mon 5 + 6×7.5 vs 7.5 → debt **2.5** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 26. Sleep Time Calculator
- **Slug/Key/ID:** `sleep-time-calculator` / `SleepTimeCalculator` / `…035d`  
- **Formula:** wake→bedtimes; **23:15** PASS.  
- **Classification:** PASS_WITH_WARNINGS.

### 27. STOP-BANG Calculator
- **Slug/Key/ID:** `stop-bang-calculator` / `StopBangCalculator` / `…035e`  
- **Formula:** 8-item Chung; all yes → **8**; BMI=35 → B item **0** (strict &gt;35) PASS.  
- **Classification:** PASS_WITH_WARNINGS (screening only).

### 28. Wake Up Calculator
- **Slug/Key/ID:** `wake-up-calculator` / `WakeUpCalculator` / `…035f`  
- **Formula:** bidirectional; **23:15** / sleep@23:00 → 05:15/06:45/08:15 family verified via related fixtures.  
- **Classification:** PASS_WITH_WARNINGS.

### 29. Warsaw Method Calculator
- **Slug/Key/ID:** `warsaw-method-calculator` / `WarsawMethodCalculator` / `…0354`  
- **Formula:** CE=(9F+4P)/10; insulin=CE/IC; FPU=(9F+4P)/100; F20 P30 IC10 → **3 U / 3 FPU** PASS.  
- **Classification:** PASS_WITH_WARNINGS (estimate; not dosing order).

---

## Systemic notes

- No FAIL / BLOCKED overall classifications in Completed.  
- Issued queue (DKA, Gut Microbiome) is **out of Completed scope** but remains the only open blockers for the prior Pending batch.  
- Full frontend/backend production builds were **not** re-run in this audit (focused engine tests + `tool.key` self-check only).
