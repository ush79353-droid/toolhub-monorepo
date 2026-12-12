import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSolarPanel } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateSolarPanel', () => {
  it('Omni equation with 3650 kWh, 5 sun-hours, 90/85', () => {
    const r = calculateSolarPanel({
      kwhPerYear: 3650,
      solarHoursPerDay: 5,
      billOffsetPct: 90,
      efficiencyPct: 85,
      panelAreaM2: 1.4,
      powerPerPanelW: 300,
      roofAreaM2: 50,
    });
    // Independent: (3650/365/5)*(90/85) = 2*(90/85) = 2.117647...
    const expectedKw = (3650 / 365 / 5) * (90 / 85);
    assert.ok(Math.abs(r.arraySizeKw - expectedKw) < 0.001);
    assert.equal(r.panelsNeeded, Math.ceil((expectedKw * 1000) / 300));
    assert.equal(r.requiredAreaM2, Math.round(1.4 * r.panelsNeeded * 1000) / 1000);
    assert.equal(r.roofFits, true);
  });
});

{
  const example = calculateSolarPanel(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(example.arraySizeKw - WORKED_EXAMPLE.outputs.arraySizeKw) < 1e-6,
  );
  assert.equal(example.panelsNeeded, WORKED_EXAMPLE.outputs.panelsNeeded);
  assert.ok(
    Math.abs(example.requiredAreaM2 - WORKED_EXAMPLE.outputs.requiredAreaM2) <
      1e-6,
  );
  assert.equal(example.roofFits, WORKED_EXAMPLE.outputs.roofFits);
  assert.equal(example.solarHoursUsed, WORKED_EXAMPLE.outputs.solarHoursUsed);
}

console.log('solar-panel calculation.test.ts: ok');
