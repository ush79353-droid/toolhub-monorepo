import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type CalculationMode,
  type DisplayUnit,
  type DurationUnit,
  type ScheduleMode,
  type SeasonBreakdown,
  type SkipMode,
  type TVSeriesDurationResult,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

/** Normalize to minutes; prefer seconds internally via minutes * 60 when needed. */
export function convertDurationToMinutes(
  value: number,
  unit: DurationUnit
): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid duration');
  }
  switch (unit) {
    case 'seconds':
      return value / 60;
    case 'minutes':
      return value;
    case 'hours':
      return value * 60;
  }
}

export function minutesToDisplay(minutes: number, unit: DisplayUnit): number {
  switch (unit) {
    case 'minutes':
      return minutes;
    case 'hours':
      return minutes / 60;
    case 'days':
      return minutes / (60 * 24);
    case 'weeks':
      return minutes / (60 * 24 * 7);
  }
}

export function formatDuration(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) return '—';
  const totalSec = Math.round(totalMinutes * 60);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const parts: string[] = [];
  if (days) parts.push(`${days} day${days === 1 ? '' : 's'}`);
  if (hours || days) parts.push(`${hours} hour${hours === 1 ? '' : 's'}`);
  parts.push(`${minutes} minute${minutes === 1 ? '' : 's'}`);
  return parts.join(' ');
}

export function calculateTotalEpisodes(
  episodesPerSeason: number,
  seasons: number
): number {
  if (
    !Number.isFinite(episodesPerSeason) ||
    !Number.isInteger(episodesPerSeason) ||
    episodesPerSeason <= 0 ||
    !Number.isFinite(seasons) ||
    !Number.isInteger(seasons) ||
    seasons <= 0
  ) {
    throw new Error('Invalid episode/season counts');
  }
  return episodesPerSeason * seasons;
}

export function calculateTotalSeriesMinutes(
  episodeMinutes: number,
  totalEpisodes: number
): number {
  if (
    !Number.isFinite(episodeMinutes) ||
    episodeMinutes <= 0 ||
    !Number.isFinite(totalEpisodes) ||
    totalEpisodes <= 0
  ) {
    throw new Error('Invalid series minutes inputs');
  }
  return episodeMinutes * totalEpisodes;
}

export function calculateSeasonDurations(
  seasons: {
    seasonNumber: number;
    episodeCount: number;
    averageMinutes: number;
  }[]
): {
  seasons: SeasonBreakdown[];
  totalEpisodes: number;
  totalMinutes: number;
} {
  let totalEpisodes = 0;
  let totalMinutes = 0;
  const out: SeasonBreakdown[] = [];
  for (const s of seasons) {
    if (
      !Number.isInteger(s.episodeCount) ||
      s.episodeCount <= 0 ||
      !(s.averageMinutes > 0)
    ) {
      throw new Error('Invalid season row');
    }
    const total = s.episodeCount * s.averageMinutes;
    totalEpisodes += s.episodeCount;
    totalMinutes += total;
    out.push({
      seasonNumber: s.seasonNumber,
      episodeCount: s.episodeCount,
      averageMinutes: round2(s.averageMinutes),
      totalMinutes: round2(total),
      totalHours: round2(total / 60),
    });
  }
  return { seasons: out, totalEpisodes, totalMinutes };
}

export function calculateSkippedTime(
  introMinutes: number,
  creditsMinutes: number,
  recapMinutes: number,
  skipIntro: boolean,
  skipCredits: boolean,
  skipRecap: boolean
): number {
  let skip = 0;
  if (skipIntro) skip += Math.max(0, introMinutes);
  if (skipCredits) skip += Math.max(0, creditsMinutes);
  if (skipRecap) skip += Math.max(0, recapMinutes);
  return skip;
}

/**
 * subtract-from-full: episode duration is full runtime; subtract skips.
 * content-only-add: episode duration is content; add non-skipped extras.
 */
export function calculateEffectiveEpisodeMinutes(
  baseMinutes: number,
  skipPerEpisode: number,
  skipMode: SkipMode,
  introMinutes: number,
  creditsMinutes: number,
  recapMinutes: number,
  skipIntro: boolean,
  skipCredits: boolean,
  skipRecap: boolean
): number {
  if (!(baseMinutes > 0)) throw new Error('Invalid base episode minutes');
  if (skipMode === 'subtract-from-full') {
    if (skipPerEpisode > baseMinutes + 1e-9) {
      throw new Error('Skipped time exceeds episode duration');
    }
    return Math.max(0, baseMinutes - skipPerEpisode);
  }
  let extras = 0;
  if (!skipIntro) extras += Math.max(0, introMinutes);
  if (!skipCredits) extras += Math.max(0, creditsMinutes);
  if (!skipRecap) extras += Math.max(0, recapMinutes);
  return baseMinutes + extras;
}

