/**
 * Pure LOTR reading / movie marathon planner engine.
 */

import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import {
  BOOK_CATALOG,
  DISCLAIMER,
  MAIN_STORY_ORDER,
  MODEL_NOTE,
  MOVIE_CATALOG,
  PUBLICATION_ORDER,
  SPEED_PRESET_PPM,
  type BookBreakdownRow,
  type CalcMode,
  type DailyUnit,
  type LordOfTheRingsResult,
  type MovieBreakdownRow,
  type MovieEdition,
  type ReadingOrderPreset,
  type ReadingSpeedPreset,
  type ScheduleMode,
  type SpeedUnit,
} from './types';

export function roundN(n: number, digits = 4): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function toMinutes(value: number, unit: DailyUnit): number {
  if (!Number.isFinite(value)) return NaN;
  return unit === 'hours' ? value * 60 : value;
}

export function pagesPerMinute(
  preset: ReadingSpeedPreset,
  customSpeed: number,
  unit: SpeedUnit
): number {
  if (preset !== 'custom') return SPEED_PRESET_PPM[preset];
  if (!(customSpeed > 0)) return NaN;
  return unit === 'pph' ? customSpeed / 60 : customSpeed;
}

export function resolveBookOrder(
  selected: string[],
  preset: ReadingOrderPreset,
  customOrder: string[]
): string[] {
  const set = new Set(selected);
  if (preset === 'custom') {
    const ordered = customOrder.filter((id) => set.has(id));
    for (const id of selected) {
      if (!ordered.includes(id)) ordered.push(id);
    }
    return ordered;
  }
  const base: string[] =
    preset === 'main-story' ? [...MAIN_STORY_ORDER] : [...PUBLICATION_ORDER];
  const ordered: string[] = base.filter((id) => set.has(id));
  for (const id of selected) {
    if (!ordered.includes(id)) ordered.push(id);
  }
  return ordered;
}

export function weekdayIndex(isoDate: string): number {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!m) return -1;
  const utc = new Date(
    Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))
  );
  return utc.getUTCDay(); // 0=Sun
}

/**
 * Count calendar days until `sessions` eligible weekday sessions occur,
 * including the start date as session 1 when eligible.
 * Returns null if no weekdays enabled or sessions invalid.
 */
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

export function calculateReading(args: {
  selectedBooks: string[];
  bookPages: Record<string, number>;
  order: string[];
  pagesPerMinute: number;
  dailyReadingMinutes: number;
  startDate: string;
  weekdays: boolean[];
}): {
  totalPages: number;
  totalReadingMinutes: number;
  requiredReadingDays: number | null;
  readingCompletionDate: string | null;
  avgDaysPerBook: number | null;
  bookRows: BookBreakdownRow[];
  warnings: string[];
} {
  const warnings: string[] = [];
  const bookRows: BookBreakdownRow[] = [];
  let totalPages = 0;

  args.order.forEach((id, idx) => {
    const def = BOOK_CATALOG.find((b) => b.id === id);
    if (!def) return;
    const pages = args.bookPages[id];
    if (!(pages > 0)) return;
    totalPages += pages;
    const readingMinutes =
      args.pagesPerMinute > 0 ? pages / args.pagesPerMinute : NaN;
    bookRows.push({
      id,
      title: def.title,
      pages,
      readingMinutes: roundN(readingMinutes, 2),
      orderIndex: idx + 1,
    });
  });

  if (totalPages <= 0) {
    return {
      totalPages: 0,
      totalReadingMinutes: 0,
      requiredReadingDays: null,
      readingCompletionDate: null,
      avgDaysPerBook: null,
      bookRows: [],
      warnings: ['Select at least one book with a positive page count.'],
    };
  }

  if (!(args.pagesPerMinute > 0)) {
    warnings.push('Reading speed must be greater than zero.');
    return {
      totalPages,
      totalReadingMinutes: 0,
      requiredReadingDays: null,
      readingCompletionDate: null,
      avgDaysPerBook: null,
      bookRows,
      warnings,
    };
  }

  const totalReadingMinutes = totalPages / args.pagesPerMinute;
  let requiredReadingDays: number | null = null;
  let readingCompletionDate: string | null = null;
  let avgDaysPerBook: number | null = null;

  if (!(args.dailyReadingMinutes > 0)) {
    warnings.push(
      'Daily reading time must be greater than zero to estimate a completion date.'
    );
  } else {
    requiredReadingDays = Math.ceil(
      totalReadingMinutes / args.dailyReadingMinutes
    );
    const done = completionAfterSessions(
      args.startDate,
      requiredReadingDays,
      args.weekdays
    );
    if (done) {
      readingCompletionDate = done.completionDate;
    } else {
      warnings.push('Could not schedule reading days with the selected weekdays.');
    }
    avgDaysPerBook =
      bookRows.length > 0 ? requiredReadingDays / bookRows.length : null;
  }

  return {
    totalPages,
    totalReadingMinutes: roundN(totalReadingMinutes, 2),
    requiredReadingDays,
    readingCompletionDate,
    avgDaysPerBook:
      avgDaysPerBook == null ? null : roundN(avgDaysPerBook, 2),
    bookRows,
    warnings,
  };
}

