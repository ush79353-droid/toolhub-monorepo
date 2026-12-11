import assert from 'node:assert/strict';
import {
  calculateAudiobookEquivalents,
  calculateAudiobooksDeadTime,
  calculateDailyDeadTime,
  calculateEffectiveListeningHours,
  calculateMonthlyDeadTimeHours,
  calculatePlaybackDurationHours,
  calculateWeeklyDeadTimeHours,
  calculateYearlyDeadTimeHours,
  formatHoursMinutes,
  fractionalProgress,
  listeningDaysPerAudiobook,
  round2,
  toMinutes,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAudiobooksDeadTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Daily activities
assert.equal(calculateDailyDeadTime(45, 30, 30, 15), 120);
assert.equal(calculateDailyDeadTime(0, 0, 0, 0), 0);
assert.throws(() => calculateDailyDeadTime(-1, 0, 0, 0));
assert.equal(toMinutes(2, 'hours'), 120);
assert.equal(formatHoursMinutes(2), '2 hours');
assert.equal(formatHoursMinutes(60.6666666667 / 1), formatHoursMinutes(60 + 2 / 3));

// Weekly / monthly / yearly (52-week convention)
assert.equal(calculateWeeklyDeadTimeHours(120, 7), 14);
assert.equal(calculateWeeklyDeadTimeHours(60, 5), 5);
assert.ok(
  Math.abs(calculateMonthlyDeadTimeHours(14) - (14 * 52) / 12) < 1e-12
);
assert.equal(calculateYearlyDeadTimeHours(14), 728);
assert.throws(() => calculateWeeklyDeadTimeHours(10, 0));
assert.throws(() => calculateWeeklyDeadTimeHours(10, 8));

// Efficiency
assert.equal(calculateEffectiveListeningHours(2, 100), 2);
assert.equal(calculateEffectiveListeningHours(2, 95), 1.9);
assert.equal(calculateEffectiveListeningHours(2, 75), 1.5);
assert.equal(calculateEffectiveListeningHours(2, 50), 1);
assert.throws(() => calculateEffectiveListeningHours(2, 0));
assert.throws(() => calculateEffectiveListeningHours(2, 101));

// Playback
assert.equal(calculatePlaybackDurationHours(10, 1), 10);
assert.equal(calculatePlaybackDurationHours(10, 1.25), 8);
assert.ok(Math.abs(calculatePlaybackDurationHours(10, 1.5) - 20 / 3) < 1e-12);
assert.equal(calculatePlaybackDurationHours(10, 2), 5);
assert.equal(calculatePlaybackDurationHours(10, 0.75), 10 / 0.75);
assert.throws(() => calculatePlaybackDurationHours(10, 0));
assert.throws(() => calculatePlaybackDurationHours(0, 1));

// Completion: 14h/wk × 95% / 10h @ 1×
{
  const result = calculateAudiobooksDeadTime({
    travelingMinutes: 45,
    householdChoresMinutes: 30,
    exerciseMinutes: 30,
    otherMinutes: 15,
    listeningDaysPerWeek: 7,
    audiobookLengthHours: 10,
    listeningEfficiency: 95,
    playbackSpeed: 1,
    fieldOfInterest: 'self-development',
  });
  assert.equal(result.dailyDeadMinutes, 120);
  assert.equal(result.weeklyDeadHours, 14);
  assert.equal(result.yearlyDeadHours, 728);
  assert.ok(Math.abs(result.monthlyDeadHours - (14 * 52) / 12) < 1e-12);
  assert.equal(result.effectiveDailyHours, 1.9);
  assert.ok(Math.abs(result.monthlyEquivalents - ((14 * 52) / 12) * 0.95 / 10) < 1e-12);
  assert.ok(Math.abs(result.yearlyEquivalents - 69.16) < 1e-9);
  assert.equal(result.fullAudiobooksPerYear, 69);
  assert.equal(result.progressTowardNextYear, fractionalProgress(69.16));
  assert.equal(listeningDaysPerAudiobook(10, 1.9, 1), 10 / 1.9);
  assert.equal(result.speedCompare[0].formatted, '10 hours');
  assert.equal(result.speedCompare[1].formatted, '8 hours');
}

assert.equal(
  calculateAudiobookEquivalents(57, 1, 10),
  5.7
);
assert.equal(fractionalProgress(5.7), 70);

// 1.25× boosts equivalents
{
  const eq = calculateAudiobookEquivalents(57, 1.25, 10);
  assert.equal(eq, 57 * 1.25 / 10);
}

// Default evaluate ≈ example scenario
{
  const { result, errors } = evaluateAudiobooksDeadTime(createEmptyInput());
  assert.equal(errors.form, undefined);
  assert.ok(result);
  assert.equal(result!.dailyDeadMinutes, 120);
  assert.equal(result!.efficiencyPercent, 95);
  assert.equal(round2(result!.yearlyEquivalents), 69.16);
}

// Invalid length
{
  const input = createEmptyInput();
  input.audiobookLength = '0';
  const { result, errors } = evaluateAudiobooksDeadTime(input);
  assert.ok(errors.audiobookLength);
  assert.equal(result, null);
}

{
  const example = calculateAudiobooksDeadTime(WORKED_EXAMPLE.inputs);
  assert.equal(example.dailyDeadMinutes, WORKED_EXAMPLE.outputs.dailyDeadMinutes);
  assert.equal(example.dailyDeadHours, WORKED_EXAMPLE.outputs.dailyDeadHours);
  assert.equal(example.weeklyDeadHours, WORKED_EXAMPLE.outputs.weeklyDeadHours);
  assert.ok(
    Math.abs(example.monthlyDeadHours - WORKED_EXAMPLE.outputs.monthlyDeadHours) < 1e-6,
  );
  assert.equal(example.yearlyDeadHours, WORKED_EXAMPLE.outputs.yearlyDeadHours);
  assert.ok(
    Math.abs(example.effectiveDailyHours - WORKED_EXAMPLE.outputs.effectiveDailyHours) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.monthlyEquivalents - WORKED_EXAMPLE.outputs.monthlyEquivalents) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.yearlyEquivalents - WORKED_EXAMPLE.outputs.yearlyEquivalents) < 1e-6,
  );
  assert.equal(
    example.fullAudiobooksPerYear,
    WORKED_EXAMPLE.outputs.fullAudiobooksPerYear,
  );
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('audiobooks-dead-time calculation.test.ts: ok');
