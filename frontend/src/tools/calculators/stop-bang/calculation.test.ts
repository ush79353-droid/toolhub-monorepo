import assert from 'node:assert/strict';
import { calculateBmi, calculateStopBang, classifyStopBangRisk } from './calculation';
import { createDefaultInput } from './types';
import { validateStopBangInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// All zero (female, no flags, BMI 22)
const zero = calculateStopBang({
  isMale: false,
  bmi: 22,
  ageOver50: false,
  neckLarge: false,
  highBloodPressure: false,
  observedApnea: false,
  loudSnoring: false,
  daytimeTired: false,
});
assert.equal(zero.score, 0);
assert.equal(zero.risk, 'low');

// All eight
const all = calculateStopBang({
  isMale: true,
  bmi: 36,
  ageOver50: true,
  neckLarge: true,
  highBloodPressure: true,
  observedApnea: true,
  loudSnoring: true,
  daytimeTired: true,
});
assert.equal(all.score, 8);
assert.equal(all.risk, 'high');

// BMI boundary: 35 exactly → B item 0; 35.1 → 1
assert.equal(
  calculateStopBang({
    isMale: false,
    bmi: 35,
    ageOver50: false,
    neckLarge: false,
    highBloodPressure: false,
    observedApnea: false,
    loudSnoring: false,
    daytimeTired: false,
  }).itemPoints.bmi,
  0,
);
assert.equal(
  calculateStopBang({
    isMale: false,
    bmi: 35.1,
    ageOver50: false,
    neckLarge: false,
    highBloodPressure: false,
    observedApnea: false,
    loudSnoring: false,
    daytimeTired: false,
  }).itemPoints.bmi,
  1,
);

// Alternative high risk: 2 STOP + male
const alt = classifyStopBangRisk(2, 2, true, false, false);
assert.equal(alt.risk, 'high');
assert.equal(alt.alternativeHighRisk, true);

// BMI 70kg / 1.7m ≈ 24.2
assert.ok(Math.abs(calculateBmi(1.7, 70) - 24.221) < 0.01);

assert.equal(validateStopBangInput(createDefaultInput()).result, null);

const maleOnly = { ...createDefaultInput(), sex: 'male' as const };
const v = validateStopBangInput(maleOnly);
assert.equal(v.isValid, true);
assert.equal(v.result!.score, 1);
assert.equal(v.result!.itemPoints.gender, 1);

// WORKED_EXAMPLE locked to engine
{
  const out = calculateStopBang(WORKED_EXAMPLE.inputs);
  assert.equal(out.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(out.bmi, WORKED_EXAMPLE.outputs.bmi);
  assert.equal(out.bmiOver35, WORKED_EXAMPLE.outputs.bmiOver35);
  assert.equal(out.isMale, WORKED_EXAMPLE.outputs.isMale);
  assert.equal(out.risk, WORKED_EXAMPLE.outputs.risk);
  assert.equal(out.riskLabel, WORKED_EXAMPLE.outputs.riskLabel);
  assert.equal(
    out.alternativeHighRisk,
    WORKED_EXAMPLE.outputs.alternativeHighRisk
  );
}

console.log('stop-bang calculation.test.ts: ok');
