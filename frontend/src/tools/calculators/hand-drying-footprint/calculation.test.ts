import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHandDryingFootprint } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateHandDryingFootprint', () => {
  it('default office virgin paper: 110 towels/day, 27500/year', () => {
    const r = calculateHandDryingFootprint(createDefaultInput());
    // staff 20×3 + customers 50×1 = 110 dries; ×2 towels = 220/day
    assert.equal(r.towelsPerDay, 220);
    assert.equal(r.towelsPerYear, 55000);
    assert.equal(r.carbonKgPerYear, 401.5); // 7.3*55000/1000
    assert.equal(r.treesCutPerYear, 2.2);
  });

  it('pants system → 0 carbon', () => {
    const r = calculateHandDryingFootprint({
      ...createDefaultInput(),
      systemId: 'pants',
    });
    assert.equal(r.carbonKgPerYear, 0);
    assert.equal(r.towelsPerYear, null);
  });
});

const worked = calculateHandDryingFootprint({
  ...createDefaultInput(),
  needMode: WORKED_EXAMPLE.inputs.needMode,
  systemId: WORKED_EXAMPLE.inputs.systemId,
  officeStaff: WORKED_EXAMPLE.inputs.officeStaff,
  staffTimes: WORKED_EXAMPLE.inputs.staffTimes,
  customers: WORKED_EXAMPLE.inputs.customers,
  customerTimes: WORKED_EXAMPLE.inputs.customerTimes,
  workdays: WORKED_EXAMPLE.inputs.workdays,
  towelsPerDry: WORKED_EXAMPLE.inputs.towelsPerDry,
});
assert.equal(worked.systemName, WORKED_EXAMPLE.outputs.systemName);
assert.equal(worked.towelsPerDay, WORKED_EXAMPLE.outputs.towelsPerDay);
assert.equal(worked.towelsPerYear, WORKED_EXAMPLE.outputs.towelsPerYear);
assert.ok(Math.abs(worked.carbonKgPerYear - WORKED_EXAMPLE.outputs.carbonKgPerYear) < 1e-6);
assert.ok(Math.abs(worked.treesToAbsorb - WORKED_EXAMPLE.outputs.treesToAbsorb) < 1e-6);
assert.ok(Math.abs((worked.treesCutPerYear ?? 0) - WORKED_EXAMPLE.outputs.treesCutPerYear) < 1e-6);