export function weekdayIndex(isoDate: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!m) return -1;
  return new Date(
    Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  ).getUTCDay();
}

export function completionAfterSessions(
  startIso: string,
  sessions: number,
  weekdays: boolean[]
): { completionDate: string; calendarDays: number } | null {
  if (!(sessions > 0) || !Number.isFinite(sessions)) return null;
  if (!weekdays.some(Boolean)) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startIso)) return null;

  let remaining = Math.ceil(sessions);
  let cursor = startIso;
  let calendarDays = 0;
  const maxGuard = remaining * 14 + 400;

  for (let i = 0; i < maxGuard && remaining > 0; i++) {
    const wd = weekdayIndex(cursor);
    if (wd >= 0 && weekdays[wd]) {
      remaining -= 1;
      if (remaining === 0) {
        return { completionDate: cursor, calendarDays: calendarDays + 1 };
      }
    }
    cursor = addDaysToIsoDate(cursor, 1);
    calendarDays += 1;
  }
  return null;
}

export function calculateRequiredSessions(
  remainingEpisodes: number,
  episodesPerSession: number
): number {
  if (!(remainingEpisodes >= 0) || !(episodesPerSession > 0)) {
    throw new Error('Invalid session inputs');
  }
  if (remainingEpisodes === 0) return 0;
  return Math.ceil(remainingEpisodes / episodesPerSession);
}

export interface EngineInput {
  calculationMode: CalculationMode;
  episodeMinutes: number;
  episodesPerSeason: number;
  seasons: number;
  seasonRows: {
    seasonNumber: number;
    episodeCount: number;
    averageMinutes: number;
  }[];
  skipMode: SkipMode;
  introMinutes: number;
  creditsMinutes: number;
  recapMinutes: number;
  skipIntro: boolean;
  skipCredits: boolean;
  skipRecap: boolean;
  completedEpisodes: number;
  currentEpisodeMinutesWatched: number;
  scheduleMode: ScheduleMode;
  episodesPerDay: number;
  hoursPerDay: number;
  episodesPerWeek: number;
  hoursPerWeek: number;
  sessionsPerWeek: number;
  episodesPerSession: number;
  breakMinutesPerSession: number;
  startDate: string;
  weekdays: boolean[];
  displayUnit: DisplayUnit;
}

