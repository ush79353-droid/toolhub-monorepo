# Shared Agent Instructions (`AGENTS.md`)

> Applies to both **Google Antigravity** (Developer A) and **Cursor** (Developer B) working on the Mega Tools / Omega Calculators repository (`ToolHub`).

Project memory is stored in the version-controlled `brain/` directory and synchronized exclusively through **Git commits and pulls** — there is no automatic real-time memory sharing across IDEs or machines.

---

## Before Every Task

1. Read `brain/README.md`.
2. Read `brain/CURRENT_STATE.md`.
3. Read `brain/ARCHITECTURE.md`.
4. Read relevant `brain/` documents for the task (e.g., `FRONTEND.md`, `BACKEND.md`, `DATABASE.md`, `API_CONTRACTS.md`, `AUTHENTICATION.md`, `DESIGN_SYSTEM.md`, `CALCULATOR_STANDARDS.md`, `SEO_STANDARDS.md`, `EMBED_STANDARDS.md`, `AD_STANDARDS.md`, `TOOL_DETAIL_PAGE_STANDARDS.md`, `NEW_TOOL_DEVELOPMENT_PLAYBOOK.md`, `TASKS.md`, `DECISIONS.md`).
5. For any new calculator or tool detail page work, **mandatory** reading: `brain/TOOL_DETAIL_PAGE_STANDARDS.md` (master shell, ADR-016), `brain/CALCULATOR_STANDARDS.md` (ADR-023 screenshot-first functional parity and simplicity; ADR-028 short page copy & media; ADR-029 Copy result / Share result text), `brain/ARCHITECTURE.md` §7 (calculator module, ADR-018), and `brain/NEW_TOOL_DEVELOPMENT_PLAYBOOK.md` (workflow and mandatory checklist), plus `SEO_STANDARDS.md`, `EMBED_STANDARDS.md`, and `AD_STANDARDS.md`. Auto Loan Calculator (`/tools/auto-loan-calculator`) is the official visual design reference — do not redesign the shared shell, but **do not copy its functional scope onto other calculators**. New calculators use the locked folder: pure `calculation.ts` and `validation.ts`, `detail.tsx`, lazy `registry/index.ts`, and `registry/details.ts`. Ship only after the playbook checklist: screenshot parity, short tool-related guide copy with original figures when the reference shows them (ADR-028), professional `formatResultSummary` wired to Copy/Share (ADR-029), architecture, reusable components, pure engine, validation, tests, SEO, embed, responsive QA, and activation.
6. Inspect actual source code before making changes — never assume a planned feature is implemented.
7. Check Git status (`git status`) and sync state (`git fetch` / branch status).
8. Identify potential conflicts with existing work or another developer's active tasks.

---

## During Every Task

