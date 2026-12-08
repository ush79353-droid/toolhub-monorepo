import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWaterDemand } from './calculation';

describe('calculateWaterDemand', () => {
  it('1000 people @ 225 L with Omni factors', () => {
    const r = calculateWaterDemand({
      population: 1000,
      waterPerCapitaLPerDay: 225,
      allowanceFactor: 1.1,
      maxDayRatio: 1.4,
      peakHourRatio: 2.3,
    });
    assert.equal(r.averageLPerDay, 225 * 1000 * 1.1);
    assert.equal(r.maximumLPerDay, 1.4 * 225 * 1000 * 1.1);
    assert.ok(
      Math.abs(r.peakLPerSec - (2.3 * 225 * 1000 * 1.1) / 86400) < 1e-6,
    );
  });
});
