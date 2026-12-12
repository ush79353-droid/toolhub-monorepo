import assert from 'node:assert/strict';
import { calculateRealtorCommissionVat } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const actual = calculateRealtorCommissionVat(WORKED_EXAMPLE.inputs);
  assert.ok(actual);
  assert.equal(actual.netCommission, WORKED_EXAMPLE.outputs.netCommission);
  assert.equal(actual.vatAmount, WORKED_EXAMPLE.outputs.vatAmount);
  assert.equal(actual.commissionGross, WORKED_EXAMPLE.outputs.commissionGross);
  assert.equal(actual.ownerReceives, WORKED_EXAMPLE.outputs.ownerReceives);
}
