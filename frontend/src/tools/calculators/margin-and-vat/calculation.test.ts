import assert from 'node:assert/strict';
import { calculateMarginVatCanonical } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMarginVatCanonical({ ...WORKED_EXAMPLE.inputs });
assert.ok(example.ok);
assert.equal(example.value.vatPercent, WORKED_EXAMPLE.outputs.vatPercent);
assert.equal(example.value.netCost, WORKED_EXAMPLE.outputs.netCost);
assert.equal(example.value.grossCost, WORKED_EXAMPLE.outputs.grossCost);
assert.ok(
  Math.abs((example.value.marginPercent ?? NaN) - WORKED_EXAMPLE.outputs.marginPercent) < 1e-6,
);
assert.ok(
  Math.abs((example.value.markupPercent ?? NaN) - WORKED_EXAMPLE.outputs.markupPercent) < 1e-6,
);
assert.ok(
  Math.abs((example.value.netPrice ?? NaN) - WORKED_EXAMPLE.outputs.netPrice) < 1e-6,
);
assert.equal(example.value.grossPrice, WORKED_EXAMPLE.outputs.grossPrice);
assert.ok(
  Math.abs((example.value.profit ?? NaN) - WORKED_EXAMPLE.outputs.profit) < 1e-6,
);

console.log('margin-and-vat/calculation.test.ts: ok');
