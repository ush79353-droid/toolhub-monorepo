import assert from 'node:assert/strict';
import { calculateNetDebt } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateNetDebt({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example.cashTotal, WORKED_EXAMPLE.outputs.cashTotal);
assert.equal(example.shortTermDebt, WORKED_EXAMPLE.outputs.shortTermDebt);
assert.equal(example.longTermDebt, WORKED_EXAMPLE.outputs.longTermDebt);
assert.equal(example.netDebt, WORKED_EXAMPLE.outputs.netDebt);

console.log('net-debt/calculation.test.ts: ok');
