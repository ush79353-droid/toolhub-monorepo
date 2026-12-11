import assert from 'node:assert/strict';
import { calculateHsi, levelForScore } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculateHsi({ timeToFirst: '', cigarettesPerDay: '' }), null);

// ≤5 min + ≥31 → 6
{
  const r = calculateHsi({ timeToFirst: 'within5', cigarettesPerDay: 'ge31' });
  assert.ok(r);
  assert.equal(r.totalScore, 6);
  assert.equal(r.level, 'high');
}

// Band endpoints
assert.equal(levelForScore(0), 'low');
assert.equal(levelForScore(1), 'low');
assert.equal(levelForScore(2), 'moderate');
assert.equal(levelForScore(3), 'moderate');
assert.equal(levelForScore(4), 'high');
assert.equal(levelForScore(6), 'high');

// Time band endpoints
assert.equal(
  calculateHsi({ timeToFirst: 'within5', cigarettesPerDay: 'le10' })?.totalScore,
  3,
);
assert.equal(
  calculateHsi({ timeToFirst: '6to30', cigarettesPerDay: 'le10' })?.totalScore,
  2,
);
assert.equal(
  calculateHsi({ timeToFirst: '31to60', cigarettesPerDay: 'le10' })?.totalScore,
  1,
);
assert.equal(
  calculateHsi({ timeToFirst: 'after60', cigarettesPerDay: 'le10' })?.totalScore,
  0,
);

// CPD band endpoints
assert.equal(
  calculateHsi({ timeToFirst: 'after60', cigarettesPerDay: '11to20' })?.totalScore,
  1,
);
assert.equal(
  calculateHsi({ timeToFirst: 'after60', cigarettesPerDay: '21to30' })?.totalScore,
  2,
);
assert.equal(
  calculateHsi({ timeToFirst: 'after60', cigarettesPerDay: 'ge31' })?.totalScore,
  3,
);

{
  const r = calculateHsi(WORKED_EXAMPLE.inputs);
  assert.ok(r);
  assert.equal(r!.totalScore, WORKED_EXAMPLE.outputs.totalScore);
  assert.equal(r!.level, WORKED_EXAMPLE.outputs.level);
  assert.equal(r!.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('hsi calculation.test.ts: ok');
