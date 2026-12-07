---
trigger: always_on
description: "Three-commit delivery for Omega Calculators (UI, engine+tests, registration+Brain; ADR-019) with single-try auto-push."
---

# Calculator Git commits (Antigravity)

ADR-019. This rule does not change ADR-016 (Auto Loan visual shell) or ADR-018 (calculator module).

For every successfully developed calculator, use exactly **three meaningful commits**:

1. **UI** — Calculator UI, components, fields, and layout (form/results presentation, `detail.tsx` shell, shared shell reuse). No registry/sitemap/Mongo activation in this commit.
2. **Engine & tests** — Calculation formulas, validation, results wiring, `calculation.test.ts`, and Phase 2 FX integration where applicable. No empty FX-only padding. No registry/Mongo; no Brain docs.
3. **Registration, activation & Brain** — Frontend/backend registration (`keys.ts`, `registry/index.ts`, `registry/details.ts`, `tool.key.ts`), sitemap eligibility path, authorized MongoDB `tool:assign` / activation, SEO, Brain docs (`CURRENT_STATE.md`, `TASKS.md`, `CHANGELOG.md`, and any ADR), temporary-file cleanup, and final delivery cleanup. Always last.

Rules:

- Exactly three commits per completed calculator. Never create empty, duplicate, padded, or artificial commits.
- If development is skipped or blocked, do not create unnecessary commits.
- Do not register a calculator key or activate Mongo before the UI and engine/tests commits exist for that tool.
- Stage only files belonging to the current calculator/task. Never include colleague changes or unrelated files.
- Delete temporary files created during the task (ADR-025) before the final commit.
- After the three commits succeed, **auto-push once** (single try). If the push fails for network/connectivity reasons, report the error and **do not retry**. Never force-push or rewrite shared history.
- The delivery report lists all three commit hashes separately, the checks run, and the push result (or the single failed push error).

Non-calculator work keeps its Brain update in the same commit as the code it describes.
