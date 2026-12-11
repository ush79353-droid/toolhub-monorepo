/**
 * Focused drops-per-minute self-check.
 * Run: npx tsx src/tools/calculators/drops-per-minute/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateDropsPerMinute,
  dropsPerMinute,
  mlPerHour,
} from './calculation';
import { createDefaultInput } from './types';
import { validateDropsPerMinuteInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

check(dropsPerMinute(100, 15, 60) === 25, '25 gtts/min');
check(mlPerHour(100, 60) === 100, '100 mL/h');

const r = calculateDropsPerMinute({
  volumeText: '100',
  volumeUnit: 'mL',
  timeText: '60',
  timeUnit: 'min',
  dropFactorText: '15',
});
check(r.dropsPerMinute === 25, 'dpm');
check(r.dropsPerHour === 1500, 'dph');
check(r.mlPerHour === 100, 'rate');

const blank = calculateDropsPerMinute(createDefaultInput());
check(blank.dropsPerMinute === null, 'blank');

const bad = validateDropsPerMinuteInput({
  ...createDefaultInput(),
  volumeText: '100',
  timeText: '0',
});
check(bad.result === null, 'time 0 blocks');

{
  const example = calculateDropsPerMinute(WORKED_EXAMPLE.inputs);
  assert.equal(example.dropsPerMinute, WORKED_EXAMPLE.outputs.dropsPerMinute);
  assert.equal(example.dropsPerHour, WORKED_EXAMPLE.outputs.dropsPerHour);
  assert.equal(example.mlPerHour, WORKED_EXAMPLE.outputs.mlPerHour);
  assert.equal(
    example.formattedDropsPerMinute,
    WORKED_EXAMPLE.outputs.formattedDropsPerMinute,
  );
  assert.equal(
    example.formattedDropsPerHour,
    WORKED_EXAMPLE.outputs.formattedDropsPerHour,
  );
  assert.equal(
    example.formattedMlPerHour,
    WORKED_EXAMPLE.outputs.formattedMlPerHour,
  );
}

console.log('drops-per-minute calculation.test.ts: ok');
