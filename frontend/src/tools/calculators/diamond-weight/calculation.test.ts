import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDiamondWeight,
  calculateFancyDiamondWeight,
  calculateRoundDiamondWeight,
  convertCaratsToGrams,
  convertLengthToMm,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  DIAMOND_SHAPES,
  SHAPE_COEFFICIENT,
} from './types';
import { evaluateDiamondWeight } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('diamond-weight-calculator', () => {
  it('round 6.5 × 3.9 uses 0.0061', () => {
    const w = calculateRoundDiamondWeight(6.5, 3.9);
    assert.equal(w, 6.5 * 6.5 * 3.9 * 0.0061);
  });

  it('ten brief shapes have distinct coefficients', () => {
    assert.equal(DIAMOND_SHAPES.length, 10);
    assert.equal(SHAPE_COEFFICIENT.round, 0.0061);
    assert.equal(SHAPE_COEFFICIENT.oval, 0.0062);
    assert.equal(SHAPE_COEFFICIENT.princess, 0.0083);
    assert.equal(SHAPE_COEFFICIENT.emerald, 0.0092);
    assert.equal(SHAPE_COEFFICIENT.cushion, 0.0081);
    assert.equal(SHAPE_COEFFICIENT.radiant, 0.0081);
    assert.equal(SHAPE_COEFFICIENT.pear, 0.00615);
    assert.equal(SHAPE_COEFFICIENT.marquise, 0.0059);
    assert.equal(SHAPE_COEFFICIENT.heart, 0.0059);
    assert.equal(SHAPE_COEFFICIENT.asscher, 0.008);
  });

  it('fancy formulas for each non-round shape', () => {
    for (const shape of DIAMOND_SHAPES) {
      if (shape === 'round') continue;
      const w = calculateFancyDiamondWeight(shape, 8, 6, 3.6);
      assert.equal(w, 8 * 6 * 3.6 * SHAPE_COEFFICIENT[shape]);
    }
  });

  it('unit conversion mm/cm/in', () => {
    assert.equal(convertLengthToMm(1, 'cm'), 10);
    assert.equal(convertLengthToMm(1, 'in'), 25.4);
    assert.equal(convertCaratsToGrams(1), 0.2);
  });

  it('default empty input estimates ~1.005 ct', () => {
    const r = evaluateDiamondWeight(createEmptyInput()).result!;
    assert.ok(Math.abs(r.carats - 6.5 * 6.5 * 3.9 * 0.0061) < 1e-12);
  });

  it('girdle + WC + AF multiply', () => {
    const base = 6.5 * 6.5 * 3.9 * 0.0061;
    const r = evaluateDiamondWeight({
      ...createEmptyInput(),
      girdle: 'thick',
      weightCorrection: '1.1',
      adjustmentFactor: '1.05',
    }).result!;
    assert.ok(Math.abs(r.carats - base * 1.04 * 1.1 * 1.05) < 1e-10);
  });

  it('rejects zero / blank / unsupported shape', () => {
    assert.ok(
      evaluateDiamondWeight({
        ...createEmptyInput(),
        diameter: '0',
      }).errors.diameter
    );
    assert.equal(evaluateDiamondWeight(createBlankInput()).result, null);
    assert.ok(
      evaluateDiamondWeight({
        ...createEmptyInput(),
        shape: 'baguette' as typeof DIAMOND_SHAPES[number],
      }).errors.form
    );
  });
});

{
  const actual = calculateDiamondWeight(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(actual.carats - WORKED_EXAMPLE.outputs.carats) < 1e-6);
  assert.ok(Math.abs(actual.grams - WORKED_EXAMPLE.outputs.grams) < 1e-6);
  assert.ok(
    Math.abs(actual.milligrams - WORKED_EXAMPLE.outputs.milligrams) < 1e-6
  );
  assert.equal(actual.caratLabel, WORKED_EXAMPLE.outputs.caratLabel);
  assert.equal(actual.gramLabel, WORKED_EXAMPLE.outputs.gramLabel);
}

