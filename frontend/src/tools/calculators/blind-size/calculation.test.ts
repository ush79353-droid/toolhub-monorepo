/**
 * Blind Size Calculator — runnable self-check
 * npx tsx src/tools/calculators/blind-size/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateBlindOrderingSize,
  calculateDiagonalDifference,
  calculateHeightVariation,
  calculateInsideMountHeight,
  calculateInsideMountWidth,
  calculateManufacturedWidth,
  calculateOutsideMountHeight,
  calculateOutsideMountWidth,
  calculateWidthVariation,
  convertBlindUnits,
  formatFractionalInches,
  parseFractionalInches,
} from './calculation';
import { validateBlindMeasurements } from './validation';
import { createBlankInput, createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `expected ${b}, got ${a}`);
}

// Test H — fraction
nearly(parseFractionalInches('34 7/8')!, 34.875);
nearly(parseFractionalInches('35 1/4')!, 35.25);
nearly(parseFractionalInches('36.5')!, 36.5);
nearly(parseFractionalInches('36')!, 36);
assert.equal(formatFractionalInches(34.875), '34 7/8');
assert.equal(formatFractionalInches(0.375), '3/8');

// Test A
nearly(calculateInsideMountWidth(35.25, 35.0, 34.875), 34.875);
nearly(calculateWidthVariation(35.25, 35.0, 34.875), 0.375);

// Test B
nearly(calculateInsideMountHeight(60, 60.25, 59.875), 60.25);
nearly(calculateHeightVariation(60, 60.25, 59.875), 0.375);

// Test C — manufacturer mode
{
  const r = calculateBlindOrderingSize({
    mountType: 'inside',
    unit: 'in',
    blindType: 'roller',
    sizingMethod: 'custom',
    topWidthIn: 35.25,
    middleWidthIn: 35,
    bottomWidthIn: 34.875,
    leftHeightIn: 60,
    centerHeightIn: 60.25,
    rightHeightIn: 59.875,
    openingWidthIn: 0,
    openingHeightIn: 0,
    overlapLeftIn: 0,
    overlapRightIn: 0,
    overlapTopIn: 0,
    overlapBottomIn: 0,
    deductionMode: 'manufacturer',
    manualDeductionIn: null,
    recessDepthIn: null,
    requiredRecessDepthIn: null,
    diagonal1In: null,
    diagonal2In: null,
    manufacturerToleranceIn: null,
  });
  assert.ok(r);
  nearly(r!.measuredWidthIn, 34.875);
  nearly(r!.orderingWidthIn, 34.875);
  nearly(r!.orderingHeightIn, 60.25);
  nearly(r!.widthVariationIn, 0.375);
  nearly(r!.heightVariationIn, 0.375);
}

// Test D — manual deduction
nearly(calculateManufacturedWidth(34.875, 0.125), 34.75);
{
  const r = calculateBlindOrderingSize({
    mountType: 'inside',
    unit: 'in',
    blindType: 'roller',
    sizingMethod: 'custom',
    topWidthIn: 35.25,
    middleWidthIn: 35,
    bottomWidthIn: 34.875,
    leftHeightIn: 60,
    centerHeightIn: 60.25,
    rightHeightIn: 59.875,
    openingWidthIn: 0,
    openingHeightIn: 0,
    overlapLeftIn: 0,
    overlapRightIn: 0,
    overlapTopIn: 0,
    overlapBottomIn: 0,
    deductionMode: 'manual',
    manualDeductionIn: 0.125,
    recessDepthIn: null,
    requiredRecessDepthIn: null,
    diagonal1In: null,
    diagonal2In: null,
    manufacturerToleranceIn: null,
  });
  assert.ok(r);
  nearly(r!.manufacturedWidthIn!, 34.75);
  nearly(r!.orderingWidthIn, 34.75);
}

// Test E / F — outside
nearly(calculateOutsideMountWidth(36, 1.5, 1.5), 39);
nearly(calculateOutsideMountHeight(60, 3, 2), 65);
{
  const r = calculateBlindOrderingSize({
    mountType: 'outside',
    unit: 'in',
    blindType: 'venetian',
    sizingMethod: 'custom',
    topWidthIn: 36,
    middleWidthIn: 36,
    bottomWidthIn: 36,
    leftHeightIn: 60,
    centerHeightIn: 60,
    rightHeightIn: 60,
    openingWidthIn: 36,
    openingHeightIn: 60,
    overlapLeftIn: 1.5,
    overlapRightIn: 1.5,
    overlapTopIn: 3,
    overlapBottomIn: 2,
    deductionMode: 'manufacturer',
    manualDeductionIn: null,
    recessDepthIn: null,
    requiredRecessDepthIn: null,
    diagonal1In: null,
    diagonal2In: null,
    manufacturerToleranceIn: null,
  });
  assert.ok(r);
  nearly(r!.orderingWidthIn, 39);
  nearly(r!.orderingHeightIn, 65);
}

// Test G — unit conversion
nearly(convertBlindUnits(36, 'in', 'cm'), 91.44);
nearly(convertBlindUnits(36, 'in', 'mm'), 914.4);

// Diagonals
nearly(calculateDiagonalDifference(70, 70.25), 0.25);

// Test I — reset defaults valid
{
  const v = validateBlindMeasurements(createEmptyInput());
  assert.equal(v.isValid, true);
  assert.ok(v.result);
  nearly(v.result!.orderingWidthIn, 34.875);
}

// Test J — blank invalid; mount switch via validation
{
  assert.equal(validateBlindMeasurements(createBlankInput()).isValid, false);
  const outside = createEmptyInput();
  outside.mountType = 'outside';
  const v = validateBlindMeasurements(outside);
  assert.equal(v.isValid, true);
  nearly(v.result!.orderingWidthIn, 39);
  nearly(v.result!.orderingHeightIn, 65);
}

// Validation edges
{
  const neg = createEmptyInput();
  neg.topWidth = '-1';
  assert.equal(validateBlindMeasurements(neg).isValid, false);
  const bad = createEmptyInput();
  bad.topWidth = 'NaN';
  assert.equal(validateBlindMeasurements(bad).isValid, false);
  const overDeduct = createEmptyInput();
  overDeduct.deductionMode = 'manual';
  overDeduct.manualWidthDeduction = '100';
  assert.equal(validateBlindMeasurements(overDeduct).isValid, false);
}

{
  const example = calculateBlindOrderingSize({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.ok(
    Math.abs(example.measuredWidthIn - WORKED_EXAMPLE.outputs.measuredWidthIn) < 1e-6,
  );
  assert.ok(
    Math.abs(example.measuredHeightIn - WORKED_EXAMPLE.outputs.measuredHeightIn) < 1e-6,
  );
  assert.ok(
    Math.abs(example.averageWidthIn - WORKED_EXAMPLE.outputs.averageWidthIn) < 1e-6,
  );
  assert.ok(
    Math.abs(example.averageHeightIn - WORKED_EXAMPLE.outputs.averageHeightIn) < 1e-6,
  );
  assert.ok(
    Math.abs(example.widthVariationIn - WORKED_EXAMPLE.outputs.widthVariationIn) < 1e-6,
  );
  assert.ok(
    Math.abs(example.heightVariationIn - WORKED_EXAMPLE.outputs.heightVariationIn) < 1e-6,
  );
  assert.ok(
    Math.abs(example.orderingWidthIn - WORKED_EXAMPLE.outputs.orderingWidthIn) < 1e-6,
  );
  assert.ok(
    Math.abs(example.orderingHeightIn - WORKED_EXAMPLE.outputs.orderingHeightIn) < 1e-6,
  );
  assert.equal(example.manufacturedWidthIn, WORKED_EXAMPLE.outputs.manufacturedWidthIn);
}

console.log('blind-size calculation.test.ts: ok');
