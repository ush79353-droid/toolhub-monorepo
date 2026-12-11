import assert from 'node:assert/strict';
import {
  AVG_DAYS_PER_MONTH,
  calculateDailyTarget,
  calculateGoalDifference,
  calculateGoalProgress,
  calculateMonthlyTarget,
  calculateRemainingDays,
  calculateWeeklyTarget,
  generateGoalSchedule,
  generateResolutionsResult,
  roundTarget,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateResolutions } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  assert.equal(calculateGoalDifference(0, 3600, 'increase'), 3600);
  assert.equal(calculateGoalDifference(80, 70, 'decrease'), 10);
}

{
  // $3600 over 365 days (2025 is not leap; use fixed span)
  const days = calculateRemainingDays('2025-01-01', '2026-01-01');
  assert.equal(days, 365);
  const daily = calculateDailyTarget(3600, days)!;
  assert.ok(Math.abs(daily - 3600 / 365) < 1e-9);
  const weekly = calculateWeeklyTarget(3600, days)!;
  assert.ok(Math.abs(weekly - 3600 / (365 / 7)) < 1e-9);
  const monthly = calculateMonthlyTarget(3600, days)!;
  assert.ok(Math.abs(monthly - 3600 / (365 / AVG_DAYS_PER_MONTH)) < 1e-9);
  // Brief approx: daily ~9.86
  assert.ok(Math.abs(roundTarget(daily) - 9.863014) < 0.01);
}

{
  // Leap year span
  assert.equal(calculateRemainingDays('2024-01-01', '2025-01-01'), 366);
}

{
  const p = calculateGoalProgress(0, 100, 25, 'increase');
  assert.equal(p.progressCompleted, 25);
  assert.equal(p.remainingAmount, 75);
  assert.equal(p.progressPercent, 25);

  const w = calculateGoalProgress(90, 80, 85, 'decrease');
  assert.equal(w.progressCompleted, 5);
  assert.equal(w.remainingAmount, 5);
  assert.equal(w.progressPercent, 50);

  const clamp = calculateGoalProgress(0, 10, 50, 'increase');
  assert.equal(clamp.progressPercent, 100);
  assert.equal(clamp.remainingAmount, 0);
}

{
  const rows = generateGoalSchedule(2400, 365, 'monthly', 'USD');
  assert.ok(rows.length >= 12 && rows.length <= 24);
  assert.equal(rows[rows.length - 1]!.cumulative, 2400);
  const weekRows = generateGoalSchedule(156, 364, 'weekly', 'sessions');
  assert.equal(weekRows.length, 52);
}

{
  const r = generateResolutionsResult({
    categoryId: 'finance',
    name: 'Save $3,600',
    description: '',
    startValue: 0,
    targetValue: 3600,
    currentValue: 0,
    unit: 'USD',
    startDateIso: '2025-01-01',
    endDateIso: '2026-01-01',
    planningMode: 'monthly',
  });
  assert.equal(r.goalDifference, 3600);
  assert.equal(r.remainingDays, 365);
  assert.ok(r.dailyTarget > 9.8 && r.dailyTarget < 9.9);
  assert.ok(r.schedule.length > 0);
}

{
  const books = generateResolutionsResult({
    categoryId: 'education',
    name: 'Read 24 books',
    description: '',
    startValue: 0,
    targetValue: 24,
    currentValue: 0,
    unit: 'books',
    startDateIso: '2025-01-01',
    endDateIso: '2026-01-01',
    planningMode: 'monthly',
  });
  // ~2 books/month over ~12 avg months
  assert.ok(books.monthlyTarget > 1.9 && books.monthlyTarget < 2.1);
}

{
  const exercise = generateResolutionsResult({
    categoryId: 'exercise',
    name: 'Exercise 3×/week',
    description: '',
    startValue: 0,
    targetValue: 156,
    currentValue: 0,
    unit: 'sessions',
    startDateIso: '2025-01-01',
    endDateIso: '2025-12-31',
    planningMode: 'weekly',
  });
  assert.equal(exercise.goalDifference, 156);
  assert.ok(exercise.weeklyTarget > 2.9 && exercise.weeklyTarget < 3.1);
}

{
  const ok = evaluateResolutions(createEmptyInput('2025-01-01'));
  assert.equal(Object.keys(ok.errors).length, 0);
  assert.ok(ok.result);

  const bad = evaluateResolutions({
    ...createEmptyInput('2025-01-01'),
    endDate: '2024-12-01',
  });
  assert.ok(bad.errors.endDate || bad.errors.form);
  assert.equal(bad.result, null);

  const weightBad = evaluateResolutions({
    ...createEmptyInput(),
    categoryId: 'weight-loss',
    startValue: '70',
    targetValue: '80',
    currentValue: '70',
    unit: 'kg',
  });
  assert.ok(weightBad.errors.targetValue);
}

{
  const example = generateResolutionsResult(WORKED_EXAMPLE.inputs);
  assert.equal(example.goalDifference, WORKED_EXAMPLE.outputs.goalDifference);
  assert.equal(example.remainingAmount, WORKED_EXAMPLE.outputs.remainingAmount);
  assert.equal(example.remainingDays, WORKED_EXAMPLE.outputs.remainingDays);
  assert.ok(
    Math.abs(example.remainingWeeks - WORKED_EXAMPLE.outputs.remainingWeeks) < 1e-6,
  );
  assert.ok(
    Math.abs(example.remainingMonths - WORKED_EXAMPLE.outputs.remainingMonths) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.dailyTarget - WORKED_EXAMPLE.outputs.dailyTarget) < 1e-6,
  );
  assert.ok(
    Math.abs(example.weeklyTarget - WORKED_EXAMPLE.outputs.weeklyTarget) < 1e-6,
  );
  assert.ok(
    Math.abs(example.monthlyTarget - WORKED_EXAMPLE.outputs.monthlyTarget) < 1e-6,
  );
  assert.equal(example.progressPercent, WORKED_EXAMPLE.outputs.progressPercent);
}

console.log('new-years-resolutions calculation.test.ts: ok');

