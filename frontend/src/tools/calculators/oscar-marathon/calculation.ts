/**
 * Oscar Marathon Calculator — pure planning engine.
 */

import { getMovieById } from './catalog';
import {
  DINNER_BREAK_MINUTES,
  DISCLAIMER,
  LUNCH_BREAK_MINUTES,
  MODEL_NOTE,
  type DaySummary,
  type MealBreakMode,
  type OscarMarathonResult,
  type ScheduleMovieRow,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function formatRuntime(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) return '—';
  const m = Math.round(totalMinutes);
  const h = Math.floor(m / 60);
  const rem = m % 60;
  if (h === 0) return rem === 1 ? '1 minute' : `${rem} minutes`;
  if (rem === 0) return h === 1 ? '1 hour' : `${h} hours`;
  return `${h} hour${h === 1 ? '' : 's'} ${rem} minute${rem === 1 ? '' : 's'}`;
}

export function calculateTotalRuntime(ids: string[]): number {
  let sum = 0;
  for (const id of ids) {
    const m = getMovieById(id);
    if (m) sum += m.runtimeMinutes;
  }
  return sum;
}

/** Breaks between movies: max(0, n − 1) × breakMinutes when breaks enabled. */
export function calculateBreakDuration(
  movieCount: number,
  includeBreaks: boolean,
  breakMinutes: number,
): number {
  if (!includeBreaks || !(breakMinutes > 0) || movieCount < 2) return 0;
  return (movieCount - 1) * breakMinutes;
}

export function calculateMealBreakDuration(
  mode: MealBreakMode,
  viewingDays: number,
): number {
  if (mode === 'none' || !(viewingDays > 0)) return 0;
  const perDay =
    mode === 'lunch'
      ? LUNCH_BREAK_MINUTES
      : mode === 'dinner'
        ? DINNER_BREAK_MINUTES
        : LUNCH_BREAK_MINUTES + DINNER_BREAK_MINUTES;
  return perDay * viewingDays;
}

export function calculateTotalMarathonTime(
  movieMinutes: number,
  betweenBreakMinutes: number,
  mealMinutes: number,
): number {
  return movieMinutes + betweenBreakMinutes + mealMinutes;
}

export function calculateViewingDays(
  totalWithoutMeals: number,
  dailyWatchMinutes: number,
  mealMode: MealBreakMode,
): number {
  if (!(dailyWatchMinutes > 0) || !(totalWithoutMeals > 0)) return 0;
  // Meal time reduces effective watching capacity per day.
  const mealPerDay =
    mealMode === 'none'
      ? 0
      : mealMode === 'lunch'
        ? LUNCH_BREAK_MINUTES
        : mealMode === 'dinner'
          ? DINNER_BREAK_MINUTES
          : LUNCH_BREAK_MINUTES + DINNER_BREAK_MINUTES;
  const capacity = dailyWatchMinutes - mealPerDay;
  if (!(capacity > 0)) {
    // Fall back: meals don't fit — still estimate from raw daily watch.
    return Math.ceil(totalWithoutMeals / dailyWatchMinutes);
  }
  return Math.ceil(totalWithoutMeals / capacity);
}

function addMinutesToHhmm(hhmm: string, add: number): string {
  const m = /^(\d{2}):(\d{2})$/.exec(hhmm);
  if (!m) return '';
  let total = Number(m[1]) * 60 + Number(m[2]) + add;
  total = ((total % (24 * 60)) + 24 * 60) % (24 * 60);
  const h = Math.floor(total / 60);
  const min = total % 60;
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

function addDaysIso(iso: string, days: number): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return '';
  const utc = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const next = new Date(utc + days * 86400000);
  const y = next.getUTCFullYear();
  const mo = String(next.getUTCMonth() + 1).padStart(2, '0');
  const d = String(next.getUTCDate()).padStart(2, '0');
  return `${y}-${mo}-${d}`;
}

