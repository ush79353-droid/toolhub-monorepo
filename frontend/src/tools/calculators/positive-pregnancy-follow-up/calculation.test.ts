import assert from 'node:assert/strict';
import { calculatePositivePregnancyFollowUp } from './calculation';
import { createEmptyInput } from './types';
import { validatePositivePregnancyFollowUpInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const defaults = createEmptyInput();
assert.equal(defaults.cycleLengthDaysText, '28');
assert.equal(defaults.embryoAgeDays, 5);
assert.equal(defaults.selectTestSensitivity, false);
assert.equal(defaults.lastPeriodIso, '');
assert.equal(defaults.ivfTransferIso, '');

const v = validatePositivePregnancyFollowUpInput(defaults);
assert.ok(v.result != null, 'empty still yields educational result shell');

{
  const example = calculatePositivePregnancyFollowUp({
    cycleLengthDaysText: WORKED_EXAMPLE.inputs.cycleLengthDaysText,
    lastPeriodIso: WORKED_EXAMPLE.inputs.lastPeriodIso,
    ovulationIso: WORKED_EXAMPLE.inputs.ovulationIso,
    ovulationManual: WORKED_EXAMPLE.inputs.ovulationManual,
    ivfTransferIso: WORKED_EXAMPLE.inputs.ivfTransferIso,
    embryoAgeDays: WORKED_EXAMPLE.inputs.embryoAgeDays,
    selectTestSensitivity: WORKED_EXAMPLE.inputs.selectTestSensitivity,
    testSensitivityMiu: WORKED_EXAMPLE.inputs.testSensitivityMiu,
  });
  assert.equal(example.ovulationIso, WORKED_EXAMPLE.outputs.ovulationIso);
  assert.equal(example.naturalBloodIso, WORKED_EXAMPLE.outputs.naturalBloodIso);
  assert.equal(example.naturalUrineIso, WORKED_EXAMPLE.outputs.naturalUrineIso);
}

console.log('positive-pregnancy-follow-up calculation.test.ts: ok');
