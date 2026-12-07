import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDailyLightIntegral } from './calculation';

describe('daily-light-integral', () => {
  it('Omni: 9 h × 1500 PPFD → 48.6 DLI', () => {
    const r = calculateDailyLightIntegral({
      lightHours: 9,
      ppfd: 1500,
    });
    assert.ok(Math.abs(r.dli - 48.6) < 1e-9);
  });

  it('solves PPFD from DLI and hours', () => {
    const r = calculateDailyLightIntegral({
      lightHours: 9,
      dli: 48.6,
    });
    assert.ok(Math.abs(r.ppfd - 1500) < 1e-6);
  });

  it('rejects hours > 24', () => {
    assert.throws(() =>
      calculateDailyLightIntegral({ lightHours: 25, ppfd: 100 }),
    );
  });
});
