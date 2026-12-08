import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMutationFrequency } from './calculation';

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