/**
 * Break policy: one break after each movie except the last,
 * when breakAfterEachMovie is true. Otherwise zero automatic breaks.
 */
export function calculateMovies(args: {
  selectedMovies: string[];
  edition: MovieEdition;
  runtimes: Record<string, number>;
  breakMinutes: number;
  breakAfterEachMovie: boolean;
  dailyWatchingMinutes: number;
  startDate: string;
  startTime: string;
  weekdays: boolean[];
}): {
  totalRuntimeMinutes: number;
  totalBreakMinutes: number;
  totalMarathonMinutes: number;
  requiredWatchingDays: number | null;
  movieCompletionDate: string | null;
  movieCompletionDateTime: string | null;
  movieRows: MovieBreakdownRow[];
  warnings: string[];
} {
  const warnings: string[] = [];
  const movieRows: MovieBreakdownRow[] = [];
  let totalRuntimeMinutes = 0;

  for (const id of args.selectedMovies) {
    const def = MOVIE_CATALOG.find((m) => m.id === id);
    if (!def) continue;
    const runtime = args.runtimes[id];
    if (!(runtime > 0)) continue;
    totalRuntimeMinutes += runtime;
    movieRows.push({
      id,
      title: def.title,
      runtimeMinutes: runtime,
      edition: args.edition,
    });
  }

  if (movieRows.length === 0) {
    return {
      totalRuntimeMinutes: 0,
      totalBreakMinutes: 0,
      totalMarathonMinutes: 0,
      requiredWatchingDays: null,
      movieCompletionDate: null,
      movieCompletionDateTime: null,
      movieRows: [],
      warnings: ['Select at least one movie with a positive runtime.'],
    };
  }

  const breakCount = args.breakAfterEachMovie
    ? Math.max(0, movieRows.length - 1)
    : 0;
  const breakMin = Math.max(0, args.breakMinutes);
  const totalBreakMinutes = breakCount * breakMin;
  const totalMarathonMinutes = totalRuntimeMinutes + totalBreakMinutes;

  let requiredWatchingDays: number | null = null;
  let movieCompletionDate: string | null = null;
  let movieCompletionDateTime: string | null = null;

  if (!(args.dailyWatchingMinutes > 0)) {
    warnings.push(
      'Daily watching availability must be greater than zero for a multi-day schedule. Single-block marathon duration is still shown.'
    );
    // Same-day marathon ending time if start date/time valid
    if (/^\d{4}-\d{2}-\d{2}$/.test(args.startDate) && /^\d{2}:\d{2}$/.test(args.startTime)) {
      movieCompletionDate = args.startDate;
      movieCompletionDateTime = addMinutesToDateTime(
        args.startDate,
        args.startTime,
        totalMarathonMinutes
      );
    }
  } else {
    requiredWatchingDays = Math.ceil(
      totalMarathonMinutes / args.dailyWatchingMinutes
    );
    const done = completionAfterSessions(
      args.startDate,
      requiredWatchingDays,
      args.weekdays
    );
    if (done) {
      movieCompletionDate = done.completionDate;
      const lastDayMinutes =
        totalMarathonMinutes -
        (requiredWatchingDays - 1) * args.dailyWatchingMinutes;
      movieCompletionDateTime = addMinutesToDateTime(
        done.completionDate,
        args.startTime,
        Math.max(0, lastDayMinutes)
      );
    } else {
      warnings.push(
        'Could not schedule watching days with the selected weekdays.'
      );
    }
  }

  return {
    totalRuntimeMinutes: roundN(totalRuntimeMinutes, 2),
    totalBreakMinutes: roundN(totalBreakMinutes, 2),
    totalMarathonMinutes: roundN(totalMarathonMinutes, 2),
    requiredWatchingDays,
    movieCompletionDate,
    movieCompletionDateTime,
    movieRows,
    warnings,
  };
}

