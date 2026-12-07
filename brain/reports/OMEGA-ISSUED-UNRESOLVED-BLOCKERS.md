# OMEGA Issued — Unresolved Blockers

**Date:** 2026-12-07  
**Issued folders remaining:** **2**

## 1. Construction Beam Load Quiz Calculator

- **Classification:** `OWNER_APPROVAL_REQUIRED`
- **Root cause:** No MongoDB catalog row (`QUIZ_SEARCH=[]` for beam-load / beam-balance patterns).
- **Code status:** Module + registry + tests (3/3) complete.
- **Why not Completed:** Cannot invent `_id`/slug; `tool:assign` requires an existing catalog document.
- **Unblock:** Owner creates or identifies the catalog row → authorized `tool:assign --set-active` → verify `/tools/{slug}` → move folder `Issued → Progress → Completed`.

## 2. Pipe Weight Quiz

- **Classification:** `OWNER_APPROVAL_REQUIRED`
- **Root cause:** No MongoDB catalog row for pipe-weight-quiz.
- **Code status:** Module + registry + tests (3/3) complete.
- **Why not Completed:** Same catalog-identity gate as above.
- **Unblock:** Owner catalog row → `tool:assign` → route verify → queue move.

## Explicit non-actions

- Did **not** fabricate Mongo documents.
- Did **not** move Issued → Completed without activation evidence.
- Did **not** change `indexable` policy.
