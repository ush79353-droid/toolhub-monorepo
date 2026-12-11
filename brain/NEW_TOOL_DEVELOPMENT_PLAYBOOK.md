# New Tool Development Playbook — OmegaCalculators

Practical workflow for every new calculator / tool detail page.  
**Master visual & architectural reference:** Auto Loan Calculator (`/tools/auto-loan-calculator`) — see `TOOL_DETAIL_PAGE_STANDARDS.md`.

Do not redesign the page shell. Do not invent a second sticky/SEO/ads/embed system. Tool-specific math and copy are free to differ.

Module layout is locked in `ARCHITECTURE.md` §7 (ADR-018). Page design is locked in `TOOL_DETAIL_PAGE_STANDARDS.md` (ADR-016). The module lock does not restyle the page.

---

## Mandatory checklist

A new calculator is not done until every gate below is true, in this order. Details are in the steps that follow.

1. **Screenshot-First functional scope (ADR-023)** — Screenshot inputs and outputs identified. Only necessary fields included. No unnecessary advanced settings or unrequested modes. Currency selector included only when justified. Results appropriately compact. Auto Loan is the **visual master, NOT the functional master**.
1b. **Page copy & media (ADR-028)** — Intro/guide/FAQ stay short and tool-related at reference density (no long essays). If the reference shows an explanatory image/diagram, include an original equivalent; never scrape copyrighted art.
2. **Architecture** — Folder matches `ARCHITECTURE.md` §7.2. Registered in `keys.ts`, `registry/index.ts`, `registry/details.ts`, and `backend/.../tool.key.ts`. No new `page.tsx`. Unregistered keys 404.
3. **Reusable components** — Page shell, `ToolWorkspace`, `StickyCalculatorAside`, `TableOfContents`, `ToolDetailSidebar`, clipboard, and download are reused. Nothing copied into the new folder.
4. **Pure calculation engine** — Formulas live in `calculation.ts` with no React, DOM, or Next imports.
5. **Validation** — Input checks live in `validation.ts` and block invalid results.
6. **Tests** — `calculation.test.ts` fails if the engine breaks. Run it.
7. **SEO** — Metadata comes from `generateMetadata` + `lib/seo/tool-seo.ts`. Do not add the slug to a sitemap file. No metadata hardcoded in the calculator.
8. **Embed** — `/embed/{slug}` renders the same component with `presentation="embed"`. No ads. `noindex` comes from the shared embed route.
9. **Responsive QA** — Check 375, 768, 1024, and 1280. Calculator first below `lg`. No horizontal overflow.
10. **Currency** — Follow the checklist in Step 19b and ADR-023. Denomination and conversion are different. Include currency selector ONLY when reference requires it.
11. **Activation** — Follow Step 19c (ADR-022 + ADR-023 verified activation). After module, registry, tests, and `/tools/{slug}` succeed: set `isDeveloped`, `isActive`, and `indexable` when eligible. Report admin-disabled/noindex blockers instead of overriding them. Do not activate a placeholder. A calculator is not delivered until the public route works for testing.
12. **Temporary file cleanup (ADR-025)** — Prefer existing utilities; keep any temps outside the repo when possible; delete only this task’s temps after `git status --short`; never `git clean -fd` / project `rm -rf` / Git reset. Final report must include `Temporary files cleaned: YES/NO`.

Then finish accessibility, type-check, lint, and the Brain update (steps 16–19). Under ADR-019, land the delivery as three commits: UI; engine + tests (+ FX when applicable); registration/SEO/activation + Brain/cleanup last — then one auto-push (no network retry).

---

## Step 1 — Read shared Brain & rules

Mandatory before coding:

1. `AGENTS.md`
2. `brain/README.md`, `CURRENT_STATE.md`, `ARCHITECTURE.md`
3. `brain/TOOL_DETAIL_PAGE_STANDARDS.md` (this master lock)
4. This playbook
5. `brain/CALCULATOR_STANDARDS.md`, `DESIGN_SYSTEM.md`, `SEO_STANDARDS.md`, `EMBED_STANDARDS.md`, `AD_STANDARDS.md`
6. `.cursor/rules/ponytail.mdc` (or `.agents/rules/ponytail.md`) — minimal diffs

Also: `git status` / fetch; do not overwrite unrelated work.

---

## Step 2 — Inspect the master Auto Loan Calculator reference (Visual Master only)

Open `/tools/auto-loan-calculator` (local or staging) and skim:

- Shared page: `frontend/src/app/(website)/tools/[slug]/page.tsx`
- Calculator aside: `StickyCalculatorAside.tsx` + sticky right `ToolDetailSidebar`
- Auto Loan as visual UI pattern: `frontend/src/tools/calculators/auto-loan/`
- Registry: `frontend/src/tools/registry/`

