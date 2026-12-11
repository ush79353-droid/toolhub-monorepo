import assertStrict from 'node:assert/strict';
import { calculateLernerIndex } from './calculation';
import { createDefaultInput } from './types';
import { validateLernerIndexInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

assert(Math.abs((calculateLernerIndex(100, 60, 'PKR')?.lernerIndex ?? NaN) - 0.4) < 1e-12, 'example');
assert(calculateLernerIndex(100, 0, 'PKR')?.lernerIndex === 1, 'zero MC');
assert((calculateLernerIndex(100, 150, 'PKR')?.lernerIndex ?? 0) < 0, 'negative index kept');
assert(calculateLernerIndex(0, 10, 'PKR') === null, 'reject zero price');
assert(calculateLernerIndex(100, -1, 'PKR') === null, 'reject negative MC');

const blank = validateLernerIndexInput(createDefaultInput());
assert(!blank.isValid && blank.incomplete, 'blank incomplete');

const ok = validateLernerIndexInput({ price: '100', marginalCost: '60', currency: 'PKR' });
assert(ok.isValid && ok.result && Math.abs(ok.result.lernerIndex - 0.4) < 1e-12, 'valid example');

{
  const worked = calculateLernerIndex(
    WORKED_EXAMPLE.inputs.price,
    WORKED_EXAMPLE.inputs.marginalCost,
    WORKED_EXAMPLE.inputs.currency,
  );
  assertStrict.ok(worked);
  assertStrict.equal(worked.price, WORKED_EXAMPLE.outputs.price);
  assertStrict.equal(worked.marginalCost, WORKED_EXAMPLE.outputs.marginalCost);
  assertStrict.ok(
    Math.abs(worked.lernerIndex - WORKED_EXAMPLE.outputs.lernerIndex) < 1e-6,
  );
  assertStrict.equal(worked.currency, WORKED_EXAMPLE.outputs.currency);
  assertStrict.equal(worked.formattedIndex, WORKED_EXAMPLE.outputs.formattedIndex);
}

console.log('lerner-index calculation.test.ts: ok');
