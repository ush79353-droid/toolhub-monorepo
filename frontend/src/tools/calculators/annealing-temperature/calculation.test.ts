import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateAnnealingTemperature } from './calculation';

describe('annealing-temperature', () => {
  it('Omni example: primer 65.5 + target 88.6 → Ta ≈ 66.77 °C', () => {
    const r = calculateAnnealingTemperature({
      primerTmC: 65.5,
      targetTmC: 88.6,
    });
    const expected = 0.3 * 65.5 + 0.7 * 88.6 - 14.9;
    assert.ok(Math.abs(r.annealingTemperatureC - expected) < 1e-6);
    assert.ok(Math.abs(r.annealingTemperatureC - 66.77) < 0.01);
  });

  it('rejects non-positive Tm', () => {
    assert.throws(() =>
      calculateAnnealingTemperature({ primerTmC: 0, targetTmC: 80 }),
    );
  });
});
