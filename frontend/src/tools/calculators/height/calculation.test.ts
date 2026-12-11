/**
 * Height Calculator fixtures.
 * Run: npx tsx src/tools/calculators/height/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPrediction,
  calculateFemaleHeightPrediction,
  calculateHeightRange,
  calculateMaleHeightPrediction,
  calculateMetricHeightConversion,
  calculateMidParentalHeight,
  calculateUSHeightConversion,
  convertCmToFeetInches,
  convertFeetInchesToCm,
  convertHeightToCm,
  formatImperial,
} from './calculation';
import {
  createDefaultChildInput,
  createDefaultParentInput,
  PREDICTION_RANGE_CM,
} from './types';
import {
  evaluateChildHeight,
  evaluateConverterMetric,
  evaluateConverterUs,
  evaluateParentHeight,
  switchChildUnitSystem,
  switchParentUnitSystem,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1 — Male mid-parental
{
  const cm = calculateMaleHeightPrediction(164, 178);
  assert.equal(cm, 177.5);
  assert.equal(calculateMidParentalHeight(164, 178, 'male'), 177.5);
}

// Test 2 — Female mid-parental
{
  const cm = calculateFemaleHeightPrediction(164, 178);
  assert.equal(cm, 164.5);
}

// Test 3 — US to metric: 5 ft 5 in = 165.10 cm
{
  const conv = calculateUSHeightConversion(5, 5);
  assert.ok(Math.abs(conv.centimeters - 165.1) < 1e-9);
  assert.equal(convertFeetInchesToCm(5, 5), 165.1);
}

// Test 4 — Metric to US: 178 cm ≈ 5 ft 10 in
{
  const conv = calculateMetricHeightConversion(178);
  assert.equal(conv.feet, 5);
  assert.ok(Math.abs(conv.inches - 10.0787) < 0.01);
  assert.equal(formatImperial(conv.feet, conv.inches), '5 ft 10.1 in');
}

// Test 5 — Unit switching preserves measurement
{
  let child = createDefaultChildInput();
  child = {
    ...child,
    unitSystem: 'metric',
    childHeight: '165.1',
    childHeightUnit: 'cm',
    motherHeight: '164',
    motherHeightUnit: 'cm',
    fatherHeight: '178',
    fatherHeightUnit: 'cm',
    childWeight: '20',
    childWeightUnit: 'kg',
  };
  const us = switchChildUnitSystem(child, 'us');
  assert.equal(us.unitSystem, 'us');
  assert.equal(us.childFeet, '5');
  assert.ok(Math.abs(Number(us.childInches) - 5) < 0.05);
  const back = switchChildUnitSystem(us, 'metric');
  assert.ok(Math.abs(Number(back.childHeight) - 165.1) < 0.05);
}

// Test 6 — Prediction range
{
  const range = calculateHeightRange(177.5);
  assert.equal(range.low, 177.5 - PREDICTION_RANGE_CM);
  assert.equal(range.high, 177.5 + PREDICTION_RANGE_CM);
  const pred = buildPrediction(164, 178, 'male');
  assert.equal(pred.predictedCm, 177.5);
  assert.equal(pred.rangeLowCm, 169);
  assert.equal(pred.rangeHighCm, 186);
}

// Test 7 — Validation
{
  const bad = evaluateChildHeight({
    ...createDefaultChildInput(),
    age: '-1',
    childHeight: '',
    childFeet: '',
    childInches: '',
    childWeight: '',
    motherFeet: '',
    motherInches: '',
    fatherFeet: '',
    fatherInches: '',
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.age);
  assert.ok(bad.errors.childHeight);
  assert.ok(bad.errors.motherHeight);
}

// Test 8 — Independent calculators (clear one state shape)
{
  const parentOk = evaluateParentHeight({
    ...createDefaultParentInput(),
    unitSystem: 'metric',
    motherHeight: '164',
    motherHeightUnit: 'cm',
    fatherHeight: '178',
    fatherHeightUnit: 'cm',
  });
  assert.ok(parentOk.result);
  assert.equal(parentOk.result!.boy.predictedCm, 177.5);
  assert.equal(parentOk.result!.girl.predictedCm, 164.5);

  const childOk = evaluateChildHeight({
    ...createDefaultChildInput(),
    unitSystem: 'metric',
    age: '5.2',
    sex: 'male',
    childHeight: '110',
    childHeightUnit: 'cm',
    childWeight: '18',
    childWeightUnit: 'kg',
    motherHeight: '164',
    motherHeightUnit: 'cm',
    fatherHeight: '178',
    fatherHeightUnit: 'cm',
  });
  assert.ok(childOk.result);
  assert.equal(childOk.result!.prediction.predictedCm, 177.5);
  // Parent result object is independent of child evaluation
  assert.equal(parentOk.result!.girl.predictedCm, 164.5);
}

// Converter evaluate
{
  const us = evaluateConverterUs({ feet: '5', inches: '5' });
  assert.ok(us.result);
  assert.ok(Math.abs(us.result!.centimeters - 165.1) < 1e-9);

  const metric = evaluateConverterMetric({ centimeters: '178' });
  assert.ok(metric.result);
  assert.equal(metric.result!.feet, 5);
  assert.ok(metric.result!.inches > 10 && metric.result!.inches < 10.1);
}

// Parent unit switch
{
  const p = switchParentUnitSystem(
    {
      ...createDefaultParentInput(),
      unitSystem: 'metric',
      motherHeight: '164',
      motherHeightUnit: 'cm',
      fatherHeight: '178',
      fatherHeightUnit: 'cm',
    },
    'us',
  );
  assert.equal(p.unitSystem, 'us');
  assert.ok(Number(p.motherFeet) >= 5);
}

// cm ↔ inches helpers
assert.ok(Math.abs(convertHeightToCm(65, 'in') - 165.1) < 1e-9);
{
  const fi = convertCmToFeetInches(165.1);
  assert.equal(fi.feet, 5);
  assert.ok(Math.abs(fi.inches - 5) < 0.01);
}

{
  const example = buildPrediction(
    WORKED_EXAMPLE.inputs.motherCm,
    WORKED_EXAMPLE.inputs.fatherCm,
    WORKED_EXAMPLE.inputs.sex,
  );
  assert.ok(
    Math.abs(example.predictedCm - WORKED_EXAMPLE.outputs.predictedCm) < 1e-6,
  );
  assert.equal(example.rangeLowCm, WORKED_EXAMPLE.outputs.rangeLowCm);
  assert.equal(example.rangeHighCm, WORKED_EXAMPLE.outputs.rangeHighCm);
  assert.equal(example.feet, WORKED_EXAMPLE.outputs.feet);
  assert.ok(
    Math.abs(example.inches - WORKED_EXAMPLE.outputs.inches) < 1e-6,
  );
  assert.equal(
    example.displayImperial,
    WORKED_EXAMPLE.outputs.displayImperial,
  );
  assert.equal(example.displayMetric, WORKED_EXAMPLE.outputs.displayMetric);
  assert.equal(example.formula, WORKED_EXAMPLE.outputs.formula);
}

console.log('height calculation.test.ts: ok');
