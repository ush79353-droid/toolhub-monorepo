# OMEGA Completed — Defects and Fixes

**Date:** 2026-12-07

## Critical / High / Medium defects found

| ID | Tool | Severity | Defect | Fix | Re-verify |
| --- | --- | --- | --- | --- | --- |
| D1 | Construction Floor Joist Calculator | **High** (blocks production build) | `FloorJoistForm.tsx` imported type `FloorJoistFieldErrors` from `./validation`, which only re-imports it privately from `./types` — Next.js `tsc` failed | Import type from `./types` | Frontend production build **PASS** |

## Non-defects / noise

| Item | Notes |
| --- | --- |
| First 6 browser QA timeouts | Cold-start under concurrent `next build` + turbopack; **retry PASS** with 120s timeout |
| ESLint `prefer-const` warnings | Unrelated modules; did not fail build |
| Issued quizzes | Not Completed defects — catalog identity missing (see Issued reports) |

## Scan

Ripgrep for other `type *FieldErrors … from './validation'` patterns under calculators returned **no remaining matches** after D1.
