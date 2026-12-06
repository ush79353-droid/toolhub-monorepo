# OMEGA Pending Development — Blockers

## Active

### MongoDB Atlas SRV DNS failure (`querySrv EBADRESP`)

- **Observed:** 2026-12-06 during continuous Pending development.
- **Error:** `querySrv EBADRESP _mongodb._tcp.cluster0.pa6smuw.mongodb.net`
- **Impact:** Cannot read catalog `_id` / slug / status; cannot run `npm run tool:assign`; cannot complete activation gate; cannot move Issued→Completed.
- **Affected (all modules + registry complete):**
  1. APRI Calculator — `ApriCalculator` / `apri-calculator`
  2. AST/ALT Ratio Calculator — `AstAltRatioCalculator` / `ast-alt-ratio-calculator`
  3. FIB-4 Calculator — `Fib4Calculator` / `fib-4-calculator`
  4. Child-Pugh Calculator — `ChildPughCalculator` / `child-pugh-calculator`
  5. MELD Calculator — `MeldCalculator` / `meld-calculator`
  6. Maddrey DF Calculator — `MaddreyDiscriminantFunctionCalculator` / `maddreys-discriminant-function-calculator`
  7. Lille Score Calculator — `LilleScoreCalculator` / `lille-score-calculator`
  8. NAFLD Fibrosis Score — `NafldFibrosisScoreCalculator` / `nafld-fibrosis-score-calculator`
  9. CDAI Calculator — `CdaiCalculator` / `cdai-calculator`
  10. Alzheimer's Life Expectancy — `AlzheimersLifeExpectancyCalculator` / `alzheimers-life-expectancy-calculator`
- **Required:** Restore DNS/SRV resolution to Atlas (or provide a working URI), then for each Issued tool: look up `_id`, run `tool:assign` with `--expected-pillar null --expected-subpillar null`, preserve `indexable`, set developed/active per policy, verify read-back, move Issued→Completed.

## Resolved

(none yet)