export function addMinutesToDateTime(
  isoDate: string,
  hhmm: string,
  addMinutes: number
): string {
  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  const tm = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!dm || !tm) return '';
  const utc = Date.UTC(
    Number(dm[1]),
    Number(dm[2]) - 1,
    Number(dm[3]),
    Number(tm[1]),
    Number(tm[2]),
    0
  );
  const end = new Date(utc + addMinutes * 60_000);
  const y = String(end.getUTCFullYear()).padStart(4, '0');
  const mo = String(end.getUTCMonth() + 1).padStart(2, '0');
  const d = String(end.getUTCDate()).padStart(2, '0');
  const h = String(end.getUTCHours()).padStart(2, '0');
  const mi = String(end.getUTCMinutes()).padStart(2, '0');
  return `${y}-${mo}-${d} ${h}:${mi} UTC`;
}

export function calculateCombined(args: {
  scheduleMode: ScheduleMode;
  reading: {
    totalReadingMinutes: number;
    requiredReadingDays: number | null;
    readingCompletionDate: string | null;
  };
  movies: {
    totalMarathonMinutes: number;
    requiredWatchingDays: number | null;
    movieCompletionDate: string | null;
  };
  startDate: string;
  readingWeekdays: boolean[];
  watchingWeekdays: boolean[];
  dailyReadingMinutes: number;
  dailyWatchingMinutes: number;
}): {
  combinedActivityMinutes: number;
  overallCompletionDate: string | null;
  totalScheduledDays: number | null;
  scheduleNote: string;
  warnings: string[];
} {
  const warnings: string[] = [];
  const combinedActivityMinutes =
    args.reading.totalReadingMinutes + args.movies.totalMarathonMinutes;

  if (args.scheduleMode === 'sequential') {
    // Finish reading first; watching may start the next calendar day after reading completes.
    const note =
      'Sequential: finish all reading sessions first, then start watching on the next calendar day after the reading completion date (same-day handoff not assumed).';
    if (
      !args.reading.readingCompletionDate ||
      args.reading.requiredReadingDays == null
    ) {
      return {
        combinedActivityMinutes: roundN(combinedActivityMinutes, 2),
        overallCompletionDate: args.movies.movieCompletionDate,
        totalScheduledDays: null,
        scheduleNote: note,
        warnings: [
          ...warnings,
          'Sequential schedule needs a valid reading completion date.',
        ],
      };
    }
    const watchStart = addDaysToIsoDate(args.reading.readingCompletionDate, 1);
    const watchDays = args.movies.requiredWatchingDays;
    if (watchDays == null || !(watchDays > 0)) {
      return {
        combinedActivityMinutes: roundN(combinedActivityMinutes, 2),
        overallCompletionDate: args.reading.readingCompletionDate,
        totalScheduledDays: args.reading.requiredReadingDays,
        scheduleNote: note,
        warnings: [
          ...warnings,
          'Sequential schedule needs a valid watching day count.',
        ],
      };
    }
    const done = completionAfterSessions(
      watchStart,
      watchDays,
      args.watchingWeekdays
    );
    const totalCal =
      args.reading.requiredReadingDays != null && done
        ? // approximate: calendar span from start to overall end
          null
        : null;
    let totalScheduledDays: number | null = null;
    if (done && /^\d{4}-\d{2}-\d{2}$/.test(args.startDate)) {
      // count calendar days from overall start to completion inclusive
      let c = args.startDate;
      let n = 1;
      const guard = 5000;
      for (let i = 0; i < guard && c !== done.completionDate; i++) {
        c = addDaysToIsoDate(c, 1);
        n += 1;
      }
      totalScheduledDays = c === done.completionDate ? n : null;
    }
    void totalCal;
    return {
      combinedActivityMinutes: roundN(combinedActivityMinutes, 2),
      overallCompletionDate: done?.completionDate ?? null,
      totalScheduledDays,
      scheduleNote: note,
      warnings,
    };
  }

  if (args.scheduleMode === 'parallel') {
    // Same days: each eligible day does both reading and watching quotas.
    // Days needed = max(readingDays, watchingDays) on the intersection of weekdays.
    const note =
      'Parallel: on each eligible weekday you do both the daily reading quota and daily watching quota. Calendar days = max(required reading days, required watching days) on shared weekdays.';
    const rDays = args.reading.requiredReadingDays;
    const wDays = args.movies.requiredWatchingDays;
    if (rDays == null || wDays == null) {
      return {
        combinedActivityMinutes: roundN(combinedActivityMinutes, 2),
        overallCompletionDate: null,
        totalScheduledDays: null,
        scheduleNote: note,
        warnings: [
          ...warnings,
          'Parallel schedule needs both reading and watching day counts.',
        ],
      };
    }
    const shared = args.readingWeekdays.map(
      (r, i) => r && args.watchingWeekdays[i]
    );
    const sessions = Math.max(rDays, wDays);
    const done = completionAfterSessions(args.startDate, sessions, shared);
    return {
      combinedActivityMinutes: roundN(combinedActivityMinutes, 2),
      overallCompletionDate: done?.completionDate ?? null,
      totalScheduledDays: sessions,
      scheduleNote: note,
      warnings: done
        ? warnings
        : [
            ...warnings,
            'No shared weekdays for parallel reading and watching.',
          ],
    };
  }

  // Custom: reading and watching on their own weekday masks from the same start;
  // overall completion is the later of the two completion dates.
  const note =
    'Custom: reading and watching use their own weekday selections from the same start date; overall completion is the later of the two end dates.';
  const rEnd = args.reading.readingCompletionDate;
  const wEnd = args.movies.movieCompletionDate;
  let overall: string | null = null;
  if (rEnd && wEnd) {
    overall = rEnd >= wEnd ? rEnd : wEnd;
  } else {
    overall = rEnd ?? wEnd;
  }
  return {
    combinedActivityMinutes: roundN(combinedActivityMinutes, 2),
    overallCompletionDate: overall,
    totalScheduledDays:
      args.reading.requiredReadingDays != null &&
      args.movies.requiredWatchingDays != null
        ? Math.max(
            args.reading.requiredReadingDays,
            args.movies.requiredWatchingDays
          )
        : null,
    scheduleNote: note,
    warnings,
  };
}

