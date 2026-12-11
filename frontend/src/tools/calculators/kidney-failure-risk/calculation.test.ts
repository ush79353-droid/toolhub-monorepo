import assert from 'node:assert/strict';
import {
  acrPoints,
  assertKidneyFailureRiskFixtures,
  calculateKidneyFailureRisk,
  egfrPoints,
} from './calculation';
import { createExampleInput } from './types';
import { validateKidneyFailureRiskInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assertKidneyFailureRiskFixtures();

const example = validateKidneyFailureRiskInput(createExampleInput());
if (!example.isValid || !example.result || example.result.totalPoints !== -27) {
  throw new Error('example input must score −27 pts');
}

const blank = validateKidneyFailureRiskInput({
  ...createExampleInput(),
  egfr: '',
});
if (blank.isValid || blank.result) {
  throw new Error('blank eGFR must withhold score');
}

const highEgfr = validateKidneyFailureRiskInput({
  ...createExampleInput(),
  egfr: '60',
});
if (highEgfr.isValid || highEgfr.result) {
  throw new Error('eGFR 60 must withhold score');
}

if (acrPoints('lt30') !== 0 || acrPoints('30to300') !== -14) {
  throw new Error('ACR categorical points mismatch');
}

if (egfrPoints(14.9) !== -35 || egfrPoints(15) !== -30 || egfrPoints(54.9) !== 5) {
  throw new Error('eGFR band edges mismatch');
}

const edgeAcr = calculateKidneyFailureRisk(
  {
    sex: 'female',
    ageYears: '45',
    acrBand: 'lt30',
    egfr: '45',
    albuminValue: '4',
    albuminUnit: 'g_dl',
    bicarbonateValue: '26',
    bicarbonateUnit: 'meq_l',
    calciumValue: '9.2',
    calciumUnit: 'mg_dl',
    phosphorusValue: '4',
    phosphorusUnit: 'mg_dl',
  },
  45,
  45,
  4,
  26,
  9.2,
  4
);
if (!edgeAcr || edgeAcr.breakdown.acrPoints !== 0) {
  throw new Error('ACR <30 must contribute 0 points (no midpoint)');
}

{
  const example = calculateKidneyFailureRisk(
    {
      sex: WORKED_EXAMPLE.inputs.sex,
      ageYears: WORKED_EXAMPLE.inputs.ageYears,
      acrBand: WORKED_EXAMPLE.inputs.acrBand,
      egfr: WORKED_EXAMPLE.inputs.egfr,
      albuminValue: WORKED_EXAMPLE.inputs.albuminValue,
      albuminUnit: WORKED_EXAMPLE.inputs.albuminUnit,
      bicarbonateValue: WORKED_EXAMPLE.inputs.bicarbonateValue,
      bicarbonateUnit: WORKED_EXAMPLE.inputs.bicarbonateUnit,
      calciumValue: WORKED_EXAMPLE.inputs.calciumValue,
      calciumUnit: WORKED_EXAMPLE.inputs.calciumUnit,
      phosphorusValue: WORKED_EXAMPLE.inputs.phosphorusValue,
      phosphorusUnit: WORKED_EXAMPLE.inputs.phosphorusUnit,
    },
    WORKED_EXAMPLE.inputs.ageYearsNum,
    WORKED_EXAMPLE.inputs.egfrNum,
    WORKED_EXAMPLE.inputs.albuminGDl,
    WORKED_EXAMPLE.inputs.bicarbMeqL,
    WORKED_EXAMPLE.inputs.calciumMgDl,
    WORKED_EXAMPLE.inputs.phosphorusMgDl,
  );
  assert.ok(example);
  assert.equal(example.totalPoints, WORKED_EXAMPLE.outputs.totalPoints);
  assert.equal(example.formattedPoints, WORKED_EXAMPLE.outputs.formattedPoints);
  assert.equal(
    example.fiveYearProbabilityLabel,
    WORKED_EXAMPLE.outputs.fiveYearProbabilityLabel,
  );
  assert.equal(example.breakdown.agePoints, WORKED_EXAMPLE.outputs.breakdown.agePoints);
  assert.equal(example.breakdown.sexPoints, WORKED_EXAMPLE.outputs.breakdown.sexPoints);
  assert.equal(example.breakdown.acrPoints, WORKED_EXAMPLE.outputs.breakdown.acrPoints);
  assert.equal(example.breakdown.egfrPoints, WORKED_EXAMPLE.outputs.breakdown.egfrPoints);
  assert.equal(example.breakdown.albuminPoints, WORKED_EXAMPLE.outputs.breakdown.albuminPoints);
  assert.equal(
    example.breakdown.bicarbonatePoints,
    WORKED_EXAMPLE.outputs.breakdown.bicarbonatePoints,
  );
  assert.equal(example.breakdown.calciumPoints, WORKED_EXAMPLE.outputs.breakdown.calciumPoints);
  assert.equal(
    example.breakdown.phosphorusPoints,
    WORKED_EXAMPLE.outputs.breakdown.phosphorusPoints,
  );
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('kidney-failure-risk calculation.test.ts: ok');
