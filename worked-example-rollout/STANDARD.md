# Verified worked example (one file per calculator)

Pilot: `frontend/src/tools/calculators/annualized-return/worked-example.ts`.

SEO already appends `worked-example.ts` when the file exists (`backend/src/modules/seo/calculator-source.ts`). Do not edit that pipeline. Do not edit the SEO prompt.

## File

`frontend/src/tools/calculators/<id>/worked-example.ts`

Export `WORKED_EXAMPLE` as a const of **literals**. The SEO reader loads this file as text, so the numbers must appear in the source. Do not hide them behind a function call.

```ts
/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Short name of this scenario',
  inputs: {
    // the arguments you passed to the engine
  },
  outputs: {
    // fields copied from the engine return value
  },
  prose:
    'One sentence that uses the same inputs and the same output figures.',
} as const;
```

One happy-path scenario. Not an error case. Not every mode.

## Verification (required before `done`)

Numbers must come from executing `calculation.ts`. Hand arithmetic is not allowed.

1. Read `calculation.ts` and `calculation.test.ts` (if present).
2. Prefer the first call in the existing test that returns a real result. Otherwise pick the smallest valid inputs the function accepts.
3. Run that call with `npx tsx` and print `JSON.stringify` of the return value. Copy outputs from that print.
4. Add an assert at the bottom of `calculation.test.ts` that calls the engine again and checks `WORKED_EXAMPLE`:
   - strings and integers: `assert.equal`
   - floats: `Math.abs(actual - stored) < 1e-6`, and `assert.equal` on any `display` string the engine returns
5. From `frontend/`, run:

```powershell
npx tsx src/tools/calculators/<id>/calculation.test.ts
```

Exit code 0 is required. If the test fails, fix the example or mark `blocked`. Do not leave a `worked-example.ts` whose test does not pass.

## No test file yet

118 pending tools have no `calculation.test.ts`. Add a minimal Node assert file that imports only `calculation.ts` and `worked-example.ts`. If `calculation.ts` cannot load in Node (React, DOM, Next), set `blocked` and do not add an example.

## Tracker

`worked-example-rollout/tracker.json`

| status | meaning |
| --- | --- |
| `pending` | not started |
| `in_progress` | claimed; set this before editing |
| `done` | file exists and `calculation.test.ts` exited 0 |
| `blocked` | cannot verify; `note` says why; no example file |
| `skipped` | no local `calculation.ts` (vaccine-queue factories) |

On `done`, set `note` to the prose sentence. On `blocked`, set `note` to the reason. Refresh `counts` when a wave finishes.

## Do not

- Change formulas, UI, registry, or SEO pipeline
- Mark `done` without a passing test
- Invent a second output so a table looks fuller
- Store `0` or `1` unless the engine returned that value
- Redo `annualized-return` (already `done`)
- Edit a tool another agent has set to `in_progress`
