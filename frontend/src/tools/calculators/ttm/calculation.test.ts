import assert from 'node:assert/strict';
import { calculateTtm } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateTtm(120_000, 110_000, 100_000, 90_000, 'PKR');
  assert.ok(r);
  assert.equal(r!.trailingTwelveMonthValue, 420_000);
}

{
  const r = calculateTtm(100, -20, 0, 50, 'USD');
  assert.ok(r);
  assert.equal(r!.trailingTwelveMonthValue, 130);
}

{
  assert.equal(calculateTtm(Number.NaN, 1, 1, 1, 'USD'), null);
}

{
  const w = calculateTtm(
    WORKED_EXAMPLE.inputs.quarter0,
    WORKED_EXAMPLE.inputs.quarter1,
    WORKED_EXAMPLE.inputs.quarter2,
    WORKED_EXAMPLE.inputs.quarter3,
    WORKED_EXAMPLE.inputs.currency,
  );
  assert.ok(w);
  assert.equal(w!.trailingTwelveMonthValue, WORKED_EXAMPLE.outputs.trailingTwelveMonthValue);
  assert.equal(w!.formattedTtm, WORKED_EXAMPLE.outputs.formattedTtm);
}

console.log('ttm calculation.test.ts: ok');
