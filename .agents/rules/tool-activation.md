---
trigger: always_on
description: "Automatic activation for developed Omega Calculators (ADR-022 + ADR-023)."
---

# Tool activation (Antigravity)

ADR-022 + ADR-023 verified activation. This does not change ADR-016, ADR-017, ADR-018, ADR-019, or ADR-021.

A calculator is not delivered until its existing catalog record is active and `/tools/{slug}` renders the registered component — or an explicit activation blocker is reported.

After the calculator module is complete, verify in this order:

1. Component exists under `tools/calculators/<id>/`.
2. Frontend registry: `keys.ts` (both lists), `registry/index.ts`, `registry/details.ts`.
3. Backend `tool.key.ts` allowlist.
4. MongoDB `componentKey` matches the registered key on the canonical slug.
5. Calculation tests pass.
6. Canonical route `/tools/{slug}` renders (not 404).
7. Set `isDeveloped: true` after successful verification (when the schema has the field).
8. Set `isActive: true` using the existing publishing policy.
9. Set `indexable: true` when eligible and no explicit admin noindex restriction exists.
10. Do not add the slug to a sitemap file. It is included only when `isActive`, `indexable`, `sitemapInclude`, a published SEO draft, and a registered component all hold.
11. Verify website search/category visibility.
12. Verify embed unless explicitly disabled.

Rules:

- Register before activation. Leave `embedEnabled` unset or true; set false only when an admin disables embed.
- Do not activate a catalog row that has no calculator module. Do not create a placeholder component to make a row active.
- Do not turn an admin-disabled, draft, private, or noindex tool back on unless the task says to — report those as activation blockers.
- Do not activate missing, incomplete, or broken calculators.
- An unregistered or empty `componentKey` stays off the public route (`notFound()`).
- Do not add a tool slug to a sitemap file. `/sitemap.xml` is the only sitemap index: static pages, then one urlset per category. Each category file lists that category's tool URLs, including pillar and subpillar tools. A tool URL appears only when `isActive`, `indexable`, `sitemapInclude`, a published SEO draft, and a registered component all hold.

## Mongo assign — single reusable script (locked)

Assign/update an existing catalog row **only** via:

```bash
cd backend && npm run tool:assign -- \
  --slug <slug> \
  --component <ApprovedComponentKey> \
  --id <expectedMongoObjectId> \
  --name "…" \
  --short-description "…" \
  --meta-title "…" \
  --meta-description "…" \
  --expected-pillar null \
  --expected-subpillar null
```

Optional: `--set-active`, `--set-indexable` / `--unset-indexable`, `--no-developed`, `--no-embed`, `--execution client`.

- **Forbidden:** new `backend/src/scripts/assign-*-tool.ts` (or any per-tool one-off assign/lookup/tmp script). Pass tool content as CLI flags to `tool:assign`.
- Keepers in `backend/src/scripts/`: `assign-tool-component.ts`, seeds, publish, admin, currency, category helpers only.
- Default preserve `isActive` / `indexable` / `isFeatured` / pillar / subPillar. Use `--set-active` / `--set-indexable` only when the task explicitly allows it.
- `--id` and `--expected-pillar` / `--expected-subpillar` (use `null` when empty) must match the live row or refuse.
- Register `componentKey` in `tool.key.ts` before running assign: append once to `APPROVED_COMPONENT_KEYS` only. Never grow a giant `||` self-check (see `.agents/rules/tool-key-allowlist.md`).
