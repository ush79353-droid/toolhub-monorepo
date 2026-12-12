import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateEffectiveEpisodeMinutes,
  calculateRequiredSessions,
  calculateSkippedTime,
  calculateTotalEpisodes,
  calculateTotalSeriesMinutes,
  calculateTVSeriesDuration,
  completionAfterSessions,
  convertDurationToMinutes,
  formatDuration,
  minutesToDisplay,
  round2,
} from './calculation';
import {
  createEmptyInput,
  EXAMPLE_PATCH,
  EXAMPLE_SKIP_PATCH,
} from './types';
import { evaluateTVSeriesDuration } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('tv-series-duration', () => {
  it('converts seconds and hours to minutes', () => {
    assert.equal(convertDurationToMinutes(120, 'seconds'), 2);
    assert.equal(convertDurationToMinutes(50, 'minutes'), 50);
    assert.equal(convertDurationToMinutes(1.5, 'hours'), 90);
  });

  it('example A: 50 min × 10 × 8 = 80 eps / 4000 min', () => {
    assert.equal(calculateTotalEpisodes(10, 8), 80);
    assert.equal(calculateTotalSeriesMinutes(50, 80), 4000);
    const r = calculateTVSeriesDuration({
      calculationMode: 'average',
      episodeMinutes: 50,
      episodesPerSeason: 10,
      seasons: 8,
      seasonRows: [],
      skipMode: 'subtract-from-full',
      introMinutes: 0,
      creditsMinutes: 0,
      recapMinutes: 0,
      skipIntro: false,
      skipCredits: false,
      skipRecap: false,
      completedEpisodes: 0,
      currentEpisodeMinutesWatched: 0,
      scheduleMode: 'episodes-per-day',
      episodesPerDay: 2,
      hoursPerDay: 2,
      episodesPerWeek: 7,
      hoursPerWeek: 7,
      sessionsPerWeek: 4,
      episodesPerSession: 3,
      breakMinutesPerSession: 10,
      startDate: '2026-01-01',
      weekdays: [true, true, true, true, true, true, true],
      displayUnit: 'hours',
    });
    assert.equal(r.totalEpisodes, 80);
    assert.equal(r.totalMinutesRaw, 4000);
    assert.equal(round2(r.totalHours), 66.67);
    assert.equal(formatDuration(4000), '2 days 18 hours 40 minutes');
    assert.equal(r.requiredViewingDays, 40);
  });

  it('example B: skip 2 min intro → 3840 adjusted', () => {
    const skip = calculateSkippedTime(2, 0, 0, true, false, false);
    assert.equal(skip, 2);
    const eff = calculateEffectiveEpisodeMinutes(
      50,
      2,
      'subtract-from-full',
      2,
      0,
      0,
      true,
      false,
      false
    );
    assert.equal(eff, 48);
    const r = calculateTVSeriesDuration({
      calculationMode: 'average',
      episodeMinutes: 50,
      episodesPerSeason: 10,
      seasons: 8,
      seasonRows: [],
      skipMode: 'subtract-from-full',
      introMinutes: 2,
      creditsMinutes: 0,
      recapMinutes: 0,
      skipIntro: true,
      skipCredits: false,
      skipRecap: false,
      completedEpisodes: 0,
      currentEpisodeMinutesWatched: 0,
      scheduleMode: 'episodes-per-day',
      episodesPerDay: 2,
      hoursPerDay: 2,
      episodesPerWeek: 7,
      hoursPerWeek: 7,
      sessionsPerWeek: 4,
      episodesPerSession: 3,
      breakMinutesPerSession: 0,
      startDate: '2026-01-01',
      weekdays: [true, true, true, true, true, true, true],
      displayUnit: 'hours',
    });
    assert.equal(r.totalSkippedMinutes, 160);
    assert.equal(r.adjustedTotalMinutes, 3840);
    assert.equal(r.adjustedFormatted, '2 days 16 hours 0 minutes');
  });

  it('display units and binge sessions', () => {
    assert.equal(minutesToDisplay(120, 'hours'), 2);
    assert.equal(minutesToDisplay(1440, 'days'), 1);
    assert.equal(calculateRequiredSessions(60, 3), 20);
    assert.equal(calculateRequiredSessions(0, 3), 0);
  });

  it('per-season totals and weekend finish', () => {
    const r = calculateTVSeriesDuration({
      calculationMode: 'per-season',
      episodeMinutes: 0,
      episodesPerSeason: 0,
      seasons: 0,
      seasonRows: [
        { seasonNumber: 1, episodeCount: 8, averageMinutes: 45 },
        { seasonNumber: 2, episodeCount: 10, averageMinutes: 50 },
        { seasonNumber: 3, episodeCount: 12, averageMinutes: 55 },
      ],
      skipMode: 'subtract-from-full',
      introMinutes: 0,
      creditsMinutes: 0,
      recapMinutes: 0,
      skipIntro: false,
      skipCredits: false,
      skipRecap: false,
      completedEpisodes: 0,
      currentEpisodeMinutesWatched: 0,
      scheduleMode: 'episodes-per-day',
      episodesPerDay: 2,
      hoursPerDay: 2,
      episodesPerWeek: 7,
      hoursPerWeek: 7,
      sessionsPerWeek: 4,
      episodesPerSession: 3,
      breakMinutesPerSession: 0,
      startDate: '2026-01-03',
      weekdays: [true, false, false, false, false, false, true],
      displayUnit: 'hours',
    });
    assert.equal(r.totalEpisodes, 30);
    assert.equal(r.totalMinutesRaw, 8 * 45 + 10 * 50 + 12 * 55);
    assert.ok(r.estimatedFinishDate);
    const weekend = completionAfterSessions(
      '2026-01-03',
      2,
      [true, false, false, false, false, false, true]
    );
    assert.ok(weekend);
    assert.equal(weekend!.completionDate, '2026-01-04');
  });

  it('progress remaining after partial watch', () => {
    const r = calculateTVSeriesDuration({
      calculationMode: 'average',
      episodeMinutes: 50,
      episodesPerSeason: 10,
      seasons: 8,
      seasonRows: [],
      skipMode: 'subtract-from-full',
      introMinutes: 0,
      creditsMinutes: 0,
      recapMinutes: 0,
      skipIntro: false,
      skipCredits: false,
      skipRecap: false,
      completedEpisodes: 20,
      currentEpisodeMinutesWatched: 10,
      scheduleMode: 'episodes-per-day',
      episodesPerDay: 2,
      hoursPerDay: 2,
      episodesPerWeek: 7,
      hoursPerWeek: 7,
      sessionsPerWeek: 4,
      episodesPerSession: 3,
      breakMinutesPerSession: 0,
      startDate: '2026-01-01',
      weekdays: [true, true, true, true, true, true, true],
      displayUnit: 'minutes',
    });
    assert.equal(r.remainingEpisodes, 60);
    assert.equal(r.progressPercentage, 25);
    assert.equal(r.remainingMinutes, 60 * 50 - 10);
  });

  it('rejects skip exceeding episode and zero inputs via evaluate', () => {
    const badSkip = evaluateTVSeriesDuration({
      ...createEmptyInput(),
      ...EXAMPLE_SKIP_PATCH,
      introMinutes: '60',
      skipIntro: true,
    });
    assert.ok(badSkip.errors.skip);
    assert.equal(badSkip.result, null);

    const zero = evaluateTVSeriesDuration({
      ...createEmptyInput(),
      episodeDuration: '0',
    });
    assert.ok(zero.errors.episodeDuration);

    const completed = evaluateTVSeriesDuration({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      completedEpisodes: '999',
    });
    assert.ok(completed.errors.completedEpisodes);
  });

  it('evaluate example A passes', () => {
    const { errors, result } = evaluateTVSeriesDuration({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      startDate: '2026-01-01',
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.totalEpisodes, 80);
    assert.equal(result.totalMinutesRaw, 4000);
    assert.equal(result.requiredViewingDays, 40);
  });

  it('content-only-add mode adds extras when not skipped', () => {
    const eff = calculateEffectiveEpisodeMinutes(
      45,
      0,
      'content-only-add',
      2,
      1,
      0,
      false,
      false,
      false
    );
    assert.equal(eff, 48);
  });

  it('WORKED_EXAMPLE verified scenario', () => {
    const r = calculateTVSeriesDuration({
      calculationMode: 'average',
      episodeMinutes: WORKED_EXAMPLE.inputs.episodeMinutes,
      episodesPerSeason: WORKED_EXAMPLE.inputs.episodesPerSeason,
      seasons: WORKED_EXAMPLE.inputs.seasons,
      seasonRows: [],
      skipMode: 'subtract-from-full',
      introMinutes: 0,
      creditsMinutes: 0,
      recapMinutes: 0,
      skipIntro: false,
      skipCredits: false,
      skipRecap: false,
      completedEpisodes: 0,
      currentEpisodeMinutesWatched: 0,
      scheduleMode: 'episodes-per-day',
      episodesPerDay: WORKED_EXAMPLE.inputs.episodesPerDay,
      hoursPerDay: 2,
      episodesPerWeek: 7,
      hoursPerWeek: 7,
      sessionsPerWeek: 4,
      episodesPerSession: 3,
      breakMinutesPerSession: 10,
      startDate: WORKED_EXAMPLE.inputs.startDate,
      weekdays: [true, true, true, true, true, true, true],
      displayUnit: 'hours',
    });
    assert.equal(r.totalEpisodes, WORKED_EXAMPLE.outputs.totalEpisodes);
    assert.equal(r.totalMinutesRaw, WORKED_EXAMPLE.outputs.totalMinutesRaw);
    assert.ok(Math.abs(r.totalHours - WORKED_EXAMPLE.outputs.totalHours) < 1e-6);
    assert.equal(r.formattedRuntime, WORKED_EXAMPLE.outputs.formattedRuntime);
    assert.equal(r.requiredViewingDays, WORKED_EXAMPLE.outputs.requiredViewingDays);
  });
});