export function calculateTVSeriesDuration(
  input: EngineInput
): TVSeriesDurationResult {
  const warnings: string[] = [];
  let totalEpisodes = 0;
  let totalMinutesRaw = 0;
  let seasons: SeasonBreakdown[] = [];
  let averageEpisodeMinutes = input.episodeMinutes;

  if (input.calculationMode === 'average') {
    totalEpisodes = calculateTotalEpisodes(
      input.episodesPerSeason,
      input.seasons
    );
    totalMinutesRaw = calculateTotalSeriesMinutes(
      input.episodeMinutes,
      totalEpisodes
    );
    seasons = Array.from({ length: input.seasons }, (_, i) => {
      const ep = input.episodesPerSeason;
      const total = ep * input.episodeMinutes;
      return {
        seasonNumber: i + 1,
        episodeCount: ep,
        averageMinutes: round2(input.episodeMinutes),
        totalMinutes: round2(total),
        totalHours: round2(total / 60),
      };
    });
  } else {
    const calc = calculateSeasonDurations(input.seasonRows);
    seasons = calc.seasons;
    totalEpisodes = calc.totalEpisodes;
    totalMinutesRaw = calc.totalMinutes;
    averageEpisodeMinutes =
      totalEpisodes > 0 ? totalMinutesRaw / totalEpisodes : 0;
  }

  const skipPerEpisode = calculateSkippedTime(
    input.introMinutes,
    input.creditsMinutes,
    input.recapMinutes,
    input.skipIntro,
    input.skipCredits,
    input.skipRecap
  );

  let effectiveEpisodeMinutes: number | null = null;
  let adjustedTotalMinutes = totalMinutesRaw;
  let totalSkippedMinutes = 0;

  if (input.calculationMode === 'average') {
    try {
      effectiveEpisodeMinutes = calculateEffectiveEpisodeMinutes(
        input.episodeMinutes,
        skipPerEpisode,
        input.skipMode,
        input.introMinutes,
        input.creditsMinutes,
        input.recapMinutes,
        input.skipIntro,
        input.skipCredits,
        input.skipRecap
      );
      if (input.skipMode === 'subtract-from-full') {
        totalSkippedMinutes = skipPerEpisode * totalEpisodes;
        adjustedTotalMinutes = effectiveEpisodeMinutes * totalEpisodes;
      } else {
        adjustedTotalMinutes = effectiveEpisodeMinutes * totalEpisodes;
        totalSkippedMinutes = Math.max(0, totalMinutesRaw - adjustedTotalMinutes);
        // For content-only-add, "saved" is skipped extras vs adding all extras
        const allExtras =
          Math.max(0, input.introMinutes) +
          Math.max(0, input.creditsMinutes) +
          Math.max(0, input.recapMinutes);
        const addedExtras = allExtras - skipPerEpisode;
        totalSkippedMinutes = Math.max(0, allExtras - addedExtras) * totalEpisodes;
      }
    } catch {
      warnings.push(
        'Skipped intro/credits/recap exceeds episode duration—adjust skip settings.'
      );
      effectiveEpisodeMinutes = input.episodeMinutes;
      adjustedTotalMinutes = totalMinutesRaw;
      totalSkippedMinutes = 0;
    }
  } else if (skipPerEpisode > 0) {
    // Apply uniform skip per episode across season totals when subtracting
    if (input.skipMode === 'subtract-from-full') {
      if (skipPerEpisode > averageEpisodeMinutes) {
        warnings.push(
          'Skipped time may exceed some season averages—results capped per episode.'
        );
      }
      totalSkippedMinutes = 0;
      adjustedTotalMinutes = 0;
      seasons = seasons.map((s) => {
        const eff = Math.max(0, s.averageMinutes - skipPerEpisode);
        const total = eff * s.episodeCount;
        totalSkippedMinutes +=
          Math.min(skipPerEpisode, s.averageMinutes) * s.episodeCount;
        adjustedTotalMinutes += total;
        return {
          ...s,
          averageMinutes: round2(eff),
          totalMinutes: round2(total),
          totalHours: round2(total / 60),
        };
      });
      effectiveEpisodeMinutes = round2(
        totalEpisodes > 0 ? adjustedTotalMinutes / totalEpisodes : 0
      );
    }
  }

  const completedEpisodes = Math.min(
    Math.max(0, input.completedEpisodes),
    totalEpisodes
  );
  const remainingEpisodes = totalEpisodes - completedEpisodes;
  const progressPercentage =
    totalEpisodes > 0 ? (completedEpisodes / totalEpisodes) * 100 : 0;

  const avgAdjusted =
    totalEpisodes > 0 ? adjustedTotalMinutes / totalEpisodes : 0;
  let remainingMinutes =
    remainingEpisodes * avgAdjusted - input.currentEpisodeMinutesWatched;
  if (remainingMinutes < 0) remainingMinutes = 0;
  if (input.currentEpisodeMinutesWatched > avgAdjusted && remainingEpisodes > 0) {
    warnings.push(
      'Minutes watched in the current episode exceed average remaining episode length.'
    );
  }

  // Schedule
  let sessionsRequired: number | null = null;
  let bingeWeeks: number | null = null;
  let episodesPerWeekEffective: number | null = null;
  let hoursPerWeekEffective: number | null = null;
  let requiredViewingDays: number | null = null;
  let estimatedFinishDate: string | null = null;

  const remEps = remainingEpisodes;

  if (input.scheduleMode === 'episodes-per-day' && input.episodesPerDay > 0) {
    requiredViewingDays = Math.ceil(remEps / input.episodesPerDay);
    episodesPerWeekEffective =
      input.episodesPerDay * input.weekdays.filter(Boolean).length;
    hoursPerWeekEffective =
      (episodesPerWeekEffective * avgAdjusted) / 60;
    const done = completionAfterSessions(
      input.startDate,
      requiredViewingDays,
      input.weekdays
    );
    if (done) estimatedFinishDate = done.completionDate;
    else if (remEps > 0)
      warnings.push('Could not schedule with the selected weekdays.');
  } else if (input.scheduleMode === 'hours-per-day' && input.hoursPerDay > 0) {
    const dailyMin = input.hoursPerDay * 60;
    requiredViewingDays =
      remEps > 0 ? Math.ceil(remainingMinutes / dailyMin) : 0;
    hoursPerWeekEffective =
      input.hoursPerDay * input.weekdays.filter(Boolean).length;
    episodesPerWeekEffective =
      avgAdjusted > 0
        ? (hoursPerWeekEffective * 60) / avgAdjusted
        : null;
    const done = completionAfterSessions(
      input.startDate,
      Math.max(requiredViewingDays, remEps > 0 ? 1 : 0),
      input.weekdays
    );
    if (remEps === 0) estimatedFinishDate = input.startDate;
    else if (done) estimatedFinishDate = done.completionDate;
    else warnings.push('Could not schedule with the selected weekdays.');
  } else if (
    input.scheduleMode === 'episodes-per-week' &&
    input.episodesPerWeek > 0
  ) {
    episodesPerWeekEffective = input.episodesPerWeek;
    hoursPerWeekEffective = (input.episodesPerWeek * avgAdjusted) / 60;
    const weeks = remEps > 0 ? Math.ceil(remEps / input.episodesPerWeek) : 0;
    bingeWeeks = weeks;
    requiredViewingDays = weeks * 7;
    if (remEps === 0) estimatedFinishDate = input.startDate;
    else if (/^\d{4}-\d{2}-\d{2}$/.test(input.startDate)) {
      estimatedFinishDate = addDaysToIsoDate(input.startDate, Math.max(0, weeks * 7 - 1));
    }
  } else if (input.scheduleMode === 'hours-per-week' && input.hoursPerWeek > 0) {
    hoursPerWeekEffective = input.hoursPerWeek;
    episodesPerWeekEffective =
      avgAdjusted > 0 ? (input.hoursPerWeek * 60) / avgAdjusted : null;
    const weeks =
      remEps > 0
        ? Math.ceil(remainingMinutes / (input.hoursPerWeek * 60))
        : 0;
    bingeWeeks = weeks;
    requiredViewingDays = weeks * 7;
    if (remEps === 0) estimatedFinishDate = input.startDate;
    else if (/^\d{4}-\d{2}-\d{2}$/.test(input.startDate)) {
      estimatedFinishDate = addDaysToIsoDate(input.startDate, Math.max(0, weeks * 7 - 1));
    }
  }

  // Binge planner extras when episodes-per-session provided via episodesPerDay path
  // Also compute sessions from episodesPerSession + sessionsPerWeek if both > 0
  if (input.episodesPerSession > 0 && input.sessionsPerWeek > 0) {
    sessionsRequired = calculateRequiredSessions(
      remEps,
      input.episodesPerSession
    );
    bingeWeeks =
      sessionsRequired > 0
        ? round2(sessionsRequired / input.sessionsPerWeek)
        : 0;
  }

  return {
    totalEpisodes,
    totalMinutesRaw: round2(totalMinutesRaw),
    totalHours: round4(totalMinutesRaw / 60),
    totalDays: round4(totalMinutesRaw / (60 * 24)),
    totalWeeks: round4(totalMinutesRaw / (60 * 24 * 7)),
    formattedRuntime: formatDuration(totalMinutesRaw),

    effectiveEpisodeMinutes:
      effectiveEpisodeMinutes != null
        ? round2(effectiveEpisodeMinutes)
        : round2(averageEpisodeMinutes),
    skipPerEpisodeMinutes: round2(skipPerEpisode),
    totalSkippedMinutes: round2(totalSkippedMinutes),
    adjustedTotalMinutes: round2(adjustedTotalMinutes),
    adjustedFormatted: formatDuration(adjustedTotalMinutes),
    timeSavedFormatted: formatDuration(totalSkippedMinutes),

    seasons,

    completedEpisodes,
    remainingEpisodes,
    progressPercentage: round2(progressPercentage),
    remainingMinutes: round2(remainingMinutes),
    remainingFormatted: formatDuration(remainingMinutes),

    sessionsRequired,
    bingeWeeks,
    episodesPerWeekEffective:
      episodesPerWeekEffective != null
        ? round2(episodesPerWeekEffective)
        : null,
    hoursPerWeekEffective:
      hoursPerWeekEffective != null ? round2(hoursPerWeekEffective) : null,
    requiredViewingDays,
    estimatedFinishDate,

    workday8hEquiv: round2(adjustedTotalMinutes / (60 * 8)),
    movie2hEquiv: round2(adjustedTotalMinutes / (60 * 2)),

    displayUnit: input.displayUnit,
    displayedTotal: round2(
      minutesToDisplay(totalMinutesRaw, input.displayUnit)
    ),
    displayedAdjusted: round2(
      minutesToDisplay(adjustedTotalMinutes, input.displayUnit)
    ),

    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    warnings,
  };
}

export function formatResultSummary(
  result: TVSeriesDurationResult,
  url: string
): string {
  return [
    'TV Series Duration Calculator — Omega Calculators',
    `Episodes: ${result.totalEpisodes}`,
    `Runtime: ${result.formattedRuntime} (${result.totalHours} h)`,
    `Adjusted: ${result.adjustedFormatted} (saved ${result.timeSavedFormatted})`,
    `Progress: ${result.completedEpisodes}/${result.totalEpisodes} (${result.progressPercentage}%)`,
    `Remaining: ${result.remainingFormatted}`,
    `Finish date: ${result.estimatedFinishDate ?? 'n/a'}`,
    `Comparisons: ~${result.workday8hEquiv}× 8h workdays · ~${result.movie2hEquiv}× 2h movies`,
    result.modelNote,
    result.disclaimer,
    url,
  ].join('\n');
}
