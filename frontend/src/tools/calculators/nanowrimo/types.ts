/**
 * NaNoWriMo Calculator — writing goal / progress planner (not an official NaNo product).
 */

export type OnTrackStatus =
  | 'ahead'
  | 'on-track'
  | 'behind'
  | 'completed'
  | 'deadline-passed';

export const MODEL_NOTE =
  'Inclusive calendar writing days (start→end). “Today in…” is the last day whose progress is recorded—elapsed includes that day; days left are the remaining inclusive days after it. Educational planner only—not affiliated with any official NaNoWriMo organization.';

export const DISCLAIMER =
  'Planning aid for personal writing goals. Does not store manuscripts or sync with official challenge accounts.';

export const GUIDANCE_NOTE =
  'Set a word goal and date window, enter words written through your tracking date, then review progress, required pace, and estimated writing time at your words-per-minute rate.';

export interface NanoInput {
  goalOpen: boolean;
  progressOpen: boolean;
  trackOpen: boolean;
  timeOpen: boolean;
  goal: string;
  startDate: string;
  endDate: string;
  todayDate: string;
  currentWords: string;
  wordsPerMinute: string;
}

export interface NanoResult {
  goal: number;
  startDate: string;
  endDate: string;
  todayDate: string;
  currentWords: number;
  totalDays: number;
  elapsedDays: number;
  daysLeft: number;
  targetWordsPerDay: number;
  targetWordsPerDayDisplay: number;
  progressPercent: number;
  averagePerDay: number | null;
  projectedFinishIso: string | null;
  projectedFinishLabel: string;
  wordsLeft: number;
  requiredDailyWords: number | null;
  requiredDailyWordsDisplay: number | null;
  expectedWords: number;
  status: OnTrackStatus;
  statusLabel: string;
  wordsPerMinute: number;
  hoursRemaining: number;
  hoursRemainingLabel: string;
  dailyHours: number;
  dailyHoursLabel: string;
  totalWritingHours: number;
  totalWritingHoursLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type NanoFieldErrors = {
  form?: string;
  goal?: string;
  startDate?: string;
  endDate?: string;
  todayDate?: string;
  currentWords?: string;
  wordsPerMinute?: string;
};

export function localTodayIso(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Next (or current) November 1–30 writing window. */
export function defaultNanoWindow(now = new Date()): {
  start: string;
  end: string;
} {
  let y = now.getFullYear();
  const month = now.getMonth(); // 0–11
  const day = now.getDate();
  if (month > 10 || (month === 10 && day > 30)) {
    y += 1;
  }
  return { start: `${y}-11-01`, end: `${y}-11-30` };
}

export function createEmptyInput(now = new Date()): NanoInput {
  const window = defaultNanoWindow(now);
  return {
    goalOpen: true,
    progressOpen: true,
    trackOpen: true,
    timeOpen: true,
    goal: '50000',
    startDate: window.start,
    endDate: window.end,
    todayDate: localTodayIso(now),
    currentWords: '0',
    wordsPerMinute: '15',
  };
}

export function createBlankInput(now = new Date()): NanoInput {
  return createEmptyInput(now);
}
