import assert from 'node:assert/strict';
import {
  activityScore,
  calculateVision2020,
  dietScore,
  outsideWorkScore,
  packYears,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Healthy Omni defaults → SCORE 0
{
  const r = calculateVision2020(createDefaultInput());
  assert.equal(r.score, 0);
  assert.ok(r.dietScore >= 31.5, `diet ${r.dietScore}`);
  assert.ok(r.activityScore >= 3, `activity ${r.activityScore}`);
  assert.equal(r.packYears, 0);
  assert.match(r.interpretation, /not increased/i);
}

// Produce Never drops diet below cut → +1
{
  const input = { ...createDefaultInput(), produce: 'never' as const };
  assert.ok(dietScore(input) < 31.5);
  assert.equal(calculateVision2020(input).score, 1);
}

// Fully sedentary activity → +1
{
  const input = {
    ...createDefaultInput(),
    workActivity: 'sedentary' as const,
    household: 'none' as const,
    cycling: 'none' as const,
    gym: 'none' as const,
  };
  assert.equal(activityScore(input), 2);
  assert.equal(calculateVision2020(input).score, 1);
}

// Heavy smoking 20 pack-years
{
  const input = {
    ...createDefaultInput(),
    smoking: 'former' as const,
    cigarettesPerDay: 20,
    smokingYears: 20,
  };
  assert.equal(packYears(input.smoking, 20, 20), 20);
  assert.equal(calculateVision2020(input).score, 1);
  assert.match(calculateVision2020(input).scoreLabel, /unhealthy behaviours/i);
}

// Male heavy alcohol 14–21 adds a point
{
  const input = {
    ...createDefaultInput(),
    sex: 'male' as const,
    alcohol: '14-21' as const,
  };
  assert.equal(calculateVision2020(input).score, 1);
  assert.equal(calculateVision2020(input).heavyAlcohol, true);
}

// Female 14–21 is not heavy; >21 is
{
  const mid = {
    ...createDefaultInput(),
    sex: 'female' as const,
    alcohol: '14-21' as const,
  };
  assert.equal(calculateVision2020(mid).score, 0);
  const heavy = { ...mid, alcohol: 'gt21' as const };
  assert.equal(calculateVision2020(heavy).score, 1);
}

// get_sport boundaries
assert.equal(outsideWorkScore('none', 'none', 'none'), 1);
assert.equal(outsideWorkScore('under2h', 'none', 'none'), 1);
assert.equal(outsideWorkScore('under2h', 'under2h', 'none'), 2);
assert.equal(outsideWorkScore('under2h', 'under2h', 'under2h'), 2);
assert.equal(outsideWorkScore('over2h', 'over2h', 'none'), 3);

{
  const r = calculateVision2020(WORKED_EXAMPLE.inputs);
  assert.equal(r.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(r.dietScore, WORKED_EXAMPLE.outputs.dietScore);
  assert.equal(r.activityScore, WORKED_EXAMPLE.outputs.activityScore);
  assert.equal(r.packYears, WORKED_EXAMPLE.outputs.packYears);
  assert.equal(r.lowDiet, WORKED_EXAMPLE.outputs.lowDiet);
  assert.equal(r.sedentary, WORKED_EXAMPLE.outputs.sedentary);
  assert.equal(r.heavySmoker, WORKED_EXAMPLE.outputs.heavySmoker);
  assert.equal(r.heavyAlcohol, WORKED_EXAMPLE.outputs.heavyAlcohol);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  assert.equal(r.scoreLabel, WORKED_EXAMPLE.outputs.scoreLabel);
}

console.log('vision-2020 calculation.test.ts: ok');
