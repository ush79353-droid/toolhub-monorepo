# OMEGA Pending Development Blockers

## This drain

- **Biology Cat Age Quiz Calculator** (`QuizCatAgeCalculator`, intended slug `cat-age-quiz-calculator`)
  - **Blocker:** `OWNER_APPROVAL_REQUIRED` — no MongoDB catalog row (`Tool.find` on quiz/cat-age-quiz returned `[]`).
  - **Safe work done:** Frontend module under `frontend/src/tools/calculators/quiz-cat-age/`, registry + `tool.key.ts` allowlist, tests 3/3 PASS.
  - **Not done:** `tool:assign` / activation (no `_id`).
  - **Queue:** `Tools/Issued`

## Pre-existing Issued (not part of this Pending drain unless requeued)

- **Square Yards Calculator** — missing Mongo catalog row (`OWNER_APPROVAL_REQUIRED`).
