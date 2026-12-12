import assert from 'node:assert/strict';
import { calculatePriceQuantity } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const result = calculatePriceQuantity(WORKED_EXAMPLE.inputs);
  assert.ok(result);
  assert.equal(
    result!.smallerPricePerUnit,
    WORKED_EXAMPLE.outputs.smallerPricePerUnit,
  );
  assert.equal(
    result!.largerPricePerUnit,
    WORKED_EXAMPLE.outputs.largerPricePerUnit,
  );
  assert.equal(result!.wouldHaveCost, WORKED_EXAMPLE.outputs.wouldHaveCost);
  assert.equal(result!.youSave, WORKED_EXAMPLE.outputs.youSave);
}

console.log('price-quantity/calculation.test.ts: all assertions passed');
