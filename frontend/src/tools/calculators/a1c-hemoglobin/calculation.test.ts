import assert from 'node:assert/strict';
import {
  a1cFromEagMgDl,
  calculateA1cHemoglobin,
  categorizeA1c,
  eagMgDlFromA1c,
  mgDlToDisplay,
  roundGlucose,
} from './calculation';
import { validateA1cHemoglobinInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// ADA / ADAG fixture: A1c 7% → eAG ≈ 154 mg/dL
const eag = eagMgDlFromA1c(7);
assert.ok(Math.abs(eag - 154.2) < 0.05);
assert.equal(roundGlucose(eag, 'mg/dL'), 154);
assert.ok(Math.abs(a1cFromEagMgDl(154.2) - 7) < 1e-9);

assert.equal(categorizeA1c(5.6).category, 'normal');
assert.equal(categorizeA1c(5.7).category, 'prediabetes');
assert.equal(categorizeA1c(6.5).category, 'diabetes');

const mmol = mgDlToDisplay(154.2, 'mmol/L');
assert.ok(Math.abs(mmol - 154.2 / 18.0182) < 1e-9);

const forward = validateA1cHemoglobinInput({
  ...createDefaultInput(),
  a1cPercent: '7',
  driver: 'a1c',
});
assert.equal(forward.result?.formattedEag, '154');
assert.equal(forward.synced.eagValue, '154');

const reverse = validateA1cHemoglobinInput({
  ...createDefaultInput(),
  eagValue: '154',
  driver: 'eag',
});
assert.equal(reverse.synced.a1cPercent, '7.0');

const blank = validateA1cHemoglobinInput(createDefaultInput());
assert.equal(blank.result, null);

{
  const example = calculateA1cHemoglobin(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(example.eagMgDl - WORKED_EXAMPLE.outputs.eagMgDl) < 1e-6);
  assert.ok(Math.abs(example.eagDisplay - WORKED_EXAMPLE.outputs.eagDisplay) < 1e-6);
  assert.equal(example.category, WORKED_EXAMPLE.outputs.category);
  assert.equal(example.categoryLabel, WORKED_EXAMPLE.outputs.categoryLabel);
  assert.equal(example.formattedA1c, WORKED_EXAMPLE.outputs.formattedA1c);
  assert.equal(example.formattedEag, WORKED_EXAMPLE.outputs.formattedEag);
}

console.log('a1c-hemoglobin calculation.test.ts: ok');