export function generateMarathonSchedule(args: {
  orderedIds: string[];
  includeBreaks: boolean;
  breakMinutes: number;
  mealBreaks: MealBreakMode;
  dailyWatchMinutes: number;
  startDate: string;
  startTime: string;
}): { days: DaySummary[]; schedule: ScheduleMovieRow[]; viewingDays: number } {
  const movies = args.orderedIds
    .map((id) => getMovieById(id))
    .filter((m): m is NonNullable<typeof m> => m != null);

  const mealPerDay =
    args.mealBreaks === 'none'
      ? 0
      : args.mealBreaks === 'lunch'
        ? LUNCH_BREAK_MINUTES
        : args.mealBreaks === 'dinner'
          ? DINNER_BREAK_MINUTES
          : LUNCH_BREAK_MINUTES + DINNER_BREAK_MINUTES;

  const capacity = Math.max(1, args.dailyWatchMinutes - mealPerDay);
  const schedule: ScheduleMovieRow[] = [];
  const dayBuckets: ScheduleMovieRow[][] = [];
  let dayIndex = 1;
  let used = 0;
  let cursorTime = args.startTime || '18:00';
  let dayRows: ScheduleMovieRow[] = [];

  const flushDay = () => {
    if (dayRows.length === 0) return;
    if (args.mealBreaks === 'lunch' || args.mealBreaks === 'both') {
      const start = cursorTime;
      const end = addMinutesToHhmm(start, LUNCH_BREAK_MINUTES);
      dayRows.push({
        dayIndex,
        title: 'Lunch break',
        movieId: '__meal_lunch__',
        runtimeMinutes: LUNCH_BREAK_MINUTES,
        kind: 'meal',
        startLabel: start,
        endLabel: end,
      });
      cursorTime = end || cursorTime;
    }
    if (args.mealBreaks === 'dinner' || args.mealBreaks === 'both') {
      const start = cursorTime;
      const end = addMinutesToHhmm(start, DINNER_BREAK_MINUTES);
      dayRows.push({
        dayIndex,
        title: 'Dinner break',
        movieId: '__meal_dinner__',
        runtimeMinutes: DINNER_BREAK_MINUTES,
        kind: 'meal',
        startLabel: start,
        endLabel: end,
      });
      cursorTime = end || cursorTime;
    }
    dayBuckets.push(dayRows);
    schedule.push(...dayRows);
    dayRows = [];
    dayIndex += 1;
    used = 0;
    cursorTime = args.startTime || '18:00';
  };

  for (let i = 0; i < movies.length; i++) {
    const movie = movies[i]!;
    if (used > 0 && used + movie.runtimeMinutes > capacity) {
      flushDay();
    }

    if (
      i > 0 &&
      args.includeBreaks &&
      args.breakMinutes > 0 &&
      dayRows.some((r) => r.kind === 'movie')
    ) {
      // Only insert between-movie break if previous item on this day was a movie
      const last = dayRows[dayRows.length - 1];
      if (last?.kind === 'movie') {
        if (used + args.breakMinutes + movie.runtimeMinutes > capacity) {
          flushDay();
        } else {
          const start = cursorTime;
          const end = addMinutesToHhmm(start, args.breakMinutes);
          dayRows.push({
            dayIndex,
            title: 'Break',
            movieId: '__break__',
            runtimeMinutes: args.breakMinutes,
            kind: 'break',
            startLabel: start,
            endLabel: end,
          });
          cursorTime = end || cursorTime;
          used += args.breakMinutes;
        }
      }
    }

    // Single movie longer than capacity: place alone on a day
    if (movie.runtimeMinutes > capacity && used > 0) {
      flushDay();
    }

    const start = cursorTime;
    const end = addMinutesToHhmm(start, movie.runtimeMinutes);
    dayRows.push({
      dayIndex,
      title: movie.title,
      movieId: movie.id,
      runtimeMinutes: movie.runtimeMinutes,
      kind: 'movie',
      startLabel: start,
      endLabel: end,
    });
    cursorTime = end || cursorTime;
    used += movie.runtimeMinutes;
  }

  flushDay();

  const days: DaySummary[] = dayBuckets.map((rows, idx) => {
    const movieMinutes = rows
      .filter((r) => r.kind === 'movie')
      .reduce((s, r) => s + r.runtimeMinutes, 0);
    const breakMinutes = rows
      .filter((r) => r.kind === 'break')
      .reduce((s, r) => s + r.runtimeMinutes, 0);
    const mealMinutes = rows
      .filter((r) => r.kind === 'meal')
      .reduce((s, r) => s + r.runtimeMinutes, 0);
    return {
      dayIndex: idx + 1,
      movies: rows,
      movieMinutes,
      breakMinutes,
      mealMinutes,
      totalMinutes: movieMinutes + breakMinutes + mealMinutes,
    };
  });

  return { days, schedule, viewingDays: days.length };
}

export function buildOscarMarathonResult(args: {
  selectedIds: string[];
  includeBreaks: boolean;
  breakMinutes: number;
  mealBreaks: MealBreakMode;
  dailyWatchMinutes: number;
  startDate: string;
  startTime: string;
}): OscarMarathonResult | null {
  if (args.selectedIds.length === 0) return null;
  if (!(args.dailyWatchMinutes > 0)) return null;

  const movieRuntimeMinutes = calculateTotalRuntime(args.selectedIds);
  const betweenBreakMinutes = calculateBreakDuration(
    args.selectedIds.length,
    args.includeBreaks,
    args.breakMinutes,
  );
  const totalWithoutMeals = movieRuntimeMinutes + betweenBreakMinutes;
  const viewingDays = calculateViewingDays(
    totalWithoutMeals,
    args.dailyWatchMinutes,
    args.mealBreaks,
  );
  const mealBreakMinutes = calculateMealBreakDuration(
    args.mealBreaks,
    viewingDays,
  );
  const totalMarathonMinutes = calculateTotalMarathonTime(
    movieRuntimeMinutes,
    betweenBreakMinutes,
    mealBreakMinutes,
  );

  const packed = generateMarathonSchedule({
    orderedIds: args.selectedIds,
    includeBreaks: args.includeBreaks,
    breakMinutes: args.breakMinutes,
    mealBreaks: args.mealBreaks,
    dailyWatchMinutes: args.dailyWatchMinutes,
    startDate: args.startDate,
    startTime: args.startTime,
  });

  let completionDate: string | null = null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(args.startDate) && packed.viewingDays > 0) {
    completionDate = addDaysIso(args.startDate, packed.viewingDays - 1);
  }

  const movieTitles = args.selectedIds
    .map((id) => getMovieById(id)?.title)
    .filter((t): t is string => Boolean(t));

  return {
    selectedCount: args.selectedIds.length,
    movieRuntimeMinutes,
    betweenBreakMinutes,
    mealBreakMinutes,
    totalMarathonMinutes,
    dailyWatchMinutes: args.dailyWatchMinutes,
    viewingDays: packed.viewingDays,
    completionDate,
    days: packed.days,
    schedule: packed.schedule,
    movieTitles,
    summaryText: `Oscar marathon: ${args.selectedIds.length} films · ${formatRuntime(totalMarathonMinutes)} · ~${packed.viewingDays} day(s)`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: OscarMarathonResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Movies: ${result.movieTitles.join(', ')}`,
    `Runtime ${formatRuntime(result.movieRuntimeMinutes)} · Breaks ${formatRuntime(result.betweenBreakMinutes)} · Meals ${formatRuntime(result.mealBreakMinutes)}`,
    pageUrl,
  ].join('\n');
}
