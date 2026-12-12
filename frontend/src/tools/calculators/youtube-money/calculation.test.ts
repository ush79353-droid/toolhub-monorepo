import assert from 'node:assert/strict';
import { calculateYoutubeMoney } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateYoutubeMoney(
  WORKED_EXAMPLE.inputs.rpm,
  WORKED_EXAMPLE.inputs.views,
  WORKED_EXAMPLE.inputs.viewsPeriod,
  WORKED_EXAMPLE.inputs.grossPeriod,
  WORKED_EXAMPLE.inputs.netPeriod,
  WORKED_EXAMPLE.inputs.currency,
);
assert.ok(example);
assert.equal(example!.grossRevenue, WORKED_EXAMPLE.outputs.grossRevenue);
assert.ok(
  Math.abs(example!.netRevenue - WORKED_EXAMPLE.outputs.netRevenue) < 1e-6,
);
assert.equal(example!.formattedGrossRevenue, WORKED_EXAMPLE.outputs.formattedGrossRevenue);
assert.equal(example!.formattedNetRevenue, WORKED_EXAMPLE.outputs.formattedNetRevenue);

console.log('youtube-money calculation.test.ts: ok');