export function formatMinutes(total: number): string {
  if (!Number.isFinite(total)) return '—';
  const m = Math.round(total);
  const h = Math.floor(m / 60);
  const rem = m % 60;
  if (h <= 0) return `${rem} min`;
  if (rem === 0) return `${h} h`;
  return `${h} h ${rem} min`;
}

export function calculateLordOfTheRings(args: {
  mode: CalcMode;
  selectedBooks: string[];
  bookPages: Record<string, number>;
  order: string[];
  pagesPerMinute: number;
  dailyReadingMinutes: number;
  readingStartDate: string;
  readingWeekdays: boolean[];
  selectedMovies: string[];
  edition: MovieEdition;
  movieRuntimes: Record<string, number>;
  breakMinutes: number;
  breakAfterEachMovie: boolean;
  dailyWatchingMinutes: number;
  movieStartDate: string;
  movieStartTime: string;
  watchingWeekdays: boolean[];
  scheduleMode: ScheduleMode;
  bothStartDate: string;
}): LordOfTheRingsResult {
  const warnings: string[] = [];
  const includeBooks = args.mode === 'books' || args.mode === 'both';
  const includeMovies = args.mode === 'movies' || args.mode === 'both';

  const reading = includeBooks
    ? calculateReading({
        selectedBooks: args.selectedBooks,
        bookPages: args.bookPages,
        order: args.order,
        pagesPerMinute: args.pagesPerMinute,
        dailyReadingMinutes: args.dailyReadingMinutes,
        startDate:
          args.mode === 'both' ? args.bothStartDate : args.readingStartDate,
        weekdays: args.readingWeekdays,
      })
    : {
        totalPages: 0,
        totalReadingMinutes: 0,
        requiredReadingDays: null,
        readingCompletionDate: null,
        avgDaysPerBook: null,
        bookRows: [] as BookBreakdownRow[],
        warnings: [] as string[],
      };

  const movies = includeMovies
    ? calculateMovies({
        selectedMovies: args.selectedMovies,
        edition: args.edition,
        runtimes: args.movieRuntimes,
        breakMinutes: args.breakMinutes,
        breakAfterEachMovie: args.breakAfterEachMovie,
        dailyWatchingMinutes: args.dailyWatchingMinutes,
        startDate:
          args.mode === 'both' ? args.bothStartDate : args.movieStartDate,
        startTime: args.movieStartTime,
        weekdays: args.watchingWeekdays,
      })
    : {
        totalRuntimeMinutes: 0,
        totalBreakMinutes: 0,
        totalMarathonMinutes: 0,
        requiredWatchingDays: null,
        movieCompletionDate: null,
        movieCompletionDateTime: null,
        movieRows: [] as MovieBreakdownRow[],
        warnings: [] as string[],
      };

  warnings.push(...reading.warnings, ...movies.warnings);

  let combined = {
    combinedActivityMinutes:
      reading.totalReadingMinutes + movies.totalMarathonMinutes,
    overallCompletionDate: null as string | null,
    totalScheduledDays: null as number | null,
    scheduleNote: '',
  };

  if (args.mode === 'both') {
    const c = calculateCombined({
      scheduleMode: args.scheduleMode,
      reading: {
        totalReadingMinutes: reading.totalReadingMinutes,
        requiredReadingDays: reading.requiredReadingDays,
        readingCompletionDate: reading.readingCompletionDate,
      },
      movies: {
        totalMarathonMinutes: movies.totalMarathonMinutes,
        requiredWatchingDays: movies.requiredWatchingDays,
        movieCompletionDate: movies.movieCompletionDate,
      },
      startDate: args.bothStartDate,
      readingWeekdays: args.readingWeekdays,
      watchingWeekdays: args.watchingWeekdays,
      dailyReadingMinutes: args.dailyReadingMinutes,
      dailyWatchingMinutes: args.dailyWatchingMinutes,
    });
    warnings.push(...c.warnings);
    combined = c;
  } else if (args.mode === 'books') {
    combined = {
      combinedActivityMinutes: reading.totalReadingMinutes,
      overallCompletionDate: reading.readingCompletionDate,
      totalScheduledDays: reading.requiredReadingDays,
      scheduleNote: 'Books-only mode.',
    };
  } else {
    combined = {
      combinedActivityMinutes: movies.totalMarathonMinutes,
      overallCompletionDate: movies.movieCompletionDate,
      totalScheduledDays: movies.requiredWatchingDays,
      scheduleNote: 'Movies-only mode.',
    };
  }

  return {
    mode: args.mode,
    bookCount: reading.bookRows.length,
    totalPages: reading.totalPages,
    pagesPerMinute: roundN(args.pagesPerMinute, 4),
    totalReadingMinutes: reading.totalReadingMinutes,
    dailyReadingMinutes: roundN(args.dailyReadingMinutes, 2),
    requiredReadingDays: reading.requiredReadingDays,
    readingCompletionDate: reading.readingCompletionDate,
    avgDaysPerBook: reading.avgDaysPerBook,
    bookRows: reading.bookRows,
    movieCount: movies.movieRows.length,
    totalRuntimeMinutes: movies.totalRuntimeMinutes,
    totalBreakMinutes: movies.totalBreakMinutes,
    totalMarathonMinutes: movies.totalMarathonMinutes,
    dailyWatchingMinutes: roundN(args.dailyWatchingMinutes, 2),
    requiredWatchingDays: movies.requiredWatchingDays,
    movieCompletionDate: movies.movieCompletionDate,
    movieCompletionDateTime: movies.movieCompletionDateTime,
    movieRows: movies.movieRows,
    combinedActivityMinutes: roundN(combined.combinedActivityMinutes, 2),
    overallCompletionDate: combined.overallCompletionDate,
    totalScheduledDays: combined.totalScheduledDays,
    scheduleNote: combined.scheduleNote,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    warnings,
  };
}

