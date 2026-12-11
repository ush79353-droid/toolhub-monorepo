import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDiamondCarat,
  calculateFancyDiamondWeight,
  calculateRoundDiamondWeight,
  convertCaratsToGrams,
  convertCaratsToMilligrams,
} from './calculation';
import {
  createEmptyInput,
  DIAMOND_SHAPES,
  SHAPE_COEFFICIENT,
} from './types';
import { evaluateDiamondCarat } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('diamond-carat-calculator', () => {
  it('round 6.5 × 3.9 = 1.0051275 ct', () => {
    const w = calculateRoundDiamondWeight(6.5, 3.9);
    assert.equal(w, 6.5 * 6.5 * 3.9 * 0.0061);
  });

  it('oval 8×6×3.6 uses 0.0062', () => {
    const w = calculateFancyDiamondWeight('oval', 8, 6, 3.6);
    assert.equal(w, 8 * 6 * 3.6 * 0.0062);
  });

  it('baguette and trillion coefficients', () => {
    assert.equal(SHAPE_COEFFICIENT.baguette, 0.0097);
    assert.equal(SHAPE_COEFFICIENT.trillion, 0.0057);
    assert.equal(
      calculateFancyDiamondWeight('baguette', 10, 3, 2),
      10 * 3 * 2 * 0.0097
    );
    assert.equal(
      calculateFancyDiamondWeight('trillion', 7, 7, 3),
      7 * 7 * 3 * 0.0057
    );
  });

  it('all twelve shapes have coefficients', () => {
    assert.equal(DIAMOND_SHAPES.length, 12);
    for (const s of DIAMOND_SHAPES) {
      assert.ok(SHAPE_COEFFICIENT[s] > 0);
    }
  });

  it('carat ↔ mg/g', () => {
    assert.equal(convertCaratsToGrams(1), 0.2);
    assert.equal(convertCaratsToMilligrams(1), 200);
  });

  it('evaluate round + GT/WC/AF', () => {
    const base = evaluateDiamondCarat({
      ...createEmptyInput(),
      diameter: '6.5',
      depth: '3.9',
    }).result!;
    const expected = 6.5 * 6.5 * 3.9 * 0.0061;
    assert.ok(Math.abs(base.carats - expected) < 1e-12);

    const adjusted = evaluateDiamondCarat({
      ...createEmptyInput(),
      diameter: '6.5',
      depth: '3.9',
      girdle: 'thick',
      weightCorrection: '1.1',
      adjustmentFactor: '1.05',
    }).result!;
    assert.ok(
      Math.abs(adjusted.carats - expected * 1.04 * 1.1 * 1.05) < 1e-10
    );
  });

  it('validation rejects zero / blank', () => {
    assert.ok(
      evaluateDiamondCarat({
        ...createEmptyInput(),
        diameter: '0',
        depth: '3',
      }).errors.diameter
    );
    assert.ok(evaluateDiamondCarat(createEmptyInput()).errors.depth);
  });

});

{
  const worked = calculateDiamondCarat({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(worked.carats - WORKED_EXAMPLE.outputs.carats) < 1e-6);
  assert.ok(Math.abs(worked.grams - WORKED_EXAMPLE.outputs.grams) < 1e-6);
  assert.ok(Math.abs(worked.milligrams - WORKED_EXAMPLE.outputs.milligrams) < 1e-6);
  assert.ok(Math.abs(worked.coefficient - WORKED_EXAMPLE.outputs.coefficient) < 1e-6);
  assert.equal(worked.caratLabel, WORKED_EXAMPLE.outputs.caratLabel);
  assert.equal(worked.gramLabel, WORKED_EXAMPLE.outputs.gramLabel);
}

console.log('diamond-carat calculation.test.ts: ok');
