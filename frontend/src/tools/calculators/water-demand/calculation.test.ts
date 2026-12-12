import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWaterDemand } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateWaterDemand', () => {
  it('1000 people @ 225 L with Omni factors', () => {
    const r = calculateWaterDemand({
      population: 1000,
      waterPerCapitaLPerDay: 225,
      allowanceFactor: 1.1,
      maxDayRatio: 1.4,
      peakHourRatio: 2.3,
    });
    assert.ok(Math.abs(r.averageLPerDay - 225 * 1000 * 1.1) < 1e-6);
    assert.ok(Math.abs(r.maximumLPerDay - 1.4 * 225 * 1000 * 1.1) < 1e-6);
    assert.ok(
      Math.abs(r.peakLPerSec - (2.3 * 225 * 1000 * 1.1) / 86400) < 1e-3,
    );
  });

  it('locks WORKED_EXAMPLE', () => {
    const r = calculateWaterDemand(WORKED_EXAMPLE.inputs);
    assert.equal(r.averageLPerDay, WORKED_EXAMPLE.outputs.averageLPerDay);
    assert.equal(r.maximumLPerDay, WORKED_EXAMPLE.outputs.maximumLPerDay);
    assert.ok(
      Math.abs(r.peakLPerSec - WORKED_EXAMPLE.outputs.peakLPerSec) < 1e-6,
    );
  });
});
