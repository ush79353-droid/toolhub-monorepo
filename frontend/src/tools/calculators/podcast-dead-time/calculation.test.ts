import assert from 'node:assert/strict';
import {
  calculateAvailableMinutes,
  calculateContentMinutes,
  calculateEffectiveListeningMinutes,
  calculateEpisodeEquivalents,
  calculateMonthlyFromYearly,
  calculatePodcastDeadTime,
  calculateWeeklyListeningMinutes,
  calculateYearlyFromWeekly,
  formatMinutesReadable,
  playbackTimeSavedMinutes,
  toMinutes,
} from './calculation';
import { DAYS_PER_YEAR, createEmptyInput } from './types';
import { evaluatePodcastDeadTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

console.log('podcast-dead-time calculation.test.ts: ok');

// Activities
assert.equal(calculateAvailableMinutes([45, 30, 30, 15]), 120);
assert.equal(calculateAvailableMinutes([0, 0, 0, 0]), 0);
assert.throws(() => calculateAvailableMinutes([-1, 0]));
assert.equal(toMinutes(2, 'hours'), 120);

// Efficiency
assert.equal(calculateEffectiveListeningMinutes(120, 75), 90);
assert.equal(calculateEffectiveListeningMinutes(120, 100), 120);
assert.equal(calculateEffectiveListeningMinutes(120, 50), 60);
assert.equal(calculateEffectiveListeningMinutes(120, 25), 30);
assert.throws(() => calculateEffectiveListeningMinutes(120, 0));

// Weekly / no double frequency
assert.equal(calculateWeeklyListeningMinutes(90, 7), 630);
assert.equal(calculateWeeklyListeningMinutes(60, 5), 300);
assert.throws(() => calculateWeeklyListeningMinutes(10, 0));

// Yearly / monthly (365.2425)
{
  const yearly = calculateYearlyFromWeekly(630);
  assert.ok(Math.abs(yearly - (630 * DAYS_PER_YEAR) / 7) < 1e-9);
  const monthly = calculateMonthlyFromYearly(yearly);
  assert.ok(Math.abs(monthly - yearly / 12) < 1e-9);
}

// Content + episodes
assert.equal(calculateContentMinutes(630, 1.5), 945);
assert.equal(calculateEpisodeEquivalents(945, 45), 21);
assert.equal(Math.floor(calculateEpisodeEquivalents(900, 45)), 20);

// Savings
assert.equal(playbackTimeSavedMinutes(945, 1.5), 945 - 945 / 1.5);
assert.ok(playbackTimeSavedMinutes(100, 0.75) < 0);

// Spec fixture
{
  const r = calculatePodcastDeadTime({
    travelingMinutes: 45,
    householdChoresMinutes: 30,
    exerciseMinutes: 30,
    otherMinutes: 15,
    customMinutes: [],
    listeningDaysPerWeek: 7,
    episodeLengthMinutes: 45,
    listeningEfficiency: 75,
    playbackSpeed: 1.5,
  });
  assert.equal(r.availableMinutesPerDay, 120);
  assert.equal(r.effectiveListeningMinutesPerDay, 90);
  assert.equal(r.weeklyListeningMinutes, 630);
  assert.equal(r.weeklyContentMinutes, 945);
  assert.equal(r.weeklyEpisodeEquivalents, 21);
  assert.equal(r.weeklyCompleteEpisodes, 21);
}

// Evaluate example preset path
{
  const input = {
    ...createEmptyInput(),
    traveling: '45',
    householdChores: '30',
    exercising: '30',
    otherTime: '15',
    efficiencyPreset: 'mostly' as const,
    playbackPreset: '1.5' as const,
    episodeLength: '45',
    episodeLengthUnit: 'minutes' as const,
    listeningDaysPerWeek: '7',
  };
  const { result, errors } = evaluatePodcastDeadTime(input);
  assert.equal(Object.keys(errors).length, 0);
  assert.equal(result?.weeklyCompleteEpisodes, 21);
}

assert.equal(formatMinutesReadable(630), '10 hours 30 minutes');

// Zero episode length rejected
{
  const { result, errors } = evaluatePodcastDeadTime({
    ...createEmptyInput(),
    traveling: '10',
    episodeLength: '0',
  });
  assert.ok(errors.episodeLength);
  assert.equal(result, null);
}

{
  const example = calculatePodcastDeadTime({
    travelingMinutes: WORKED_EXAMPLE.inputs.travelingMinutes,
    householdChoresMinutes: WORKED_EXAMPLE.inputs.householdChoresMinutes,
    exerciseMinutes: WORKED_EXAMPLE.inputs.exerciseMinutes,
    otherMinutes: WORKED_EXAMPLE.inputs.otherMinutes,
    customMinutes: [],
    listeningDaysPerWeek: WORKED_EXAMPLE.inputs.listeningDaysPerWeek,
    episodeLengthMinutes: WORKED_EXAMPLE.inputs.episodeLengthMinutes,
    listeningEfficiency: WORKED_EXAMPLE.inputs.listeningEfficiency,
    playbackSpeed: WORKED_EXAMPLE.inputs.playbackSpeed,
  });
  assert.equal(example.availableMinutesPerDay, WORKED_EXAMPLE.outputs.availableMinutesPerDay);
  assert.equal(example.effectiveListeningMinutesPerDay, WORKED_EXAMPLE.outputs.effectiveListeningMinutesPerDay);
  assert.equal(example.weeklyListeningMinutes, WORKED_EXAMPLE.outputs.weeklyListeningMinutes);
  assert.equal(example.weeklyContentMinutes, WORKED_EXAMPLE.outputs.weeklyContentMinutes);
  assert.equal(example.weeklyEpisodeEquivalents, WORKED_EXAMPLE.outputs.weeklyEpisodeEquivalents);
  assert.equal(example.weeklyCompleteEpisodes, WORKED_EXAMPLE.outputs.weeklyCompleteEpisodes);
}

console.log('podcast-dead-time tests passed');
