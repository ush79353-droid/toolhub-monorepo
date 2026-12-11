import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDnaCopyNumber } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

describe('worked example lock', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const r = calculateDnaCopyNumber({ ...WORKED_EXAMPLE.inputs });
    assert.ok(
      Math.abs(r.copiesPerUl - WORKED_EXAMPLE.outputs.copiesPerUl) < 1e-6,
    );
    assert.ok(
      Math.abs(r.displayMantissa - WORKED_EXAMPLE.outputs.displayMantissa) <
        1e-6,
    );
    assert.equal(r.resultExponent, WORKED_EXAMPLE.outputs.resultExponent);
    assert.equal(r.pcrCopiesAfter, WORKED_EXAMPLE.outputs.pcrCopiesAfter);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
