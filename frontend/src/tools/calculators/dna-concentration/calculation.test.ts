import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDnaConcentration } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('dna-concentration', () => {
  it('ssDNA CF=33, A=1, l=1, DF=1 → 33 µg/mL', () => {
    const r = calculateDnaConcentration({
      absorbance: 1,
      pathlengthCm: 1,
      dilutionFactor: 1,
      conversionFactor: 33,
    });
    assert.equal(r.concentrationUgPerMl, 33);
  });

  it('dsDNA with dilution', () => {
    const r = calculateDnaConcentration({
      absorbance: 0.5,
      pathlengthCm: 1,
      dilutionFactor: 10,
      conversionFactor: 50,
    });
    assert.equal(r.concentrationUgPerMl, 250);
  });

  it('rejects non-positive pathlength', () => {
    assert.throws(() =>
      calculateDnaConcentration({
        absorbance: 1,
        pathlengthCm: 0,
        dilutionFactor: 1,
        conversionFactor: 33,
      }),
    );
  });
});

describe('worked example lock', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const r = calculateDnaConcentration({ ...WORKED_EXAMPLE.inputs });
    assert.equal(
      r.concentrationUgPerMl,
      WORKED_EXAMPLE.outputs.concentrationUgPerMl,
    );
    assert.equal(r.conversionFactor, WORKED_EXAMPLE.outputs.conversionFactor);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
