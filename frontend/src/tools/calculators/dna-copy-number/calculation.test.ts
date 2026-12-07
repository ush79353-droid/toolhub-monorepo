import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDnaCopyNumber } from './calculation';

describe('dna-copy-number', () => {
  it('Omni genome example ≈ 2.91×10^7 copies/µL', () => {
    const r = calculateDnaCopyNumber({
      concentrationNgPerUl: 150,
      templateLengthBp: 4_700_000,
      baseWeightDa: 660,
      resultExponent: 7,
      pcrCycles: null,
    });
    assert.ok(Math.abs(r.copiesPerUl - 29_110_538) / 29_110_538 < 0.002);
    assert.ok(Math.abs(r.displayMantissa - 2.911) < 0.01);
  });

  it('PCR doubles each cycle', () => {
    const r = calculateDnaCopyNumber({
      concentrationNgPerUl: 150,
      templateLengthBp: 4_700_000,
      baseWeightDa: 660,
      resultExponent: 7,
      pcrCycles: 2,
    });
    assert.ok(r.pcrCopiesAfter != null);
    assert.ok(
      Math.abs(r.pcrCopiesAfter! - r.copiesPerUl * 4) / r.copiesPerUl < 1e-9,
    );
  });

  it('rejects non-positive length', () => {
    assert.throws(() =>
      calculateDnaCopyNumber({
        concentrationNgPerUl: 1,
        templateLengthBp: 0,
        baseWeightDa: 660,
        resultExponent: 7,
        pcrCycles: null,
      }),
    );
  });
});
