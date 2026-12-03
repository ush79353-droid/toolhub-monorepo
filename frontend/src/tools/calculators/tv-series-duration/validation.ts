import {
  calculateTVSeriesDuration,
  convertDurationToMinutes,
} from './calculation';
import type {
  TVSeriesDurationInput,
  TVSeriesDurationResult,
  TVSeriesFieldErrors,
} from './types';

function parseNonNeg(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `${label} must be a number.` };
  }
  if (n < 0) {
    return { value: null, error: `${label} cannot be negative.` };
  }
  return { value: n };
}

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const p = parseNonNeg(raw, label, true);
  if (p.error) return p;
  if (p.value == null || p.value <= 0) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return p;
}

function parsePositiveInt(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const p = parsePositive(raw, label);
  if (p.error || p.value == null) return p;
  if (!Number.isInteger(p.value)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  return p;
}

export function evaluateTVSeriesDuration(input: TVSeriesDurationInput): {
  errors: TVSeriesFieldErrors;
  result: TVSeriesDurationResult | null;
} {
  const errors: TVSeriesFieldErrors = {};

  let episodeMinutes = 0;
  let episodesPerSeason = 0;
  let seasons = 0;
  const seasonRows: {
    seasonNumber: number;
    episodeCount: number;
    averageMinutes: number;
  }[] = [];

  if (input.calculationMode === 'average') {
    const dur = parsePositive(input.episodeDuration, 'episode duration');
    if (dur.error) errors.episodeDuration = dur.error;
    else if (dur.value != null) {
      try {
        episodeMinutes = convertDurationToMinutes(
          dur.value,
          input.durationUnit
        );
        if (episodeMinutes > 24 * 60) {
          errors.episodeDuration =
            'Episode duration cannot exceed 24 hours.';
        }
      } catch {
        errors.episodeDuration = 'Invalid episode duration.';
      }
    }

    const eps = parsePositiveInt(
      input.episodesPerSeason,
      'episodes per season'
    );
    if (eps.error) errors.episodesPerSeason = eps.error;
    else if (eps.value != null && eps.value > 500) {
      errors.episodesPerSeason = 'Episodes per season seems too large.';
    } else if (eps.value != null) {
      episodesPerSeason = eps.value;
    }

    const seas = parsePositiveInt(input.seasons, 'number of seasons');
    if (seas.error) errors.seasons = seas.error;
    else if (seas.value != null && seas.value > 100) {
      errors.seasons = 'Number of seasons seems too large.';
    } else if (seas.value != null) {
      seasons = seas.value;
    }
  } else {
    if (input.seasonRows.length === 0) {
      errors.seasons = 'Add at least one season.';
    }
    for (const row of input.seasonRows) {
      const sn = parsePositiveInt(row.seasonNumber, 'season number');
      const ec = parsePositiveInt(row.episodeCount, 'episode count');
      const am = parsePositive(row.averageMinutes, 'average episode minutes');
      if (sn.error || ec.error || am.error) {
        errors.seasons = 'Each season needs number, episode count, and minutes.';
        break;
      }
      if (sn.value != null && ec.value != null && am.value != null) {
        seasonRows.push({
          seasonNumber: sn.value,
          episodeCount: ec.value,
          averageMinutes: am.value,
        });
      }
    }
  }

  const intro = parseNonNeg(input.introMinutes, 'intro duration', true);
  if (intro.error) errors.introMinutes = intro.error;
  const credits = parseNonNeg(input.creditsMinutes, 'credits duration', true);
  if (credits.error) errors.creditsMinutes = credits.error;
  const recap = parseNonNeg(input.recapMinutes, 'recap duration', true);
  if (recap.error) errors.recapMinutes = recap.error;

  if (
    input.calculationMode === 'average' &&
    episodeMinutes > 0 &&
    intro.value != null &&
    credits.value != null &&
    recap.value != null
  ) {
    let skip = 0;
    if (input.skipIntro) skip += intro.value;
    if (input.skipCredits) skip += credits.value;
    if (input.skipRecap) skip += recap.value;
    if (input.skipMode === 'subtract-from-full' && skip > episodeMinutes) {
      errors.skip =
        'Combined skipped time cannot exceed episode duration.';
    }
  }

  const completed = parseNonNeg(
    input.completedEpisodes,
    'completed episodes',
    true
  );
  if (completed.error) errors.completedEpisodes = completed.error;
  else if (completed.value != null && !Number.isInteger(completed.value)) {
    errors.completedEpisodes = 'Completed episodes must be a whole number.';
  }

  const partial = parseNonNeg(
    input.currentEpisodeMinutesWatched,
    'minutes watched in current episode',
    true
  );
  if (partial.error) errors.currentEpisodeMinutesWatched = partial.error;

  if (!input.readingWeekdays.some(Boolean)) {
    errors.weekdays = 'Select at least one watching weekday.';
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.startDate.trim())) {
    errors.startDate = 'Enter a valid start date (YYYY-MM-DD).';
  }

  const epd = parseNonNeg(input.episodesPerDay, 'episodes per day', true);
  if (epd.error) errors.episodesPerDay = epd.error;
  const hpd = parseNonNeg(input.hoursPerDay, 'hours per day', true);
  if (hpd.error) errors.hoursPerDay = hpd.error;
  const epw = parseNonNeg(input.episodesPerWeek, 'episodes per week', true);
  if (epw.error) errors.episodesPerWeek = epw.error;
  const hpw = parseNonNeg(input.hoursPerWeek, 'hours per week', true);
  if (hpw.error) errors.hoursPerWeek = hpw.error;
  const spw = parseNonNeg(input.sessionsPerWeek, 'sessions per week', true);
  if (spw.error) errors.sessionsPerWeek = spw.error;
  const eps = parseNonNeg(
    input.episodesPerSession,
    'episodes per session',
    true
  );
  if (eps.error) errors.episodesPerSession = eps.error;
  const brk = parseNonNeg(
    input.breakMinutesPerSession,
    'break minutes',
    true
  );
  if (brk.error) errors.breakMinutesPerSession = brk.error;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    intro.value == null ||
    credits.value == null ||
    recap.value == null ||
    completed.value == null ||
    partial.value == null ||
    epd.value == null ||
    hpd.value == null ||
    epw.value == null ||
    hpw.value == null ||
    spw.value == null ||
    eps.value == null ||
    brk.value == null
  ) {
    return { errors, result: null };
  }

  const result = calculateTVSeriesDuration({
    calculationMode: input.calculationMode,
    episodeMinutes,
    episodesPerSeason,
    seasons,
    seasonRows,
    skipMode: input.skipMode,
    introMinutes: intro.value,
    creditsMinutes: credits.value,
    recapMinutes: recap.value,
    skipIntro: input.skipIntro,
    skipCredits: input.skipCredits,
    skipRecap: input.skipRecap,
    completedEpisodes: completed.value,
    currentEpisodeMinutesWatched: partial.value,
    scheduleMode: input.scheduleMode,
    episodesPerDay: epd.value,
    hoursPerDay: hpd.value,
    episodesPerWeek: epw.value,
    hoursPerWeek: hpw.value,
    sessionsPerWeek: spw.value,
    episodesPerSession: eps.value,
    breakMinutesPerSession: brk.value,
    startDate: input.startDate.trim(),
    weekdays: input.readingWeekdays,
    displayUnit: input.displayUnit,
  });

  if (
    completed.value > result.totalEpisodes
  ) {
    return {
      errors: {
        completedEpisodes: 'Completed episodes cannot exceed total episodes.',
      },
      result: null,
    };
  }

  return { errors, result };
}
