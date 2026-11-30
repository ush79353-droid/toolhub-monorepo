# OMEGA — MongoDB `isDeveloped` Flag Root Cause

**Date:** 2026-11-30  
**Branch:** `Un-Completed-Tools` (HEAD `4fa03e266`)  
**Mission:** 70-tool batch ultimate repair

## Observed initial audit state (historical)

Independent audit (`OMEGA-70-TOOL-BATCH-FINAL-INDEPENDENT-AUDIT.md`) classified **29** batch tools as `FAIL` with:

- `componentKey` correctly assigned
- `isActive = true`
- `isDeveloped = false`
- `indexable = false`

Pattern name: `ACTIVE_WHILE_UNDEVELOPED`.

## Live re-verification (this session, before any writes)

Live MongoDB read-back of the exact 29 `_id`s:

| Metric | Value |
| --- | ---: |
| Found | 29/29 |
| `isDeveloped === true` | 29 |
| Still `ACTIVE_WHILE_UNDEVELOPED` among the 29 | 0 |
| Full batch of 70 `isDeveloped === true` | 70 |
| Full batch `indexable === true` | 0 |
| Full batch empty `componentKey` | 0 |

**Conclusion:** By the start of this repair session, the 29 flags were already corrected in Mongo. No additional catalog writes were required for those IDs.

## Evidence reviewed

1. `backend/src/scripts/assign-tool-component.ts` — sets `isDeveloped=true` unless `--no-developed`; post-save lean read-back refuses success if `isDeveloped !== true`.
2. `backend/src/modules/tools/tool-audit.service.ts` — `saveDevelopmentAudit` previously bulk-wrote `isDeveloped` from filesystem/manifest audit rows; comment documents prior wipe of developed flags when scans false-negatived.
3. Commit `4fa03e266` — `fix(tools): prevent isDeveloped false regressions from audit sync`
   - Adds protection: skip `isDeveloped=false` updates when the tool already has an approved `componentKey`.
   - Strengthens assign script read-back postconditions.
   - Frontend `classify.ts` aligned to suppress destructive false classifications for registered keys.
4. Schema / assign workflow: default developed path is true on successful assign; regression was **downstream of assign**, not assign failing to set the flag.

## Confirmed root cause

**CONFIRMED:** Admin/filesystem development-audit sync wrote `isDeveloped=false` for registered tools when the source scan missed or misclassified component files (stale scan, export alias, unavailable index). That overwrote previously successful `tool:assign` outcomes without requiring a failed assign.

SIR Model was an explicit false-negative case: module exists as `SirCalculator.tsx` while key is `SirModelCalculator` — audit tooling expected a filename match and marked undeveloped.

Classification: not a concurrency race; not schema default corruption; not seed recreation of the 29 rows in this investigation window.

## Assignment workflow behavior (current)

- Successful `npm run tool:assign` persists `isDeveloped=true` and verifies via fresh `findById` read-back.
- Audit sync must not flip developed→false for approved `componentKey` rows (`tool-audit.service.ts` guard).

## Applied prevention fix

Already present on HEAD `4fa03e266` (local commit). This session did **not** re-commit that fix.

No new source change required for prevention beyond verifying the guard remains in place.

## Regression checks this session

- Live 70/70 `isDeveloped=true`, `indexable=false` preserved.
- Backend `npm run type-check` PASS.
- Backend `npm run build` PASS.
- Assign script postcondition code present (read).

## Before/after MongoDB read-back

| Scope | Before (audit CSV) | After (live this session) |
| --- | --- | --- |
| 29 flag-fail IDs | `isDeveloped=false` | `isDeveloped=true` |
| Batch ACTIVE_WHILE_UNDEVELOPED | 29 | 0 |
| `indexable` | false | false (unchanged) |

## Remaining risks

- Global catalog still had ~60 non-batch `isActive && !isDeveloped` rows at first probe (outside the 70). Out of scope unless authorized.
- Future audit scanners that invent new write paths bypassing `tool-audit.service.ts` could regress again.
- Filename≠componentKey aliases (e.g. SIR) can still confuse naïve scanners; registry binding is authoritative.

## Verdict

`FLAG_REGRESSION_ROOT_CAUSE_CONFIRMED` — filesystem/admin audit sync false-negatives.  
`PREVENTION_FIX_PRESENT` on `4fa03e266`.  
`29_REPAIR_WRITES_NOT_NEEDED` — already true at session start.
