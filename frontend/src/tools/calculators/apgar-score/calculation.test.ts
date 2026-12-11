import assert from 'node:assert/strict';
import { calculateApgarScore } from './calculation';
import { createDefaultInput } from './types';
import { validateApgarScoreInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// All lowest → 0
{
  const r = calculateApgarScore({
    appearance: 0,
    pulse: 0,
    grimace: 0,
    activity: 0,
    respiration: 0,
  });
  assert.equal(r.total, 0);
  assert.match(r.interpretation, /low/i);
}

// All middle → 5
{
  const r = calculateApgarScore({
    appearance: 1,
    pulse: 1,
    grimace: 1,
    activity: 1,
    respiration: 1,
  });
  assert.equal(r.total, 5);
  assert.match(r.interpretation, /moderately abnormal/i);
}

// All highest → 10
{
  const r = calculateApgarScore({
    appearance: 2,
    pulse: 2,
    grimace: 2,
    activity: 2,
    respiration: 2,
  });
  assert.equal(r.total, 10);
  assert.match(r.interpretation, /reassuring/i);
}

// Unanswered ≠ zero
{
  const v = validateApgarScoreInput(createDefaultInput());
  assert.equal(v.result, null);
  assert.ok(v.errors.appearance);
  assert.ok(v.errors.pulse);
}

// Partial answers → still no result
{
  const v = validateApgarScoreInput({
    appearance: 2,
    pulse: 2,
    grimace: 2,
    activity: 2,
    respiration: null,
  });
  assert.equal(v.result, null);
  assert.ok(v.errors.respiration);
}

// Interpretation cut points 3|4 and 6|7
{
  const base = {
    appearance: 0 as const,
    pulse: 0 as const,
    grimace: 0 as const,
    activity: 0 as const,
    respiration: 0 as const,
  };
  assert.match(calculateApgarScore({ ...base, appearance: 2, pulse: 1 }).interpretation, /low/i);
  assert.match(
    calculateApgarScore({ ...base, appearance: 2, pulse: 2 }).interpretation,
    /moderately abnormal/i,
  );
  assert.match(
    calculateApgarScore({
      appearance: 2,
      pulse: 2,
      grimace: 2,
      activity: 0,
      respiration: 0,
    }).interpretation,
    /moderately abnormal/i,
  );
  assert.match(
    calculateApgarScore({
      appearance: 2,
      pulse: 2,
      grimace: 2,
      activity: 1,
      respiration: 0,
    }).interpretation,
    /reassuring/i,
  );
}

{
  const example = calculateApgarScore(WORKED_EXAMPLE.inputs);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('apgar-score calculation.test.ts: ok');
