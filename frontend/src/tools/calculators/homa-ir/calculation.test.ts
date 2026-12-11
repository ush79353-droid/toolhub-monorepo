import assert from 'node:assert/strict';
import {
  calculateHomaIr,
  glucoseToMgDl,
  homaIrFromMgDl,
  quickiFromMgDl,
  round3,
} from './calculation';
import { createDefaultInput } from './types';
import { validateHomaIrInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(homaIrFromMgDl(90, 10), 900 / 405);
assert.ok(Math.abs(homaIrFromMgDl(90, 10) - 2.222222) < 1e-6);
assert.equal(round3(homaIrFromMgDl(90, 10)).toFixed(2), '2.22');

const q = quickiFromMgDl(90, 10);
// 1/(log10(10)+log10(90)) ≈ 0.3385 → displays 0.338 at 3 decimals
assert.ok(Math.abs(q - 0.3385) < 0.001);

const r = calculateHomaIr({ glucoseMgDl: 90, insulinUuMl: 10 });
assert.ok(r);
assert.equal(r!.formattedHomaIr, '2.22');
assert.equal(r!.formattedQuicki, '0.338');

const mmol = glucoseToMgDl(5, 'mmol/L');
assert.ok(mmol > 89 && mmol < 91);

const blank = validateHomaIrInput(createDefaultInput());
assert.equal(blank.isValid, false);

const ok = validateHomaIrInput({
  ...createDefaultInput(),
  fastingGlucose: '90',
  fastingInsulin: '10',
});
assert.equal(ok.isValid, true);
assert.equal(ok.result?.formattedHomaIr, '2.22');

const zero = validateHomaIrInput({
  ...createDefaultInput(),
  fastingGlucose: '0',
  fastingInsulin: '10',
});
assert.equal(zero.isValid, false);

const example = calculateHomaIr({
  glucoseMgDl: WORKED_EXAMPLE.inputs.glucoseMgDl,
  insulinUuMl: WORKED_EXAMPLE.inputs.insulinUuMl,
});
assert.ok(example);
assert.ok(Math.abs(example.homaIr - WORKED_EXAMPLE.outputs.homaIr) < 1e-6);
assert.ok(Math.abs(example.quicki - WORKED_EXAMPLE.outputs.quicki) < 1e-6);
assert.equal(example.formattedHomaIr, WORKED_EXAMPLE.outputs.formattedHomaIr);
assert.equal(example.formattedQuicki, WORKED_EXAMPLE.outputs.formattedQuicki);

console.log('homa-ir calculation.test.ts: ok');
