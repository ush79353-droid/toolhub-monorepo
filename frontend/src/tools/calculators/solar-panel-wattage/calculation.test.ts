import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSolarPanelWattage } from './calculation';

describe('calculateSolarPanelWattage', () => {
  it('matches Omni array size equation', () => {
    const r = calculateSolarPanelWattage({
      kwhPerYear: 3650,
      solarHoursPerDay: 5,
      billOffsetPct: 90,
      efficiencyPct: 85,
    });
    const expected = (3650 / 365 / 5) * (90 / 85);
    assert.ok(Math.abs(r.arraySizeKw - expected) < 0.001);
  });
});
