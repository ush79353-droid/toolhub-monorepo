import assert from 'node:assert/strict';
import { calculateFcffDcf } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const result = calculateFcffDcf(WORKED_EXAMPLE.inputs);
  assert.ok(result);
  assert.equal(result.method, WORKED_EXAMPLE.outputs.method);
  assert.equal(result.currency, WORKED_EXAMPLE.outputs.currency);
  assert.ok(Math.abs(result.enterpriseValue! - WORKED_EXAMPLE.outputs.enterpriseValue) < 1e-6);
  assert.ok(Math.abs(result.equityValue - WORKED_EXAMPLE.outputs.equityValue) < 1e-6);
  assert.ok(
    Math.abs(result.estimatedShareValue - WORKED_EXAMPLE.outputs.estimatedShareValue) < 1e-6
  );
  assert.equal(result.outstandingShares, WORKED_EXAMPLE.outputs.outstandingShares);
  assert.equal(result.formattedEnterpriseValue, WORKED_EXAMPLE.outputs.formattedEnterpriseValue);
  assert.equal(result.formattedEquityValue, WORKED_EXAMPLE.outputs.formattedEquityValue);
  assert.equal(result.formattedShareValue, WORKED_EXAMPLE.outputs.formattedShareValue);
}

console.log('discounted-cash-flow calculation.test.ts: ok');
