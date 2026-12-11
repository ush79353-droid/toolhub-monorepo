import assert from 'node:assert/strict';
import { calculateFagerstrom, levelForScore } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Screenshot defaults → 0, very low
{
  const r = calculateFagerstrom(createDefaultInput());
  assert.equal(r.totalScore, 0);
  assert.equal(r.level, 'very_low');
  assert.match(r.interpretation, /very low/i);
}

// Max 10
{
  const r = calculateFagerstrom({
    smoker: 'yes',
    timeToFirst: 'within5',
    difficultForbidden: 'yes',
    hateMost: 'firstMorning',
    cigarettesPerDay: 'ge31',
    moreInMorning: 'yes',
    smokeWhenIll: 'yes',
  });
  assert.equal(r.totalScore, 10);
  assert.equal(r.level, 'very_high');
}

// Smoker No → N/A
{
  const r = calculateFagerstrom({ ...createDefaultInput(), smoker: 'no' });
  assert.equal(r.totalScore, null);
  assert.equal(r.level, 'not_applicable');
}

// Category boundaries
assert.equal(levelForScore(2), 'very_low');
assert.equal(levelForScore(3), 'low');
assert.equal(levelForScore(4), 'low');
assert.equal(levelForScore(5), 'medium');
assert.equal(levelForScore(6), 'high');
assert.equal(levelForScore(7), 'high');
assert.equal(levelForScore(8), 'very_high');

// Time cut points: ≤5 / 6–30 / 31–60 / >60
{
  const base = createDefaultInput();
  assert.equal(
    calculateFagerstrom({ ...base, timeToFirst: 'within5' }).totalScore,
    3,
  );
  assert.equal(
    calculateFagerstrom({ ...base, timeToFirst: '6to30' }).totalScore,
    2,
  );
  assert.equal(
    calculateFagerstrom({ ...base, timeToFirst: '31to60' }).totalScore,
    1,
  );
  assert.equal(
    calculateFagerstrom({ ...base, timeToFirst: 'after60' }).totalScore,
    0,
  );
}

// CPD cut points
{
  const base = createDefaultInput();
  assert.equal(
    calculateFagerstrom({ ...base, cigarettesPerDay: 'le10' }).totalScore,
    0,
  );
  assert.equal(
    calculateFagerstrom({ ...base, cigarettesPerDay: '11to20' }).totalScore,
    1,
  );
  assert.equal(
    calculateFagerstrom({ ...base, cigarettesPerDay: '21to30' }).totalScore,
    2,
  );
  assert.equal(
    calculateFagerstrom({ ...base, cigarettesPerDay: 'ge31' }).totalScore,
    3,
  );
}

{
  const r = calculateFagerstrom({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.totalScore, WORKED_EXAMPLE.outputs.totalScore);
  assert.equal(r.level, WORKED_EXAMPLE.outputs.level);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('fagerstrom calculation.test.ts: ok');
