import assert from 'node:assert/strict';
import { calculateLiquidNetWorth } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateLiquidNetWorth({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example!.liquidNetWorth, WORKED_EXAMPLE.outputs.liquidNetWorth);
assert.equal(example!.currency, WORKED_EXAMPLE.outputs.currency);
assert.equal(example!.totalLiquidAssets, WORKED_EXAMPLE.inputs.totalLiquidAssets);
assert.equal(example!.totalLiabilities, WORKED_EXAMPLE.inputs.totalLiabilities);

console.log('liquid-net-worth calculation.test.ts: ok');
