# OMEGA — MongoDB isDeveloped Flag Root Cause

## Observed initial state (this session live readback)

- Historical independent audit: 29 tools with `componentKey` assigned, `isActive=true`, `isDeveloped=false`, `indexable=false`.
- Live MongoDB readback for those exact 29 `_id` values: **all 29 already `isDeveloped=true`**, `isActive=true`, `indexable=false`.
- Full original 70 batch: **70/70 matched**, `activeUndevelopedCount=0`, `indexableTrueCount=0`.

## Evidence reviewed

- `backend/src/scripts/assign-tool-component.ts` — sets `isDeveloped=true` unless `--no-developed`; **read-back refuses success** if developed flag missing.
- `backend/src/modules/tools/tool-audit.service.ts` `saveDevelopmentAudit` — previously could write `isDeveloped=false` from filesystem/manifest false-negatives with `timestamps: false`.
- Current guard (present in tree): refuses `isDeveloped=false` updates for tools that already have an **approved** `componentKey`.

## Confirmed or unconfirmed root cause

**Confirmed mechanism (historical wipe risk):** filesystem/manifest development audits calling `saveDevelopmentAudit` could clear `isDeveloped` on false-negative module detection (export alias / path mismatch / stale scan), without bumping `updatedAt`.

**This session:** flags already restored before repair writes; therefore no Mongo updates were required for the 29. Historical who-wrote-last for each of the 29 cannot be proven from available audit fields → partial history remains `FLAG_REGRESSION_ROOT_CAUSE_UNCONFIRMED` for per-document write attribution, while the **systemic wipe path is confirmed and guarded**.

## Assignment workflow behavior

- Authorized path: `npm run tool:assign` with ID/pillar guards + developed read-back.
- Audit path: guarded against approved-key undevelop regressions.

## Applied prevention fix

- No new code required this session for assign (read-back already present).
- Audit guard already present; verified in source.
- Frontend TypeScript blockers from actions-bar codemod leftovers were repaired separately so release builds pass.

## Regression checks

- Live 70/70: zero active-while-undeveloped.
- Backend `tsc` / `build` pass.
- Frontend `tsc` / `build` pass after codemod cleanup.

## Before/after MongoDB read-back

- Before repair attempts: 29/29 already developed.
- After: unchanged (NOOP_ALREADY_CORRECT).

## Remaining risks

- Catalog may still contain **other** active+key+undeveloped tools **outside** this 70 batch (noted in earlier investigation). Out of scope unless separately authorized.
- Shared React hydration warning observed in Next.js overlay (Container/layout) — MEDIUM, calculator interaction still worked (APACHE score computed).