1. Follow the documented architecture in `brain/ARCHITECTURE.md`, including §7 for any new calculator. Do not add a per-tool page route or a second registry.
2. Preserve independent `frontend/` (Next.js) and `backend/` (Express) applications — do **not** introduce npm workspaces or merge the apps.
3. **Never call Express directly from browser components.** All API traffic must follow `Browser → Next.js Server → Express API → MongoDB` (except pre-signed direct browser `PUT` uploads to AWS S3 authorized through Next.js Server Actions).
4. Preserve the locked design system documented in `brain/DESIGN_SYSTEM.md`.
5. Use TypeScript strict mode (`strict: true`, no unguarded `any`).
6. Do not invent APIs, Mongoose models, endpoints, or implemented features.
7. Do not overwrite another developer's uncommitted changes or unrelated files.
8. Keep changes scoped to the requested task and follow engineering standards in `.agents/rules/ponytail.md` / `.cursor/rules/ponytail.mdc`.
9. Validate security-sensitive changes carefully (auth, sessions, cookies, RBAC, input schemas, storage keys, secret handling).
10. Currency conversion reuses the ADR-017 store (ADR-021). Do not call ExchangeRate-API from a calculator, and do not add a per-tool cron. A currency selector that only labels one currency must not pretend to convert amounts.
11. A new calculator is not delivered until its existing catalog record is active and `/tools/{slug}` renders (ADR-022 + ADR-023 verified activation), or an explicit activation blocker is reported. Do not activate a tool with no module, and do not re-enable a tool an admin turned off. Catalog assign/update uses **only** `backend` `npm run tool:assign` (`assign-tool-component.ts`) with CLI content flags — never add per-tool `assign-*-tool.ts` or tmp lookup scripts under `backend/src/scripts/`.
12. Follow the Screenshot-First Simplicity Standard (ADR-023). Auto Loan is our visual master, NOT our functional master. Functional scope is determined strictly by the reference screenshot. Do not invent unrequested inputs, extra calculation modes, advanced settings drawers, or unnecessary charts/dashboards. Add a currency selector ONLY when explicitly justified. Results must be compact and focused on the core answer. Perform a field-by-field screenshot parity check before marking complete.
13. Keep tool-page text short and tool-related like the reference (ADR-028). Do not dump long essays into intro/guide/FAQ. If the reference shows an explanatory image or diagram, include an original equivalent — never scrape copyrighted art.
14. Copy result / Share result use the same professional multi-line summary from `formatResultSummary` (ADR-029). Do not ship URL-only `copyText` / `shareText` unless the task explicitly requires it.

---

## After Every Task

1. Run relevant checks (`npm run type-check`, `npm run lint`, and targeted self-checks or tests).
2. Update affected topic-specific `brain/` documents (`FRONTEND.md`, `BACKEND.md`, `DATABASE.md`, `API_CONTRACTS.md`, `AUTHENTICATION.md`, `DESIGN_SYSTEM.md`).
3. Update `brain/CURRENT_STATE.md`.
4. Update `brain/TASKS.md`.
5. Append a chronological entry to `brain/CHANGELOG.md`.
6. Update `brain/DECISIONS.md` if an architectural or design decision changed (never silently delete prior decisions).
7. **Temporary file cleanup (ADR-025):** Prefer existing utilities over temp scripts. Track any temp files you created; delete them as soon as they are unused. Prefer a temp directory outside the repo. Before finishing, run `git status --short` and remove **only** this task’s temporary artifacts — never delete unknown/untracked colleague files, never `git clean -fd`, never `rm -rf` project trees, never Git reset for cleanup. If a temp file cannot be deleted safely, report path + reason. Final reports must include `Temporary files cleaned: YES/NO`. See `.cursor/rules/temporary-file-cleanup.mdc` / `.agents/rules/temporary-file-cleanup.md`.
8. Report exact files changed and observed verification results. For a calculator, list all three ADR-019 commit hashes separately in the delivery, the checks run, and the single push outcome.
9. Do not claim a feature or check is complete unless directly verified after your final edit.

---

## Git Rules

- Never commit secrets (`.env`, `.env.local`, credentials, tokens, private keys, or PII).
- Never force push (`git push --force` / `--force-with-lease`).
- Never overwrite remote history.
- Never automatically resolve conflicting architectural changes — stop and coordinate or ask for clarification.
- Follow the user's Git instructions for committing and pushing (`git fetch` and inspect divergence/conflicts before pushing).
- Stage only files that belong to the current task. Leave unrelated and uncommitted work untouched.
- New calculators follow the three-commit rule in ADR-019 and `brain/NEW_TOOL_DEVELOPMENT_PLAYBOOK.md`: (1) UI/components/fields/layout, (2) formulas/validation/results + tests (+ FX when applicable), (3) registration/sitemap/Mongo/SEO/activation + Brain/cleanup. Do not invent empty or padded commits. If development is skipped or blocked, create no unnecessary commits.
- Non-calculator work still keeps its Brain update in the same commit as the code it describes.
- A calculator's Brain docs land in the third ADR-019 commit with cleanup. After the three commits succeed, **auto-push once** (see `.cursor/rules/git-push-after-commit.mdc`). If that push fails for network reasons, report the error and do not retry. Never force-push. Report all three commit hashes and the push result.

