import {
  formatLongDate,
  parseDateOnly,
  isValidDate,
} from '../age/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type NanoResult,
  type OnTrackStatus,
} from './types';

export { isValidDate, parseDateOnly, formatLongDate };

function utcDayIndex(iso: string): number {
  const p = parseDateOnly(iso);
  if (!p) throw new Error('Invalid date');
  return Math.floor(Date.UTC(p.year, p.month - 1, p.day) / 86_400_000);
}

/** Inclusive calendar days from start through end (UTC date-only). */
export function calculateTotalDays(startIso: string, endIso: string): number {
  return utcDayIndex(endIso) - utcDayIndex(startIso) + 1;
}

/**
 * Elapsed writing days through the tracking date (inclusive), clamped to the
 * writing window. Before start → 0; after end → totalDays.
 */
export function calculateElapsedDays(
  startIso: string,
  endIso: string,
  todayIso: string
): number {
  const total = calculateTotalDays(startIso, endIso);
  const start = utcDayIndex(startIso);
  const end = utcDayIndex(endIso);
  const today = utcDayIndex(todayIso);
  if (today < start) return 0;
  if (today > end) return total;
  return today - start + 1;
}

export function calculateDaysLeft(
  totalDays: number,
  elapsedDays: number
): number {
  return Math.max(0, totalDays - elapsedDays);
}

export function calculateTargetWordsPerDay(
  goal: number,
  totalDays: number
): number {
  if (!(totalDays > 0)) throw new Error('No writing days');
  return goal / totalDays;
}

export function calculateWordsRemaining(
  goal: number,
  current: number
): number {
  return Math.max(0, goal - current);
}

export function calculateProgressPercentage(
  current: number,
  goal: number
): number {
  if (!(goal > 0)) throw new Error('Invalid goal');
  return (current / goal) * 100;
}

export function calculateAverageWordsPerDay(
  current: number,
  elapsedDays: number
): number | null {
  if (elapsedDays <= 0) return null;
  return current / elapsedDays;
}

export function calculateExpectedWordCount(
  goal: number,
  elapsedDays: number,
  totalDays: number
): number {
  if (!(totalDays > 0)) return 0;
  return goal * (elapsedDays / totalDays);
}

export function calculateOnTrackStatus(params: {
  current: number;
  goal: number;
  expected: number;
  daysLeft: number;
}): OnTrackStatus {
  const { current, goal, expected, daysLeft } = params;
  if (current >= goal) return 'completed';
  if (daysLeft === 0) return 'deadline-passed';
  const band = Math.max(100, goal * 0.02);
  const diff = current - expected;
  if (diff > band) return 'ahead';
  if (diff < -band) return 'behind';
  return 'on-track';
}

export function statusLabel(status: OnTrackStatus): string {
  switch (status) {
    case 'ahead':
      return 'Ahead of schedule';
    case 'on-track':
      return 'On track';
    case 'behind':
      return 'Behind schedule';
    case 'completed':
      return 'Goal completed';
    case 'deadline-passed':
      return 'Deadline passed';
  }
}

export function calculateRequiredWordsPerDay(
  wordsLeft: number,
  daysLeft: number
): number | null {
  if (daysLeft <= 0) return wordsLeft > 0 ? null : 0;
  return wordsLeft / daysLeft;
}

