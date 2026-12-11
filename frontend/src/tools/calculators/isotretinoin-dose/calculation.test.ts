/**
 * Run: npx tsx calculation.test.ts
 */
import assertStrict from 'node:assert/strict';
import {
  calculateIsotretinoinDose,
  durationToDays,
  weightToKg,
} from './calculation';
import { MEAN_CUMULATIVE_MG_PER_KG, createDefaultInput } from './types';
import { validateIsotretinoinDoseInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

assert(MEAN_CUMULATIVE_MG_PER_KG === 135, 'screenshot mean 135');
assert(Math.abs(weightToKg(220.46226218, 'lb') - 100) < 1e-6, 'lb to kg');
assert(durationToDays(2, 'weeks') === 14, 'weeks to days');

{
  const r = calculateIsotretinoinDose({
    ...createDefaultInput(),
    weightText: '70',
    dailyDoseMgText: '70',
  });
  // 70 kg × 135 = 9450 mg; 9450/70 = 135 days
  assert(r.totalCumulativeMg === 9450, 'total mass');
  assert(r.durationDays === 135, 'duration days');
}

{
  const r = calculateIsotretinoinDose({
    ...createDefaultInput(),
    weightText: '70',
    solveFor: 'daily_dose',
    durationValueText: '135',
    durationUnit: 'days',
  });
  assert(r.dailyDoseMg === 70, 'inverse daily');
}

{
  const v = validateIsotretinoinDoseInput({
    ...createDefaultInput(),
    weightText: '70',
    dailyDoseMgText: '0',
  });
  assert(v.errors.dailyDoseMgText, 'zero daily guarded');
}

{
  const worked = calculateIsotretinoinDose({
    ...createDefaultInput(),
    ...WORKED_EXAMPLE.inputs,
  });
  assertStrict.equal(worked.weightKg, WORKED_EXAMPLE.outputs.weightKg);
  assertStrict.equal(worked.cumulativeMgPerKg, WORKED_EXAMPLE.outputs.cumulativeMgPerKg);
  assertStrict.equal(worked.totalCumulativeMg, WORKED_EXAMPLE.outputs.totalCumulativeMg);
  assertStrict.equal(worked.dailyDoseMg, WORKED_EXAMPLE.outputs.dailyDoseMg);
  assertStrict.equal(worked.durationDays, WORKED_EXAMPLE.outputs.durationDays);
  assertStrict.ok(
    worked.durationWeeks != null &&
      Math.abs(worked.durationWeeks - WORKED_EXAMPLE.outputs.durationWeeks) < 1e-6,
  );
}

console.log('isotretinoin-dose calculation.test.ts: ok');
