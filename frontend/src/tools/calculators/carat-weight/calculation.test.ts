import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFancyDiamondWeight,
  calculateRoundDiamondWeight,
  convertCaratsToGrams,
  convertCaratsToMilligrams,
  convertGramsToCarats,
} from './calculation';
import { createEmptyInput, SHAPE_COEFFICIENT } from './types';
import { evaluateCaratWeight } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('carat-weight-calculator', () => {
  it('round 6.5 × 3.9 ≈ 1.005 ct', () => {
    const w = calculateRoundDiamondWeight(6.5, 3.9);
    const expected = 6.5 * 6.5 * 3.9 * 0.0061; // 1.0051275
    assert.ok(Math.abs(w - expected) < 1e-12);
  });

  it('round 5 × 3 = 0.4575 ct', () => {
    const w = calculateRoundDiamondWeight(5, 3);
    assert.equal(w, 5 * 5 * 3 * 0.0061);
    assert.ok(Math.abs(w - 0.4575) < 1e-12);
  });

  it('carat conversions', () => {
    assert.equal(convertCaratsToGrams(1), 0.2);
    assert.equal(convertCaratsToMilligrams(1), 200);
    assert.equal(convertCaratsToGrams(2.5), 0.5);
    assert.equal(convertCaratsToMilligrams(2.5), 500);
    assert.equal(convertCaratsToGrams(0.5), 0.1);
    assert.equal(convertCaratsToMilligrams(0.5), 100);
    assert.equal(convertGramsToCarats(0.2), 1);
  });

  it('oval 8×6×3.6 uses 0.0062', () => {
    const w = calculateFancyDiamondWeight('oval', 8, 6, 3.6);
    assert.equal(SHAPE_COEFFICIENT.oval, 0.0062);
    assert.equal(w, 8 * 6 * 3.6 * 0.0062);
  });

  it('evaluate round path', () => {
    const { errors, result } = evaluateCaratWeight({
      ...createEmptyInput(),
      diameter: '6.5',
      depth: '3.9',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    const expected = 6.5 * 6.5 * 3.9 * 0.0061;
    assert.ok(Math.abs(result!.carats - expected) < 1e-12);
    assert.ok(Math.abs(result!.grams - expected * 0.2) < 1e-12);
  });

  it('evaluate oval path', () => {
    const { result } = evaluateCaratWeight({
      ...createEmptyInput(),
      shape: 'oval',
      length: '8',
      width: '6',
      depth: '3.6',
    });
    assert.ok(result);
    assert.equal(result!.carats, 8 * 6 * 3.6 * 0.0062);
  });

  it('girdle thick increases weight', () => {
    const base = evaluateCaratWeight({
      ...createEmptyInput(),
      diameter: '6.5',
      depth: '3.9',
      girdle: 'medium',
    }).result!;
    const thick = evaluateCaratWeight({
      ...createEmptyInput(),
      diameter: '6.5',
      depth: '3.9',
      girdle: 'thick',
    }).result!;
    assert.ok(thick.carats > base.carats);
  });

  it('validation rejects zero / blank', () => {
    assert.ok(
      evaluateCaratWeight({
        ...createEmptyInput(),
        diameter: '0',
        depth: '3',
      }).errors.diameter
    );
    assert.ok(evaluateCaratWeight(createEmptyInput()).errors.depth);
  });
});

{
  const carats = calculateRoundDiamondWeight(
    WORKED_EXAMPLE.inputs.diameterMm,
    WORKED_EXAMPLE.inputs.depthMm,
  );
  assert.ok(Math.abs(carats - WORKED_EXAMPLE.outputs.carats) < 1e-6);
  assert.ok(
    Math.abs(convertCaratsToGrams(carats) - WORKED_EXAMPLE.outputs.grams) <
      1e-6,
  );
  assert.ok(
    Math.abs(
      convertCaratsToMilligrams(carats) - WORKED_EXAMPLE.outputs.milligrams,
    ) < 1e-6,
  );
}

console.log('carat-weight/calculation.test.ts: ok');