**Critical Rule (ADR-023):** Auto Loan is our **visual design master**, NOT our **functional master**.
- Reuse its approved colors, typography, form input dimensions (`h-11`), spacing, card styling, and tool-detail page shell.
- Do NOT automatically copy its currency dropdown, field count, advanced drawers, charts, or payment dashboards into other calculators. Every calculator's functional scope is determined strictly by its reference screenshot. Confirm you will reuse the visual shell, not fork it.

---

## Step 3 — Verify MongoDB catalog record

- Tool exists in catalog with correct **slug**, **category**, **status**, SEO fields (optional).
- `componentKey` will match frontend allowlist when you ship UI.
- `embedEnabled`: omit or `true` for default-on; only set `false` to disable.

---

## Step 4 — Identify category & slug

- Public URL = `/tools/{slug}` (and `/embed/{slug}` when eligible).
- Category drives breadcrumbs / related / directory grouping.
- Slug must be stable; update sitemap allowlist when implementing.

---

## Step 5 — Research & validate math

- Document formulas, edge cases (zero rates, rounding, units).
- Prefer standard library / existing shared helpers over new deps.
- Keep domain logic out of React components.

---

## Step 6 — Implement the calculation engine separately

Use the locked folder in `ARCHITECTURE.md` §7.2 (same shape as Loan, ARM, RREF, and 0-60):

```text
frontend/src/tools/calculators/{tool-id}/
  {Tool}Calculator.tsx
  {Tool}Form.tsx
  {Tool}Results.tsx
  {Tool}GuideArticle.tsx
  detail.tsx
  content.ts
  types.ts
  calculation.ts          # pure functions
  validation.ts           # pure checks
  calculation.test.ts
```

Name the engine `calculation.ts`. Do not add `engine.ts` or `math.ts` as a second home for the formula. Export pure `calculate*` functions with no DOM, React, or Next imports.

---

## Step 7 — Add calculation unit tests

- Smallest assert-based tests that fail if math breaks (Ponytail).
- Cover happy path + key edge cases.
- Run before claiming Done.

---

## Step 8 — Build calculator UI with shared components

Reuse:

- `h-11` controls, `text-[13px] font-medium text-accent` labels
- Currency via shared `CurrencySelect` when money display applies
- Clipboard / download helpers
- Card: `rounded-2xl border border-border bg-white` + Loan elevation shadow on public page
- Put **Embed** in `headerActions` (not above the card)

Do not copy loan-specific fields. Match visual density and alignment.

---

## Step 9 — Register in both allowlists and both loaders

1. Add `componentKey` to `REGISTERED_COMPONENT_KEYS` and `APPROVED_COMPONENT_KEYS` in `frontend/src/tools/registry/keys.ts`.
2. Add the same string to `backend/src/modules/tools/tool.key.ts` and its direct-run self-check.
3. Add one static `lazy()` `import()` in `registry/index.ts` (calculator chunk only).
4. Set the Mongo `componentKey` to that string.

An active tool whose key is not registered calls `notFound()` on `/tools/[slug]`. It does not fall back to sample content.

---

## Step 10 — Use shared Tool Detail Page layout

1. Add `detail.tsx` exporting `toolPageDetail` and a static `import()` in `tools/registry/details.ts` only. The calculator chunk stays in `registry/index.ts` (step 9). Do not also lazy-load `detail.tsx` from `index.ts`.
2. Do not create a parallel `app/tools/my-tool/page.tsx` unless ADR says otherwise.
3. Intro H1 + description come from catalog / page shell — keep one H1.

---

## Step 11 — Dynamic admin-driven SEO

- Rely on `generateMetadata` + `lib/seo/tool-seo.ts`
- Never hardcode title/description/canonical inside the calculator component
- Ensure production `NEXT_PUBLIC_SITE_URL` (no localhost canonicals)
- Do not add the slug to a sitemap file. A published, active, indexable tool with `sitemapInclude` and a registered component is added by `GET /catalog/sitemap`. `robots.ts` does not list slugs.

---

## Step 12 — Educational content

- Original, topic-specific article (H2/H3 hierarchy)
- TOC ids match section anchors (`scroll-mt-24`)
- Formula boxes / examples / FAQ as appropriate
- Related tools via existing `RelatedCatalogTools` (implemented links only)

---

## Step 13 — Inherit advertisements

- No per-calculator `AdSlot` forks for the same placements
- Shared page already mounts top / middle / bottom
- No ads inside calculator results or embed

