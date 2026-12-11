import assert from 'node:assert/strict';
import {
  calculateFalaschettiPredictedPercent,
  calculateFev1Fvc,
  calculateHankinsonPredictedPercent,
  calculateRealRatio,
} from './calculation';
import {
  createDefaultInput,
  createExampleAmericanPredictionInput,
  createExampleRealInput,
} from './types';
import { validateFev1FvcInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.ok(Math.abs(calculateRealRatio(3, 4, 'L') - 75) < 1e-9);
assert.ok(Math.abs(calculateRealRatio(3000, 4000, 'mL') - 75) < 1e-9);

const hank = calculateHankinsonPredictedPercent('male', 'caucasian', 40);
assert.ok(Math.abs(hank - (88.066 - 0.2066 * 40)) < 1e-9);

const fal = calculateFalaschettiPredictedPercent('female', 40, 165);
const expectedFal =
  100 *
  Math.exp(
    1.15822 - 0.00415 * 40 + 0.00002 * 40 * 40 - 0.23815 * Math.log(165),
  );
assert.ok(Math.abs(fal - expectedFal) < 1e-9);

assert.equal(validateFev1FvcInput(createDefaultInput()).result, null);
assert.equal(
  validateFev1FvcInput(createExampleRealInput()).result?.ratioPercent,
  75,
);
assert.equal(
  validateFev1FvcInput({
    ...createExampleRealInput(),
    fvc: 0,
  }).result,
  null,
);
assert.equal(
  validateFev1FvcInput({
    ...createExampleAmericanPredictionInput(),
    ageYears: null,
  }).result,
  null,
);

{
  const worked = calculateFev1Fvc({ ...WORKED_EXAMPLE.inputs });
  assert.ok(
    Math.abs(worked.ratioPercent - WORKED_EXAMPLE.outputs.ratioPercent) < 1e-6,
  );
  assert.equal(worked.formattedRatio, WORKED_EXAMPLE.outputs.formattedRatio);
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('fev1-fvc-ratio calculation.test.ts: ok');
