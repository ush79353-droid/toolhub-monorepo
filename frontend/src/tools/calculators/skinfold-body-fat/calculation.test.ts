/**
 * Skinfold body-fat self-check
 * Run: npx tsx src/tools/calculators/skinfold-body-fat/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateSkinfoldBodyFat,
  getCoefficients,
  siriBodyFatPercent,
} from './calculation';
import { createExampleMaleInput, createDefaultInput } from './types';
import { validateSkinfoldBodyFatInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

check(getCoefficients('male', 'under_17') == null, 'under_17 gated');
check(getCoefficients('male', '20_29')?.c === 1.1631, 'male 20-29 c');
check(getCoefficients('female', '17_19')?.m === 0.0678, 'female young m');

const dens = 1.063;
const siri = siriBodyFatPercent(dens);
check(siri != null && Math.abs(siri - (495 / dens - 450)) < 1e-9, 'siri');

const blocked = calculateSkinfoldBodyFat(createDefaultInput());
check(blocked == null, 'default under_17 no result');

const male = calculateSkinfoldBodyFat(createExampleMaleInput());
check(male != null, 'male example');
check(male!.sumMm === 38, 'sum 38');
const expectedD = 1.1631 - 0.0632 * Math.log10(38);
check(Math.abs(male!.density - expectedD) < 1e-10, 'density');
check(
  Math.abs(male!.bodyFatPercent - (495 / expectedD - 450)) < 1e-10,
  'bf%'
);
check(male!.formattedBodyFatPercent.includes('.'), 'formatted');

const vGate = validateSkinfoldBodyFatInput(createDefaultInput());
check(vGate.gateMessage != null, 'gate message');
check(vGate.result == null, 'no result under 17');

const vOk = validateSkinfoldBodyFatInput(createExampleMaleInput());
check(vOk.isValid && vOk.result != null, 'valid male example');

const female = calculateSkinfoldBodyFat({
  sex: 'female',
  ageBand: '20_29',
  bicep: '8',
  subscapular: '14',
  suprailiac: '12',
  tricep: '16',
  unit: 'mm',
});
check(female != null && female.sumMm === 50, 'female sum');

const inch = calculateSkinfoldBodyFat({
  sex: 'male',
  ageBand: '20_29',
  bicep: (6 / 25.4).toFixed(4),
  subscapular: (12 / 25.4).toFixed(4),
  suprailiac: (10 / 25.4).toFixed(4),
  tricep: (10 / 25.4).toFixed(4),
  unit: 'in',
});
check(inch != null, 'inch path');
check(Math.abs(inch!.sumMm - 38) < 0.05, 'inch≈mm sum');

{
  const r = calculateSkinfoldBodyFat({ ...WORKED_EXAMPLE.inputs });
  assert.ok(r, 'worked example result');
  assert.equal(r.sumMm, WORKED_EXAMPLE.outputs.sumMm);
  assert.ok(
    Math.abs(r.density - WORKED_EXAMPLE.outputs.density) < 1e-6,
    'worked example density'
  );
  assert.ok(
    Math.abs(r.bodyFatPercent - WORKED_EXAMPLE.outputs.bodyFatPercent) < 1e-6,
    'worked example bodyFatPercent'
  );
  assert.equal(
    r.formattedBodyFatPercent,
    WORKED_EXAMPLE.outputs.formattedBodyFatPercent
  );
}

console.log('skinfold-body-fat calculation.test.ts: ok');
