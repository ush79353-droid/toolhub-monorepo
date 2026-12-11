import assert from 'node:assert/strict';
import { calculateNetEffectiveRent } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateNetEffectiveRent({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.grossLeaseValue, WORKED_EXAMPLE.outputs.grossLeaseValue);
assert.equal(example.rentFreeValue, WORKED_EXAMPLE.outputs.rentFreeValue);
assert.equal(
  example.totalMonthlyOperatingCost,
  WORKED_EXAMPLE.outputs.totalMonthlyOperatingCost,
);
assert.equal(
  example.totalOperatingCostLease,
  WORKED_EXAMPLE.outputs.totalOperatingCostLease,
);
assert.equal(example.netLeaseValue, WORKED_EXAMPLE.outputs.netLeaseValue);
assert.ok(
  Math.abs(
    example.netEffectiveRentMonthly -
      WORKED_EXAMPLE.outputs.netEffectiveRentMonthly,
  ) < 1e-6,
);
assert.ok(
  Math.abs(
    example.netEffectiveRentAnnual -
      WORKED_EXAMPLE.outputs.netEffectiveRentAnnual,
  ) < 1e-6,
);

console.log('net-effective-rent/calculation.test.ts: ok');