export function formatResultSummary(
  result: LordOfTheRingsResult,
  pageUrl: string
): string {
  const lines = [
    'The Lord of the Rings Calculator',
    'Omega Calculators',
    '',
    `Mode: ${result.mode}`,
  ];
  if (result.mode !== 'movies') {
    lines.push(
      `Books: ${result.bookCount}`,
      `Total pages: ${result.totalPages}`,
      `Reading time: ${formatMinutes(result.totalReadingMinutes)}`,
      `Reading days: ${result.requiredReadingDays ?? '—'}`,
      `Reading completion: ${result.readingCompletionDate ?? '—'}`
    );
  }
  if (result.mode !== 'books') {
    lines.push(
      `Movies: ${result.movieCount}`,
      `Runtime: ${formatMinutes(result.totalRuntimeMinutes)}`,
      `Breaks: ${formatMinutes(result.totalBreakMinutes)}`,
      `Marathon: ${formatMinutes(result.totalMarathonMinutes)}`,
      `Watching completion: ${result.movieCompletionDate ?? '—'}`
    );
  }
  lines.push(
    `Combined activity: ${formatMinutes(result.combinedActivityMinutes)}`,
    `Overall completion: ${result.overallCompletionDate ?? '—'}`,
    '',
    result.scheduleNote,
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl
  );
  return lines.join('\n');
}
