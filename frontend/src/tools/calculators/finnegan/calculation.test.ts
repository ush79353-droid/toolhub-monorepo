import assert from 'node:assert/strict';
import { calculateFinnegan } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Defaults → 0
{
  const r = calculateFinnegan(createDefaultInput());
  assert.equal(r.totalScore, 0);
}

// Single weighted finding: continuous cry = 3
{
  const r = calculateFinnegan({ ...createDefaultInput(), cry: 'continuous' });
  assert.equal(r.totalScore, 3);
}

// Independent findings sum
{
  const r = calculateFinnegan({
    ...createDefaultInput(),
    sweating: true,
    excessiveSucking: true,
    increasedTone: true,
  });
  assert.equal(r.totalScore, 1 + 1 + 2);
}

// Mutually exclusive tremors: undisturbed vs disturbed distinct
{
  const d = calculateFinnegan({
    ...createDefaultInput(),
    tremors: 'mildDisturbed',
  });
  const u = calculateFinnegan({
    ...createDefaultInput(),
    tremors: 'mildUndisturbed',
  });
  assert.equal(d.totalScore, 1);
  assert.equal(u.totalScore, 3);
}

// Switching sleep severity
{
  assert.equal(
    calculateFinnegan({ ...createDefaultInput(), sleep: 'lt3h' }).totalScore,
    1,
  );
  assert.equal(
    calculateFinnegan({ ...createDefaultInput(), sleep: 'lt2h' }).totalScore,
    2,
  );
  assert.equal(
    calculateFinnegan({ ...createDefaultInput(), sleep: 'lt1h' }).totalScore,
    3,
  );
}

// Watery stools = 3
assert.equal(
  calculateFinnegan({ ...createDefaultInput(), stools: 'watery' }).totalScore,
  3,
);

{
  const example = calculateFinnegan(WORKED_EXAMPLE.inputs);
  assert.equal(example.totalScore, WORKED_EXAMPLE.outputs.totalScore);
}

console.log('finnegan calculation.test.ts: ok');
