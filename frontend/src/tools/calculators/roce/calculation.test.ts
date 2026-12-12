import assert from 'node:assert/strict';
import { calculateRoce } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateRoce({ ...WORKED_EXAMPLE.inputs });
  assert.ok(r);
  assert.equal(r.capitalEmployed, WORKED_EXAMPLE.outputs.capitalEmployed);
  assert.ok(Math.abs(r.rocePercent - WORKED_EXAMPLE.outputs.rocePercent) < 1e-6);
  assert.equal(r.formattedCapitalEmployed, WORKED_EXAMPLE.outputs.formattedCapitalEmployed);
  assert.equal(r.formattedRoce, WORKED_EXAMPLE.outputs.formattedRoce);
}

console.log('roce calculation.test.ts: ok');