---

## Step 14 — Inherit Embed System

- Eligible when catalog allows embed (`resolveEmbedEnabled`)
- Dialog already available via page `headerActions` for registered tools
- Verify `/embed/{slug}` renders calculator-only (no ads)

---

## Step 15 — Verify mobile & desktop

Check at least: 375, 768, 1024, 1280.

- Calculator first below `lg`; sticky + two-column at `lg`+
- No horizontal overflow; tables scroll or Full View

---

## Step 16 — Accessibility

- Labels / `htmlFor`, keyboard to all controls
- Focus visible; dialogs trap focus
- FAQ buttons expandable; tables have headers

---

## Step 17 — Quality gates

From `frontend/` (and `backend/` if API touched):

- `npm run type-check`
- `npm run lint`
- Calculation tests
- `npm run build` when releasing

---

## Step 18 — Update Project Brain

Closing commit of the calculator sequence (or the only commit when the tool is small):

- `CURRENT_STATE.md`, `TASKS.md`, `CHANGELOG.md`
- `FRONTEND.md` / `CALCULATOR_STANDARDS.md` if registry or patterns changed
- `DECISIONS.md` only for architectural exceptions

ADR-016 (Auto Loan visual shell) and ADR-018 (calculator module) stay in force. This step does not restyle the page or change the folder layout.

---

## Step 19 — Three commits and single-try push

ADR-019. After the calculator is complete and verified, create exactly three meaningful commits, then run **one** `git push`. If that push fails for network/connectivity reasons, report the error and do not retry. Never force-push. If development is skipped or blocked, create no unnecessary commits.

Example, using the tool name in place of `calculator`:

1. `feat(calculator): add calculator UI fields and layout`
2. `feat(calculator): add calculation engine tests and results`
3. `feat(calculator): register activate SEO and Brain cleanup`

| Commit | Includes |
| :--- | :--- |
| 1 — UI | Calculator UI, components, fields, and layout (`detail.tsx` shell, form/results presentation). No registry, sitemap, or Mongo activation. |
| 2 — Engine & tests | `calculation.ts`, `validation.ts`, results wiring, `calculation.test.ts`, and Phase 2 FX where applicable. When FX is not used, ship tests with the engine — do not invent an empty FX-only commit. No registry, Mongo, or Brain docs. |
| 3 — Registration, activation & Brain | Frontend/backend registration, sitemap eligibility path, authorized MongoDB `tool:assign` / activation, SEO, Brain docs (`CURRENT_STATE.md`, `TASKS.md`, `CHANGELOG.md`, ADRs), temporary-file cleanup, and final delivery cleanup — always last. |

Rules:

- Exactly three meaningful commits. No empty, duplicate, padded, or artificial commits.
- Do not register or activate Mongo before the UI and engine/tests commits exist for that tool.
- Run engine tests before or with commit 2; run route/activation checks before or with commit 3.
- Use Conventional Commit subjects. Stage only this calculator/task's files. Never include colleague or unrelated files.
- After commit 3 succeeds, auto-push once. The delivery report lists all three commit hashes separately, the checks run, and the push outcome.

---

## Step 19b — Currency integration checklist

Read ADR-017 and `ARCHITECTURE.md` §7.7 before choosing.

- [ ] Decide which mode this calculator uses. Denomination: all money inputs are already in the selected currency, and the selector only changes `CurrencySelect` formatting. Conversion: at least one amount is translated between currencies.
- [ ] Denomination calculators reuse `currency.ts` and `CurrencySelect`. They show that the selection does not change the exchange rate. They do not fetch rates.
- [ ] Conversion calculators do not call ExchangeRate-API, do not add a cron, and do not add a collection. They read the latest `CurrencyRate` through the shared Next.js server → Express path.
- [ ] Formula: `converted = amount * rate[target] / rate[source]`. The stored base rate is 1. Round the money result once to the target's minor units. Leave non-money numbers unchanged.
- [ ] One rate snapshot per page load. Do not request rates again on each input change.
- [ ] Show `fetchedAt`. If it is older than 48 hours, say the rate is stale and still use it. If a code is missing, stop the conversion and do not invent a rate.
- [ ] `calculation.ts` stays free of Mongo, HTTP, and React. Pass the already loaded rates in.

---

## Step 19c — Activation checklist

ADR-022 + ADR-023 verified automatic activation. Do this after the module, tests, registry, and guide exist. Do it before calling the calculator delivered.

