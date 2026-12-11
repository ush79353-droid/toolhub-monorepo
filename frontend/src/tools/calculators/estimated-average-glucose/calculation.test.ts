import assert from 'node:assert/strict';
import {
  a1cFromEagMgDl,
  calculateEstimatedAverageGlucose,
  eagMgDlFromA1c,
  mgDlToDisplay,
  roundGlucose,
} from './calculation';
import { createDefaultInput } from './types';
import { validateEstimatedAverageGlucoseInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const eag7 = eagMgDlFromA1c(7);
assert.ok(Math.abs(eag7 - 154.2) < 0.01);
assert.equal(roundGlucose(eag7, 'mg/dL'), 154);

const back = a1cFromEagMgDl(154.2);
assert.ok(Math.abs(back - 7) < 0.01);

const mmol = mgDlToDisplay(eag7, 'mmol/L');
assert.ok(Math.abs(mmol - 8.56) < 0.02);

const yes = calculateEstimatedAverageGlucose({
  a1cPercent: 7,
  glucoseUnit: 'mg/dL',
  hasDiabetes: 'yes',
});
const no = calculateEstimatedAverageGlucose({
  a1cPercent: 7,
  glucoseUnit: 'mg/dL',
  hasDiabetes: 'no',
});
assert.equal(yes.eagMgDl, no.eagMgDl);
assert.notEqual(yes.contextNote, no.contextNote);
assert.equal(yes.formattedEag, '154');
assert.equal(yes.category, 'diabetes');

const blank = validateEstimatedAverageGlucoseInput(createDefaultInput());
assert.equal(blank.isValid, false);
assert.equal(blank.result, null);

const fromA1c = validateEstimatedAverageGlucoseInput({
  ...createDefaultInput(),
  a1cPercent: '7',
  driver: 'a1c',
});
assert.equal(fromA1c.isValid, true);
assert.equal(fromA1c.result?.formattedEag, '154');
assert.equal(fromA1c.synced.eagValue, '154');

const fromEag = validateEstimatedAverageGlucoseInput({
  ...createDefaultInput(),
  eagValue: '154',
  driver: 'eag',
});
assert.equal(fromEag.isValid, true);
assert.equal(fromEag.synced.a1cPercent, '7.0');

const bad = validateEstimatedAverageGlucoseInput({
  ...createDefaultInput(),
  a1cPercent: 'abc',
  driver: 'a1c',
});
assert.equal(bad.isValid, false);

{
  const we = calculateEstimatedAverageGlucose(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(we.eagMgDl - WORKED_EXAMPLE.outputs.eagMgDl) < 1e-6);
  assert.ok(Math.abs(we.eagDisplay - WORKED_EXAMPLE.outputs.eagDisplay) < 1e-6);
  assert.equal(we.a1cPercent, WORKED_EXAMPLE.outputs.a1cPercent);
  assert.equal(we.glucoseUnit, WORKED_EXAMPLE.outputs.glucoseUnit);
  assert.equal(we.category, WORKED_EXAMPLE.outputs.category);
  assert.equal(we.categoryLabel, WORKED_EXAMPLE.outputs.categoryLabel);
  assert.equal(we.formattedA1c, WORKED_EXAMPLE.outputs.formattedA1c);
  assert.equal(we.formattedEag, WORKED_EXAMPLE.outputs.formattedEag);
  assert.equal(we.hasDiabetes, WORKED_EXAMPLE.outputs.hasDiabetes);
}

console.log('estimated-average-glucose calculation.test.ts: ok');
