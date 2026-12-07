# OMEGA Pending Development Blockers

Updated: 2026-12-07

## Square Yards Calculator — missing catalog identity

| Field | Value |
| --- | --- |
| Task folder | `Square Yards Calculator` |
| Intended key | `SquareYardsCalculator` |
| Intended slug | `square-yards-calculator` (not present) |
| Queue | **Issued** |
| Code status | Implemented + registered locally (commits `49386ecec` … `c4ad4efa5`) |
| Tests | 4/4 PASS (`npx tsx --test …/square-yards/calculation.test.ts`) |

### Exact blocker

No MongoDB `Tool` row exists for the **simple** Omni Square Yards calculator (`slug`/`name` matching `square-yards` / `Square Yards Calculator`).

Existing related rows (do **not** reuse):

- `square-yard-calculator` (`6af46f16a27d8d1d4e990a76`) → advanced multi-shape **SquareYardCalculator** (already developed).
- `square-yard-converter`, `gaj-to-square-yard-converter` → converters, different tools.

Catalog **creation is not authorized** for this mission. `npm run tool:assign` cannot run without `--id` / `--slug` that match a live row. Activation and public `/tools/{slug}` wiring are blocked until an admin seeds the catalog identity.

### Required owner action

1. Create catalog row: slug `square-yards-calculator`, name `Square Yards Calculator`, pillar/subpillar as desired.
2. Requeue or run `tool:assign` with the new `_id`, `--component SquareYardsCalculator`, `--set-active` per policy, **preserve `indexable`**.
3. Verify `/tools/square-yards-calculator` renders.

Do not assign this component onto `square-yard-calculator` — that would overwrite the advanced tool.
