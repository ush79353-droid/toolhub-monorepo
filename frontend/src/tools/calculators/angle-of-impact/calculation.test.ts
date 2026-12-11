import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  angleOfImpactDegrees,
  calculateAngleOfImpact,
  convertLength,
  toMillimeters,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateAngleOfImpact } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 0.02) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ~${expected}, got ${actual}`
  );
}

describe('angle-of-impact-calculator', () => {
  it('5/10 → 30°', () => {
    approx(angleOfImpactDegrees(5, 10), 30);
  });

  it('≈7.07/10 → ≈45°', () => {
    approx(angleOfImpactDegrees(7.07, 10), 45, 0.05);
  });

  it('10/10 → 90°', () => {
    approx(angleOfImpactDegrees(10, 10), 90);
  });

  it('rejects width > length, zero, and negative', () => {
    assert.throws(() => angleOfImpactDegrees(11, 10));
    assert.throws(() => angleOfImpactDegrees(0, 10));
    assert.throws(() => angleOfImpactDegrees(5, 0));
    assert.throws(() => angleOfImpactDegrees(-1, 10));
  });

  it('unit conversion leaves angle unchanged', () => {
    const cm = calculateAngleOfImpact({
      length: '10',
      width: '5',
      lengthUnit: 'cm',
      widthUnit: 'cm',
    });
    const mm = calculateAngleOfImpact({
      length: '100',
      width: '50',
      lengthUnit: 'mm',
      widthUnit: 'mm',
    });
    const mixed = calculateAngleOfImpact({
      length: '0.1',
      width: '50',
      lengthUnit: 'm',
      widthUnit: 'mm',
    });
    approx(cm.angleDegrees, 30);
    approx(mm.angleDegrees, 30);
    approx(mixed.angleDegrees, 30);
    assert.equal(toMillimeters(1, 'cm'), 10);
    approx(convertLength(1, 'in', 'mm'), 25.4, 1e-9);
  });

  it('default empty input is 10 cm × 5 cm → 30°', () => {
    const r = calculateAngleOfImpact(createEmptyInput());
    approx(r.angleDegrees, 30);
    assert.ok(r.formulaSteps.length >= 3);
    assert.match(r.angleLabel, /30\.00°/);
  });

  it('validation rejects blank, non-numeric, and w>l', () => {
    const blank = evaluateAngleOfImpact(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.length);
    assert.ok(blank.errors.width);

    const bad = evaluateAngleOfImpact({
      length: '10',
      width: '12',
      lengthUnit: 'cm',
      widthUnit: 'cm',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.width);

    const neg = evaluateAngleOfImpact({
      length: '-3',
      width: '1',
      lengthUnit: 'cm',
      widthUnit: 'cm',
    });
    assert.equal(neg.result, null);
    assert.ok(neg.errors.length);
  });

  it('result stays within 0–90°', () => {
    const tiny = angleOfImpactDegrees(0.001, 10);
    assert.ok(tiny > 0 && tiny < 90);
    assert.equal(angleOfImpactDegrees(10, 10), 90);
  });
});

{
  const example = calculateAngleOfImpact({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(example.ratio - WORKED_EXAMPLE.outputs.ratio) < 1e-6);
  assert.ok(Math.abs(example.angleDegrees - WORKED_EXAMPLE.outputs.angleDegrees) < 1e-6);
  assert.equal(example.angleLabel, WORKED_EXAMPLE.outputs.angleLabel);
  assert.equal(example.ratioLabel, WORKED_EXAMPLE.outputs.ratioLabel);
}

console.log('angle-of-impact calculation.test.ts: ok');
