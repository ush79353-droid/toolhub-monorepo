# OMEGA Pending Development — Blockers

## Active

### MongoDB Atlas SRV DNS failure (`querySrv EBADRESP`)

- **Observed:** 2026-12-06 during continuous Pending development.
- **Error:** `querySrv EBADRESP _mongodb._tcp.cluster0.pa6smuw.mongodb.net`
- **Impact:** Cannot read catalog `_id` / slug / status; cannot run `npm run tool:assign`; cannot complete activation gate.
- **Affected:** APRI, AST/ALT Ratio, FIB-4, Child-Pugh, MELD, Maddrey, Lille, NAFLD, CDAI (modules + registry complete; Issued pending assign).
- **Required:** Restore DNS/SRV resolution to Atlas (or provide a working URI), then for each Issued tool: look up `_id`, run `tool:assign` with `--expected-pillar null --expected-subpillar null`, preserve `indexable`, set developed/active per policy, verify read-back.

## Resolved

(none yet)
