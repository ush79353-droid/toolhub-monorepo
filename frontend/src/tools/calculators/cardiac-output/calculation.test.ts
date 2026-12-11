/**
 * Self-check for Fick cardiac output (run: npx tsx calculation.test.ts).
 */
import assert from 'node:assert/strict';
import {
  cardiacIndex,
  fickCardiacOutputLPerMin,
  mostellerBsaM2,
  oxygenContentMlPerDl,
  oxygenContentMlPerL,
  estimateVo2MlPerMin,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Prompt fixture: VO₂ 250, content difference 50 mL/L → 5 L/min
check(
  approx(fickCardiacOutputLPerMin(250, 200, 150)!, 5),
  'VO2 250 / AV 50 → CO 5'
);

check(fickCardiacOutputLPerMin(250, 150, 150) == null, 'reject zero AV');
check(fickCardiacOutputLPerMin(250, 140, 150) == null, 'reject negative AV');

const bsa = mostellerBsaM2(170, 70)!;
check(approx(bsa, Math.sqrt((170 * 70) / 3600), 1e-9), 'Mosteller BSA');
check(approx(estimateVo2MlPerMin(bsa)!, 125 * bsa, 1e-9), 'VO2 index 125');

const cao = oxygenContentMlPerDl(15, 100, 0)!;
check(approx(cao, 1.34 * 15, 1e-9), 'bound-only content');
check(approx(oxygenContentMlPerL(15, 100, 0)!, cao * 10, 1e-9), 'mL/L = ×10');

check(approx(cardiacIndex(5, 2)!, 2.5), 'CI = CO/BSA');

check(oxygenContentMlPerDl(15, 101, 0) == null, 'sat > 100 rejected');
check(oxygenContentMlPerDl(15, -1, 0) == null, 'sat < 0 rejected');

{
  const co = fickCardiacOutputLPerMin(
    WORKED_EXAMPLE.inputs.vo2MlPerMin,
    WORKED_EXAMPLE.inputs.arterialContentMlPerL,
    WORKED_EXAMPLE.inputs.venousContentMlPerL,
  );
  assert.equal(co, WORKED_EXAMPLE.outputs.cardiacOutputLPerMin);
}

console.log('cardiac-output calculation.test.ts: ok');