- [ ] The catalog already has one row for the canonical slug. Update that row. Do not insert a second tool.
- [ ] Component folder exists; `componentKey` matches `keys.ts` (both lists), `registry/index.ts`, `registry/details.ts`, and `backend/.../tool.key.ts`.
- [ ] Calculation tests passed. MongoDB `componentKey` matches the registered key.
- [ ] `/tools/{slug}` returns the calculator, not 404. `/embed/{slug}` renders when embed is eligible.
- [ ] After those checks: `isDeveloped` true (when on schema), `isActive` true under publishing policy, `executionType` `client`.
- [ ] `indexable` true when eligible and no explicit admin noindex restriction exists; otherwise report the blocker.
- [ ] `embedEnabled` omitted or true. Set false only when an admin disables embed.
- [ ] Do not add the slug to a sitemap file. Confirm `isActive`, `indexable`, and `sitemapInclude`. A published SEO draft plus a registered component puts the URL in that pillar's sitemap. Confirm category/search visibility.
- [ ] A missing module, missing registry key, empty `componentKey`, or broken calculator stays inactive. Admin-disabled / draft / private / noindex decisions stay preserved and are reported as blockers.
- [ ] **Mongo assign uses only** `cd backend && npm run tool:assign -- …` (`assign-tool-component.ts`). Pass `--slug`, `--component`, `--id`, `--name`, `--short-description`, `--meta-title`, `--meta-description`, and `--expected-pillar` / `--expected-subpillar` (`null` when empty). Do **not** create `assign-*-tool.ts` or other one-off scripts. Preserve `isActive` / `indexable` / `isFeatured` unless the task explicitly allows `--set-active` / `--set-indexable`.

---

## Definition of Done (checklist)

A new calculator is **not** done when the form merely renders. The first items are the mandatory gate from the top of this playbook:

- [ ] Screenshot-first field parity (ADR-023) — inputs/outputs match the reference; no invented complexity; currency only when justified
- [ ] Architecture matches `ARCHITECTURE.md` §7 (folder, both allowlists, both loaders, no new page route)
- [ ] Reusable shell, aside, TOC, sidebar, clipboard, and download — nothing forked
- [ ] Pure `calculation.ts` (no React / DOM / Next)
- [ ] `validation.ts` blocks invalid input
- [ ] `calculation.test.ts` run and passing
- [ ] Dynamic SEO. The slug is not added to a sitemap file.
- [ ] Embed renders calculator-only when eligible
- [ ] Responsive check at 375, 768, 1024, 1280
- [ ] UI matches the Auto Loan visual shell (not Auto Loan functional scope)
- [ ] Calculate CTA matches locked compact primary (or live auto-calc with no Calculate); no form Clear/Reset — reload via shared `CalculatorActionsBar` only
- [ ] Copy result / Share result (ADR-029): `formatResultSummary` in `calculation.ts`; host passes the same string to `copyText` and `shareText` (not URL-only); summary tested in `calculation.test.ts`
- [ ] Guide/article content relies on the page-owned white card (no plain page text; do not double-wrap)
- [ ] Results spot-checked against the engine and kept compact
- [ ] Topic-specific guide, FAQ, and related links — short, tool-related, reference density (ADR-028); original figures when the reference shows them
- [ ] Shared ad placements inherited (none inside the calculator)
- [ ] Accessibility basics (labels, focus, FAQ, table headers)
- [ ] `type-check` and `lint` passing
- [ ] Verified activation (ADR-022/023): `isDeveloped` / `isActive` / eligible `indexable`, public `/tools/{slug}` works, or blocker reported
- [ ] Temporary artifacts cleaned (ADR-025); report includes `Temporary files cleaned: YES/NO`
- [ ] Five ADR-019 commits created (UI, engine, tests/+FX, registration/SEO/activation, Brain/cleanup); all five hashes reported separately

---

## Dry-run: Percentage Calculator (do not implement here)

If asked to ship a Percentage Calculator, agents should automatically:

1. Read this playbook + `TOOL_DETAIL_PAGE_STANDARDS.md`
2. Inspect Loan page shell (not loan amortization math)
3. Confirm/create catalog slug e.g. `percentage-calculator`, category Math
4. Implement `calculation.ts` and `validation.ts` (% of, change, reverse) + `calculation.test.ts`
5. Build form/results with shared `h-11` / cards; no currency unless needed
6. Register `PercentageCalculator` in `keys.ts`, `registry/index.ts`, `registry/details.ts`, and the sitemap slug list
7. Write percentage-specific guide/TOC/FAQ (not loan copy)
8. Rely on shared SEO/ads/embed
9. Verify responsive + a11y + gates
10. Commit per Step 19: UI, engine, tests/+FX, registration/SEO/activation, then Brain/cleanup

No new design brief required — the master standards already define the shell.
