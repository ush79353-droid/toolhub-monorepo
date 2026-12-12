import assert from 'node:assert/strict';
import { calculateRealRateOfReturn } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const actual = calculateRealRateOfReturn(WORKED_EXAMPLE.inputs);
  assert.ok(actual);
  assert.ok(
    Math.abs(actual.realRatePercent - WORKED_EXAMPLE.outputs.realRatePercent) <
      1e-6
  );
  assert.equal(
    actual.formattedRealRate,
    WORKED_EXAMPLE.outputs.formattedRealRate
  );
}
