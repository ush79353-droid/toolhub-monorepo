import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSolarPanelWattage } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculateSolarPanelWattage(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(example.arraySizeKw - WORKED_EXAMPLE.outputs.arraySizeKw) < 1e-6,
  );
  assert.equal(example.solarHoursUsed, WORKED_EXAMPLE.outputs.solarHoursUsed);
}

console.log('solar-panel-wattage calculation.test.ts: ok');
