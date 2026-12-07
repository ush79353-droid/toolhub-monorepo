# OMEGA Pending Development Blockers

## This drain

- **Biology Dog Size Quiz Calculator** (`DogSizeQuizCalculator`, intended slug `dog-size-quiz-calculator`)
  - **Blocker:** `OWNER_APPROVAL_REQUIRED` — no MongoDB catalog row (`Tool.find` on dog size quiz / growth-and-safety / Quiz+dog returned no matching undeveloped row).
  - **Safe work done:** Frontend module under `frontend/src/tools/calculators/dog-size-quiz/`, registry + `tool.key.ts` allowlist, tests 3/3 PASS (Omni answer key C/B/C/B/A).
  - **Not done:** `tool:assign` / activation (no `_id`).
  - **Queue:** `Tools/Issued`

- **Biology Dog Calorie Calculator** (`DogCalorieCalculator`, intended slug `dog-calorie-calculator`)
  - **Blocker:** `OWNER_APPROVAL_REQUIRED` — no MongoDB catalog row (`Tool.find` on dog calorie / dog-calorie returned `[]`). Dog Food / Raw Dog Food rows exist separately and must not be reused.
  - **Safe work done:** Frontend module under `frontend/src/tools/calculators/dog-calorie/`, registry + `tool.key.ts` allowlist, tests 3/3 PASS (Omni factor×kg^0.75 + food grams).
  - **Not done:** `tool:assign` / activation (no `_id`).
  - **Queue:** `Tools/Issued`

- **Biology Cat Age Quiz Calculator** (`QuizCatAgeCalculator`, intended slug `cat-age-quiz-calculator`)
  - **Blocker:** `OWNER_APPROVAL_REQUIRED` — no MongoDB catalog row (`Tool.find` on quiz/cat-age-quiz returned `[]`).
  - **Safe work done:** Frontend module under `frontend/src/tools/calculators/quiz-cat-age/`, registry + `tool.key.ts` allowlist, tests 3/3 PASS.
  - **Not done:** `tool:assign` / activation (no `_id`).
  - **Queue:** `Tools/Issued`

## Pre-existing Issued (not part of this Pending drain unless requeued)

- **Square Yards Calculator** — missing Mongo catalog row (`OWNER_APPROVAL_REQUIRED`).
