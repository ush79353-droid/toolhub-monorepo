import assert from 'node:assert/strict';
import { calculateApy } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateApy(
  WORKED_EXAMPLE.inputs.initialDeposit,
  WORKED_EXAMPLE.inputs.aprPercent,
  WORKED_EXAMPLE.inputs.compoundFrequency,
  WORKED_EXAMPLE.inputs.term,
  WORKED_EXAMPLE.inputs.termUnit,
  WORKED_EXAMPLE.inputs.currency,
);
assert.ok(example);
assert.ok(
  Math.abs(example.apyPercent - WORKED_EXAMPLE.outputs.apyPercent) < 1e-6,
);
assert.ok(
  Math.abs(example.finalDeposit - WORKED_EXAMPLE.outputs.finalDeposit) < 1e-6,
);
assert.equal(
  example.formattedApyPercent,
  WORKED_EXAMPLE.outputs.formattedApyPercent,
);
assert.equal(
  example.formattedFinalDeposit,
  WORKED_EXAMPLE.outputs.formattedFinalDeposit,
);
assert.equal(example.compoundsPerYear, WORKED_EXAMPLE.outputs.compoundsPerYear);
assert.equal(example.termYears, WORKED_EXAMPLE.outputs.termYears);

console.log('apy/calculation.test.ts: ok');
