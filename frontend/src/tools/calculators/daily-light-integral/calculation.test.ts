import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDailyLightIntegral } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('worked example matches engine', () => {
    const r = calculateDailyLightIntegral(WORKED_EXAMPLE.inputs);
    assert.equal(r.lightHours, WORKED_EXAMPLE.outputs.lightHours);
    assert.equal(r.ppfd, WORKED_EXAMPLE.outputs.ppfd);
    assert.ok(Math.abs(r.dli - WORKED_EXAMPLE.outputs.dli) < 1e-6);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
