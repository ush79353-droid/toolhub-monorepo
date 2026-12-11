/**
 * Self-check: npx tsx calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  buildCycleResult,
  calculateOvulation,
  ovulationOffsetFromCycleStart,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function assertMsg(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assertMsg(ovulationOffsetFromCycleStart(28) === 13, '28d → +13 calendar days');

const c0 = buildCycleResult('2026-01-01', 0, 28);
assertMsg(c0.ovulationIso === '2026-01-14', `ov ${c0.ovulationIso}`);
assertMsg(c0.fertileStartIso === '2026-01-09', `fs ${c0.fertileStartIso}`);
assertMsg(c0.fertileEndIso === '2026-01-14', `fe ${c0.fertileEndIso}`);
// conception 2026-01-14 + 266 = 2026-10-07
assertMsg(c0.dueDateIso === '2026-10-07', `edd ${c0.dueDateIso}`);

const c1 = buildCycleResult('2026-01-01', 1, 28);
assertMsg(c1.cycleStartIso === '2026-01-29', `c1 start ${c1.cycleStartIso}`);
assertMsg(c1.ovulationIso === '2026-02-11', `c1 ov ${c1.ovulationIso}`);

// Leap year: LMP 2024-02-01 · 28d → ov 2024-02-14
const leap = buildCycleResult('2024-02-01', 0, 28);
assertMsg(leap.ovulationIso === '2024-02-14', `leap ${leap.ovulationIso}`);

{
  const example = calculateOvulation(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.cycleLengthDays, WORKED_EXAMPLE.outputs.cycleLengthDays);
  const first = example.cycles[0]!;
  assert.equal(first.ovulationIso, WORKED_EXAMPLE.outputs.ovulationIso);
  assert.equal(first.fertileStartIso, WORKED_EXAMPLE.outputs.fertileStartIso);
  assert.equal(first.fertileEndIso, WORKED_EXAMPLE.outputs.fertileEndIso);
  assert.equal(first.dueDateIso, WORKED_EXAMPLE.outputs.dueDateIso);
  assert.equal(first.formattedOvulation, WORKED_EXAMPLE.outputs.formattedOvulation);
  assert.equal(first.formattedFertileStart, WORKED_EXAMPLE.outputs.formattedFertileStart);
  assert.equal(first.formattedFertileEnd, WORKED_EXAMPLE.outputs.formattedFertileEnd);
  assert.equal(first.formattedDueDate, WORKED_EXAMPLE.outputs.formattedDueDate);
}

console.log('ovulation calculation.test.ts: ok');
