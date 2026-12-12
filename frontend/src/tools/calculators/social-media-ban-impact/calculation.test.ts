/**
 * Self-check for social media ban impact.
 * Run: npx tsx --test src/tools/calculators/social-media-ban-impact/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  annualHoursFromWeeklyPattern,
  computeImpact,
  equivalentDays,
  equivalentWorkdays,
  hypotheticalTimeValue,
  recoverableHours,
  round2,
  valuedHours,
  weeklyHours,
} from './calculation';
import { createEmptyInput } from './types';
import {
  evaluateSocialMediaBanImpact,
  validateSocialMediaBanImpactInputs,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(weeklyHours(3, 7), 21);
assert.equal(annualHoursFromWeeklyPattern(2, 7), 730);
assert.equal(recoverableHours(730, 100), 730);
assert.equal(recoverableHours(1460, 50), 730);
assert.equal(recoverableHours(1095, 60), 657);
assert.equal(recoverableHours(1095, 0), 0);
assert.equal(recoverableHours(0, 100), 0);

assert.equal(round2(annualHoursFromWeeklyPattern(2, 5)), 521.43);
assert.equal(round2(recoverableHours(annualHoursFromWeeklyPattern(2, 5), 50)), 260.71);

assert.equal(round2(equivalentDays(657)), 27.38);
assert.equal(round2(equivalentWorkdays(657, 8)), 82.13);

assert.equal(valuedHours(657, 50), 328.5);
assert.equal(hypotheticalTimeValue(328.5, 15), 4927.5);

{
  const r = computeImpact({
    mode: 'personal',
    dailyHours: 3,
    daysPerWeek: 7,
    reductionPercent: 60,
    periodKind: 'year',
    customDays: 365,
    workingHoursPerDay: 8,
    platforms: [
      { name: 'TikTok', dailyHours: 1.5 },
      { name: 'Instagram', dailyHours: 1 },
      { name: 'YouTube', dailyHours: 0.5 },
    ],
    showValuation: true,
    hourlyValue: 15,
    reallocationPercent: 50,
    currency: 'USD',
    groupSize: 1,
  });
  assert.equal(r.annualHours, 1095);
  assert.equal(r.recoverableAnnualHours, 657);
  assert.equal(r.platforms.length, 3);
  assert.equal(r.platforms.reduce((s, p) => s + p.percent, 0), 100);
  assert.equal(r.hypotheticalTimeValue, 4927.5);
}

{
  const r = computeImpact({
    mode: 'group',
    dailyHours: 2,
    daysPerWeek: 7,
    reductionPercent: 50,
    periodKind: 'year',
    customDays: 365,
    workingHoursPerDay: 8,
    platforms: [],
    showValuation: false,
    hourlyValue: null,
    reallocationPercent: 0,
    currency: 'USD',
    groupSize: 100,
  });
  assert.equal(r.recoverableAnnualHours, 365);
  assert.equal(r.groupRecoverableAnnualHours, 36500);
  assert.equal(r.hypotheticalTimeValue, null);
}

{
  const bad = {
    ...createEmptyInput(),
    dailyUsage: '-1',
  };
  assert.equal(validateSocialMediaBanImpactInputs(bad).ok, false);
}

{
  const bad = {
    ...createEmptyInput(),
    dailyUsage: '25',
  };
  assert.equal(validateSocialMediaBanImpactInputs(bad).ok, false);
}

{
  const bad = {
    ...createEmptyInput(),
    reductionPercent: '150',
  };
  assert.equal(validateSocialMediaBanImpactInputs(bad).ok, false);
}

{
  const { result } = evaluateSocialMediaBanImpact({
    ...createEmptyInput(),
    dailyUsage: '3',
    daysUsedPerWeek: '7',
    reductionPercent: '60',
  });
  assert.ok(result);
  assert.equal(result!.recoverableAnnualHours, 657);
}

{
  const r = computeImpact({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.annualHours, WORKED_EXAMPLE.outputs.annualHours);
  assert.equal(
    r.recoverableAnnualHours,
    WORKED_EXAMPLE.outputs.recoverableAnnualHours,
  );
  assert.ok(
    Math.abs(r.equivalentDays - WORKED_EXAMPLE.outputs.equivalentDays) < 1e-6,
  );
  assert.ok(
    Math.abs(r.equivalentWorkdays - WORKED_EXAMPLE.outputs.equivalentWorkdays) <
      1e-6,
  );
  assert.equal(r.valuedHours, WORKED_EXAMPLE.outputs.valuedHours);
  assert.equal(
    r.hypotheticalTimeValue,
    WORKED_EXAMPLE.outputs.hypotheticalTimeValue,
  );
}

console.log('social-media-ban-impact calculation.test.ts: ok');
