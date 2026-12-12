import assert from 'node:assert/strict';
import { mifflinStJeorBmrKcal } from '../calorie/calculation';
import { calculateTdee } from './calculation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const sex = 'male' as const;
const age = 30;
const heightCm = 175;
const weightKg = 70;
const bmr = mifflinStJeorBmrKcal(weightKg, heightCm, age, sex);
assert.ok(bmr != null);

{
  const input = createEmptyInput();
  input.sex = sex;
  input.ageYearsText = String(age);
  input.heightText = String(heightCm);
  input.weightText = String(weightKg);
  input.activityId = 'light';
  const r = calculateTdee(input);
  assert.ok(r.bmrKcal != null);
  assert.ok(Math.abs(r.bmrKcal - bmr!) < 1e-6);
  assert.ok(r.tdeeKcal != null);
  assert.ok(Math.abs(r.tdeeKcal - bmr! * 1.4) < 1e-6);

  input.activityId = 'hard';
  const r2 = calculateTdee(input);
  assert.ok(r2.bmrKcal != null);
  assert.ok(Math.abs(r2.bmrKcal - bmr!) < 1e-6);
  assert.ok(r2.tdeeKcal != null && r2.tdeeKcal > r.tdeeKcal!);
}

{
  const input = createEmptyInput();
  input.ageYearsText = '85';
  input.heightText = '170';
  input.weightText = '65';
  const r = calculateTdee(input);
  assert.equal(r.ageExtrapolated, true);
}

{
  const input = createEmptyInput();
  input.ageYearsText = '17';
  input.heightText = '170';
  input.weightText = '65';
  const r = calculateTdee(input);
  assert.equal(r.tdeeKcal, null);
}

{
  const worked = calculateTdee({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked.bmrKcal != null);
  assert.ok(Math.abs(worked.bmrKcal - WORKED_EXAMPLE.outputs.bmrKcal) < 1e-6);
  assert.ok(worked.tdeeKcal != null);
  assert.ok(Math.abs(worked.tdeeKcal - WORKED_EXAMPLE.outputs.tdeeKcal) < 1e-6);
  assert.equal(worked.bmrDisplay, WORKED_EXAMPLE.outputs.bmrDisplay);
  assert.equal(worked.tdeeDisplay, WORKED_EXAMPLE.outputs.tdeeDisplay);
  assert.equal(worked.pal, WORKED_EXAMPLE.outputs.pal);
  assert.equal(worked.statusHeadline, WORKED_EXAMPLE.outputs.statusHeadline);
}

console.log('tdee calculation.test.ts: ok');
