import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFancyDiamondWeight,
  calculateMmToCarat,
  calculateRoundDiamondWeight,
  convertCaratsToGrams,
  formatCarats,
} from './calculation';
import {
  createEmptyInput,
  DIAMOND_SHAPES,
  SHAPE_COEFFICIENT,
} from './types';
import { evaluateMmToCarat } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('mm-to-carat-conversion', () => {
  it('reference round 6 × 2 → 0.4392 ct', () => {
    const w = calculateRoundDiamondWeight(6, 2);
    assert.equal(w, 6 * 6 * 2 * 0.0061);
    assert.ok(Math.abs(w - 0.4392) < 1e-12);
    assert.equal(formatCarats(w), '0.439');
  });

  it('evaluate matches reference with neutral adjustments', () => {
    const r = evaluateMmToCarat({
      ...createEmptyInput(),
      diameter: '6',
      depth: '2',
    }).result!;
    assert.ok(Math.abs(r.carats - 0.4392) < 1e-12);
    assert.equal(r.caratLabel, '0.439 ct');
  });

  it('oval uses 0.0062', () => {
    assert.equal(
      calculateFancyDiamondWeight('oval', 8, 6, 3.6),
      8 * 6 * 3.6 * 0.0062
    );
  });

  it('all twelve shapes have coefficients', () => {
    assert.equal(DIAMOND_SHAPES.length, 12);
    assert.equal(DIAMOND_SHAPES[0], 'round');
    for (const s of DIAMOND_SHAPES) {
      assert.ok(SHAPE_COEFFICIENT[s] > 0);
    }
  });

  it('girdle and shape correction multiply once', () => {
    const base = 6 * 6 * 2 * 0.0061;
    const r = calculateMmToCarat({
      shape: 'round',
      diameterMm: 6,
      lengthMm: null,
      widthMm: null,
      depthMm: 2,
      girdle: 'thick',
      shapeCorrection: 1.1,
    });
    assert.ok(Math.abs(r.carats - base * 1.04 * 1.1) < 1e-10);
  });

  it('1 ct = 0.2 g', () => {
    assert.equal(convertCaratsToGrams(1), 0.2);
  });

  it('validation rejects zero / blank', () => {
    assert.ok(
      evaluateMmToCarat({
        ...createEmptyInput(),
        diameter: '0',
        depth: '2',
      }).errors.diameter
    );
    assert.equal(
      evaluateMmToCarat({
        ...createEmptyInput(),
        diameter: '6',
        depth: '',
      }).result,
      null
    );
  });

  it('rejects negative shape correction', () => {
    const e = evaluateMmToCarat({
      ...createEmptyInput(),
      diameter: '6',
      depth: '2',
      shapeCorrection: '-1',
    });
    assert.ok(e.errors.shapeCorrection);
  });
});

const worked = calculateMmToCarat({
  shape: WORKED_EXAMPLE.inputs.shape,
  diameterMm: WORKED_EXAMPLE.inputs.diameterMm,
  lengthMm: WORKED_EXAMPLE.inputs.lengthMm,
  widthMm: WORKED_EXAMPLE.inputs.widthMm,
  depthMm: WORKED_EXAMPLE.inputs.depthMm,
  girdle: WORKED_EXAMPLE.inputs.girdle,
  shapeCorrection: WORKED_EXAMPLE.inputs.shapeCorrection,
});
assert.ok(Math.abs(worked.carats - WORKED_EXAMPLE.outputs.carats) < 1e-6);
assert.ok(Math.abs(worked.grams - WORKED_EXAMPLE.outputs.grams) < 1e-6);
assert.ok(Math.abs(worked.milligrams - WORKED_EXAMPLE.outputs.milligrams) < 1e-6);
assert.equal(worked.caratLabel, WORKED_EXAMPLE.outputs.caratLabel);
assert.equal(worked.gramLabel, WORKED_EXAMPLE.outputs.gramLabel);
