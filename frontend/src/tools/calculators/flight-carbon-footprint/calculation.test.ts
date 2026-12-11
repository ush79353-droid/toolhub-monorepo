import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFlightCarbonFootprint } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateFlightCarbonFootprint', () => {
  it('2 h one-way at 80% → 450 kg CO₂ and 18% of yearly allowance', () => {
    const r = calculateFlightCarbonFootprint(createDefaultInput());
    assert.equal(r.co2Kg, 450);
    assert.equal(r.yearlyAllowancePercent, 18);
  });

  it('return doubles emissions', () => {
    const r = calculateFlightCarbonFootprint({
      ...createDefaultInput(),
      trip: 'return',
    });
    assert.equal(r.co2Kg, 900);
    assert.equal(r.yearlyAllowancePercent, 36);
  });
});

const worked = calculateFlightCarbonFootprint({
  durationHours: WORKED_EXAMPLE.inputs.durationHours,
  trip: WORKED_EXAMPLE.inputs.trip,
  seatOccupancyPercent: WORKED_EXAMPLE.inputs.seatOccupancyPercent,
});
assert.equal(worked.co2Kg, WORKED_EXAMPLE.outputs.co2Kg);
assert.ok(
  Math.abs(worked.yearlyAllowanceFraction - WORKED_EXAMPLE.outputs.yearlyAllowanceFraction) < 1e-6
);
assert.equal(worked.yearlyAllowancePercent, WORKED_EXAMPLE.outputs.yearlyAllowancePercent);