export function addCalendarDays(iso: string, days: number): string {
  const p = parseDateOnly(iso);
  if (!p) throw new Error('Invalid date');
  const dt = new Date(Date.UTC(p.year, p.month - 1, p.day + days));
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const d = String(dt.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function calculateProjectedFinishDate(
  todayIso: string,
  wordsLeft: number,
  averagePerDay: number | null
): { iso: string | null; label: string } {
  if (wordsLeft <= 0) {
    return { iso: todayIso, label: 'Goal completed!' };
  }
  if (averagePerDay == null || !(averagePerDay > 0)) {
    return {
      iso: null,
      label: 'Need a positive average writing pace to project a finish date.',
    };
  }
  const daysRequired = Math.ceil(wordsLeft / averagePerDay);
  const iso = addCalendarDays(todayIso, daysRequired);
  return { iso, label: formatLongDate(iso) };
}

export function formatDuration(hours: number): string {
  if (!Number.isFinite(hours) || hours <= 0) return '0 minutes';
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} minute${m === 1 ? '' : 's'}`;
  if (m === 0) return `${h} hour${h === 1 ? '' : 's'}`;
  return `${h} hour${h === 1 ? '' : 's'} ${m} minute${m === 1 ? '' : 's'}`;
}

export function calculateHoursRemaining(
  wordsLeft: number,
  wpm: number
): number {
  if (!(wpm > 0)) throw new Error('Invalid WPM');
  return wordsLeft / (wpm * 60);
}

export function calculateDailyWritingTime(
  requiredDaily: number,
  wpm: number
): number {
  if (!(wpm > 0)) throw new Error('Invalid WPM');
  return requiredDaily / (wpm * 60);
}

export function calculateTotalWritingTime(goal: number, wpm: number): number {
  if (!(wpm > 0)) throw new Error('Invalid WPM');
  return goal / (wpm * 60);
}

export function generateNanoResult(params: {
  goal: number;
  startDate: string;
  endDate: string;
  todayDate: string;
  currentWords: number;
  wordsPerMinute: number;
}): NanoResult {
  const {
    goal,
    startDate,
    endDate,
    todayDate,
    currentWords,
    wordsPerMinute,
  } = params;

  const totalDays = calculateTotalDays(startDate, endDate);
  if (!(totalDays > 0)) throw new Error('Invalid writing period');

  const elapsedDays = calculateElapsedDays(startDate, endDate, todayDate);
  const daysLeft = calculateDaysLeft(totalDays, elapsedDays);
  const targetWordsPerDay = calculateTargetWordsPerDay(goal, totalDays);
  const wordsLeft = calculateWordsRemaining(goal, currentWords);
  const progressPercent = calculateProgressPercentage(currentWords, goal);
  const averagePerDay = calculateAverageWordsPerDay(
    currentWords,
    elapsedDays
  );
  const expectedWords = calculateExpectedWordCount(
    goal,
    elapsedDays,
    totalDays
  );
  const status = calculateOnTrackStatus({
    current: currentWords,
    goal,
    expected: expectedWords,
    daysLeft,
  });
  const requiredDailyWords = calculateRequiredWordsPerDay(wordsLeft, daysLeft);
  const projected = calculateProjectedFinishDate(
    todayDate,
    wordsLeft,
    averagePerDay
  );

  const hoursRemaining = calculateHoursRemaining(wordsLeft, wordsPerMinute);
  const dailyHours =
    requiredDailyWords != null && requiredDailyWords > 0
      ? calculateDailyWritingTime(requiredDailyWords, wordsPerMinute)
      : 0;
  const totalWritingHours = calculateTotalWritingTime(goal, wordsPerMinute);

  return {
    goal,
    startDate,
    endDate,
    todayDate,
    currentWords,
    totalDays,
    elapsedDays,
    daysLeft,
    targetWordsPerDay,
    targetWordsPerDayDisplay: Math.ceil(targetWordsPerDay),
    progressPercent,
    averagePerDay,
    projectedFinishIso: projected.iso,
    projectedFinishLabel: projected.label,
    wordsLeft,
    requiredDailyWords,
    requiredDailyWordsDisplay:
      requiredDailyWords == null
        ? null
        : Math.ceil(requiredDailyWords),
    expectedWords,
    status,
    statusLabel: statusLabel(status),
    wordsPerMinute,
    hoursRemaining,
    hoursRemainingLabel: formatDuration(hoursRemaining),
    dailyHours,
    dailyHoursLabel: formatDuration(dailyHours),
    totalWritingHours,
    totalWritingHoursLabel: formatDuration(totalWritingHours),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: NanoResult,
  pageUrl: string
): string {
  return [
    'NaNoWriMo Calculator',
    `Goal: ${result.goal.toLocaleString('en-US')} words`,
    `Period: ${result.startDate} → ${result.endDate} (${result.totalDays} days)`,
    `Through: ${result.todayDate}`,
    `Current: ${result.currentWords.toLocaleString('en-US')} (${result.progressPercent.toFixed(1)}%)`,
    `Average/day: ${result.averagePerDay == null ? 'n/a' : result.averagePerDay.toFixed(1)}`,
    `Projected finish: ${result.projectedFinishLabel}`,
    `Days left: ${result.daysLeft}`,
    `Words left: ${result.wordsLeft.toLocaleString('en-US')}`,
    `Required/day: ${result.requiredDailyWordsDisplay ?? 'n/a'}`,
    `Status: ${result.statusLabel}`,
    `WPM: ${result.wordsPerMinute}`,
    `Time remaining: ${result.hoursRemainingLabel}`,
    `Daily dedication: ${result.dailyHoursLabel}`,
    `Total writing time: ${result.totalWritingHoursLabel}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
