import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCo2BreathingEmission,
  wellMixedConcentration,
} from './calculation';
import { createDefaultInput } from './types';

describe('calculateCo2BreathingEmission', () => {
  it('well-mixed long stay asymptotes to E·N/(ACH·V) + residual init term', () => {
    // Independent fixture: ACH·t = 48 → e^(-48)≈0
    const c = wellMixedConcentration(0.13, 1, 6, 60, 8, 0.0004, 0);
    assert.ok(Math.abs(c - 0.13 / 360) < 1e-12);
  });

  it('default office / regular / empty → ~223–362 ppm band', () => {
    const r = calculateCo2BreathingEmission(createDefaultInput());
    assert.equal(r.floorAreaM2, 20);
    assert.equal(r.volumeM3, 60);
    assert.equal(r.ach, 6);
    assert.equal(r.concentrationMinPpm, 223);
    assert.equal(r.concentrationMaxPpm, 362);
    assert.equal(r.abovePel5000, false);
    assert.equal(r.crowded, false);
  });

  it('previously occupied raises the band above 1000 ppm', () => {
    const r = calculateCo2BreathingEmission({
      ...createDefaultInput(),
      initialState: 'occupied',
    });
    assert.equal(r.concentrationMinPpm, 1444);
    assert.equal(r.concentrationMaxPpm, 1583);
  });

  it('rejects non-positive room length', () => {
    assert.throws(() =>
      calculateCo2BreathingEmission({
        ...createDefaultInput(),
        lengthM: '0',
      }),
    );
  });
});
