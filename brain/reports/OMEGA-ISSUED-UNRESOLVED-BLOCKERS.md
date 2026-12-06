# OMEGA Issued — Unresolved Blockers

**Updated:** 2026-12-07  
**Issued folders remaining:** **0**

## Summary

The 36 Issued calculators present at session start were **MODULE_READY** modules blocked only by MongoDB `tool:assign` failures (`querySrv EBADRESP` on Node’s default DNS for `mongodb+srv`).

Root cause rechecked live:

- Windows / Google DNS resolves Atlas SRV + TXT successfully.
- Node `dns.promises` returns `EBADRESP` for the same records.
- Backend `connectDB()` already retries via process-local resolvers (`9.9.9.9` / `1.1.1.1`) and builds a direct seedlist URI.

Using `npm run tool:assign` (which calls `connectDB`) succeeded for all 36 Issued rows plus Morse Fall Scale. Fresh read-back: **37/37** `isDeveloped=true`, `isActive=true`, `indexable=false` preserved, `componentKey` set.

## Genuine unresolved Issued blockers

**None in `Tools/Issued`.**

Historical evidence-blocked tools (Addiction; Metastatic Prostate Cancer Prognosis) from older reports are **not present** in the current `Tools/Issued` directory and were not part of this queue.

## Residual non-blocking note

- Node default SRV lookup still fails on this workstation; production assign path remains healthy because of `connectDB` fallback.
- Optional owner hardening: set system DNS / Node resolver so primary `mongodb+srv` succeeds without fallback (not required for catalog completion).

## Owner action required

**None** for the resolved Issued batch. Optional: GitHub sync of local commits; SEO/`indexable` review later if desired (currently preserved `false`).
