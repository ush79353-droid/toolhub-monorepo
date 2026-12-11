import assert from 'node:assert/strict';
import { calculateCapitalGainsYield } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateCapitalGainsYield(
  WORKED_EXAMPLE.inputs.boughtPrice,
  WORKED_EXAMPLE.inputs.currentPrice,
  WORKED_EXAMPLE.inputs.currency,
);
assert.ok(example);
assert.ok(
  Math.abs(example.capitalGains - WORKED_EXAMPLE.outputs.capitalGains) < 1e-6,
);
assert.ok(
  Math.abs(
    example.capitalGainsYieldPercent -
      WORKED_EXAMPLE.outputs.capitalGainsYieldPercent,
  ) < 1e-6,
);
assert.equal(
  example.formattedCapitalGains,
  WORKED_EXAMPLE.outputs.formattedCapitalGains,
);
assert.equal(
  example.formattedYieldPercent,
  WORKED_EXAMPLE.outputs.formattedYieldPercent,
);

console.log('capital-gains-yield/calculation.test.ts: ok');
