import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCellDilution } from './calculation';

describe('cell-dilution', () => {
  it('solves V1 from C1,C2,V2 (Omni-style)', () => {
    const r = calculateCellDilution({
      initialConcentration: 1e7,
      volumeForSuspension: null,
      finalConcentration: 100,
      finalVolume: 1,
    });
    assert.equal(r.solvedField, 'volumeForSuspension');
    assert.ok(Math.abs(r.volumeForSuspension - 1e-5) < 1e-12);
    assert.ok(Math.abs(r.dilutionFactor - 1e5) < 1e-6);
  });

  it('solves C2 from C1,V1,V2', () => {
    const r = calculateCellDilution({
      initialConcentration: 1000,
      volumeForSuspension: 0.5,
      finalConcentration: null,
      finalVolume: 5,
    });
    assert.equal(r.finalConcentration, 100);
    assert.ok(Math.abs(r.diluentVolume - 4.5) < 1e-9);
  });

  it('rejects V1 > V2', () => {
    assert.throws(() =>
      calculateCellDilution({
        initialConcentration: 10,
        volumeForSuspension: null,
        finalConcentration: 100,
        finalVolume: 1,
      }),
    );
  });
});
