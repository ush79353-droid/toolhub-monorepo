import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMutationFrequency } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('mutation frequency', () => {
  it('10 / 1e6 = 1e-5', () => {
    const r = calculateMutationFrequency({ mutants: 10, cellCulture: 1e6 });
    assert.equal(r.mutationFrequency, 1e-5);
  });

  it('rejects m > N', () => {
    assert.throws(() =>
      calculateMutationFrequency({ mutants: 5, cellCulture: 4 }),
    );
  });
});

{
  const example = calculateMutationFrequency(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(example.mutationFrequency - WORKED_EXAMPLE.outputs.mutationFrequency) < 1e-6,
  );
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('mutation-frequency calculation.test.ts: ok');
