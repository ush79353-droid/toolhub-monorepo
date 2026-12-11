import assert from 'node:assert/strict';
import { calculatePackYears } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculatePackYears(10, 20, 20).packYears, 10);
assert.equal(calculatePackYears(0, 20, 20).packYears, 0);
assert.equal(calculatePackYears(10, 0.5, 20).packYears, 0.25);

{
  const example = calculatePackYears(
    WORKED_EXAMPLE.inputs.cigarettesPerDay,
    WORKED_EXAMPLE.inputs.years,
    WORKED_EXAMPLE.inputs.cigarettesPerPack,
  );
  assert.equal(example.packYears, WORKED_EXAMPLE.outputs.packYears);
}

console.log('pack-year calculation.test.ts: ok');
