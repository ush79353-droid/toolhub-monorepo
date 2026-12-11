# Worked-example rollout

Inventory for every calculator folder. **Do not generate examples on the machine that prepared this tracker.** Run the rollout on the other laptop.

| | |
| --- | --- |
| Folders | 2264 |
| Pending | 2251 |
| Done | 1 (`annualized-return`) |
| Skipped | 12 (`vaccine-queue-*`, no local `calculation.ts`) |
| Pending with no test file | 118 |

`tracker.json` is the source of truth. `STANDARD.md` is the file shape and the verification rule.

This folder must be on the other laptop before the agent starts (commit and push, then pull).

## How to run (other laptop)

Paste this to the agent:

```text
Continue the worked-example rollout in worked-example-rollout/.

Read worked-example-rollout/STANDARD.md and follow it. Do not redo annualized-return. Do not change formulas, UI, registry, or the SEO pipeline.

Work in waves so this stays efficient:
- Each wave: 6 subagents in parallel.
- Each subagent owns 8 pending tool ids, disjoint from the others.
- Before editing, set those 8 rows to in_progress in tracker.json.
- Inside a subagent, finish one tool at a time.
- A tool is done only after calculation.test.ts exits 0 and the outputs in worked-example.ts were copied from an actual engine run (npx tsx), not from mental math.
- If a tool cannot be verified, set blocked, write the reason in note, and do not leave a worked-example.ts.
- After the wave, set counts in tracker.json (pending, in_progress, done, blocked, skipped) and start the next wave.
- Do not commit unless I ask.
- Stop and report if a wave produces many blocked tools for the same reason.

Test command (PowerShell, from frontend/):
npx tsx src/tools/calculators/<id>/calculation.test.ts

Progress check (from repo root):
node -e "const t=require('./worked-example-rollout/tracker.json'); const c={}; for (const x of t.tools) c[x.status]=(c[x.status]||0)+1; console.log(c);"
```

Claim rows before writing files so two agents never edit the same tool. If a crash leaves rows `in_progress` and no `worked-example.ts`, set them back to `pending`.
