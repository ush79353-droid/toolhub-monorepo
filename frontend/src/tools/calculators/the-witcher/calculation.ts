import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import {
  CHRONOLOGICAL_ORDER_IDS,
  DISCLAIMER,
  MAIN_SAGA_IDS,
  MODEL_NOTE,
  PUBLICATION_ORDER_IDS,
  SHORT_STORY_IDS,
  SPEED_MINUTES_PER_PAGE,
  WITCHER_BOOKS,
  type BookScheduleRow,
  type DailyUnit,
  type ReadingOrder,
  type ReadingSpeed,
  type WitcherCalculatorResult,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function toMinutes(value: number, unit: DailyUnit): number {
  if (!Number.isFinite(value) || value < 0) throw new Error('Invalid duration');
  return unit === 'hours' ? value * 60 : value;
}

export function minutesPerPageForSpeed(
  speed: ReadingSpeed,
  customMinutesPerPage: number
): number {
  if (speed !== 'custom') return SPEED_MINUTES_PER_PAGE[speed];
  if (!(customMinutesPerPage > 0)) throw new Error('Invalid custom speed');
  return customMinutesPerPage;
}

export function calculateBookReadingTime(
  pages: number,
  minutesPerPage: number
): number {
  if (
    !Number.isFinite(pages) ||
    pages < 0 ||
    !Number.isFinite(minutesPerPage) ||
    minutesPerPage <= 0
  ) {
    throw new Error('Invalid book reading inputs');
  }
  return pages * minutesPerPage;
}

export function calculateTotalPages(pages: number[]): number {
  return pages.reduce((s, n) => {
    if (!Number.isFinite(n) || n < 0) throw new Error('Invalid pages');
    return s + n;
  }, 0);
}

export function getPublicationOrder(): string[] {
  return [...PUBLICATION_ORDER_IDS];
}

export function getChronologicalOrder(): string[] {
  return [...CHRONOLOGICAL_ORDER_IDS];
}

export function resolveBookOrder(
  selected: string[],
  order: ReadingOrder,
  customOrder: string[]
): string[] {
  const set = new Set(selected);
  let base: string[];
  switch (order) {
    case 'publication':
      base = getPublicationOrder();
      break;
    case 'chronological':
      base = getChronologicalOrder();
      break;
    case 'short-stories':
      base = [...SHORT_STORY_IDS];
      break;
    case 'main-saga':
      base = [...MAIN_SAGA_IDS];
      break;
    case 'custom':
      base = customOrder;
      break;
  }
  const ordered = base.filter((id) => set.has(id));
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
  return utc.getUTCDay();
}

/**
 * Advance through eligible weekday sessions (start date counts as day 1 if eligible).
 * Optional breakDays are inserted as non-reading calendar days after the first session
 * begins (spread once at the end of the plan to avoid double-counting with weekday filters).
 */
export function completionAfterSessions(
  startIso: string,
  sessions: number,
  weekdays: boolean[],
  breakDays = 0
): { completionDate: string; calendarDays: number } | null {
  if (!(sessions > 0) || !Number.isFinite(sessions)) return null;
  if (!weekdays.some(Boolean)) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startIso)) return null;
  if (!Number.isFinite(breakDays) || breakDays < 0) return null;

  let remaining = Math.ceil(sessions);
  let cursor = startIso;
  let calendarDays = 0;
  const maxGuard = remaining * 14 + Math.ceil(breakDays) + 400;

  for (let i = 0; i < maxGuard && remaining > 0; i++) {
    const wd = weekdayIndex(cursor);
    if (wd >= 0 && weekdays[wd]) {
      remaining -= 1;
      if (remaining === 0) {
        let finish = cursor;
        const breaks = Math.ceil(breakDays);
        if (breaks > 0) {
          finish = addDaysToIsoDate(finish, breaks);
          calendarDays += breaks;
        }
        return { completionDate: finish, calendarDays: calendarDays + 1 };
      }
    }
    cursor = addDaysToIsoDate(cursor, 1);
    calendarDays += 1;
  }
  return null;
}

export function calculateReadingDays(
  totalMinutes: number,
  dailyMinutes: number
): number {
  if (!(dailyMinutes > 0) || !Number.isFinite(totalMinutes) || totalMinutes < 0) {
    throw new Error('Invalid reading-days inputs');
  }
  if (totalMinutes === 0) return 0;
  return Math.ceil(totalMinutes / dailyMinutes);
}

export function calculateReadingProgress(
  completedPages: number,
  totalPages: number
): number {
  if (!(totalPages > 0)) return 0;
  if (!Number.isFinite(completedPages) || completedPages < 0) {
    throw new Error('Invalid progress inputs');
  }
  return Math.min(100, (completedPages / totalPages) * 100);
}

export interface EngineInput {
  startDate: string;
  minutesPerPage: number;
  dailyReadingMinutes: number;
  orderedIds: string[];
  bookPages: Record<string, number>;
  completedBookIds: string[];
  currentBookPagesRead: number;
  readingWeekdays: boolean[];
  breakDays: number;
}

export function generateReadingSchedule(
  input: EngineInput
): {
  schedule: BookScheduleRow[];
  totalPages: number;
  completedPages: number;
  remainingPages: number;
  remainingReadingMinutes: number;
  estimatedReadingDays: number | null;
  estimatedFinishDate: string | null;
  warnings: string[];
} {
  const warnings: string[] = [];
  const completedSet = new Set(input.completedBookIds);
  const schedule: BookScheduleRow[] = [];

  let totalPages = 0;
  let completedPages = 0;
  let remainingPages = 0;

  // Apply partial progress to first incomplete book in order
  let partialLeft = Math.max(0, input.currentBookPagesRead);
  let partialApplied = false;

  for (let i = 0; i < input.orderedIds.length; i++) {
    const id = input.orderedIds[i]!;
    const def = WITCHER_BOOKS.find((b) => b.id === id);
    if (!def) continue;
    const pages = input.bookPages[id] ?? 0;
    if (!(pages > 0)) continue;
    totalPages += pages;

    const fullyDone = completedSet.has(id);
    let remaining = pages;
    if (fullyDone) {
      completedPages += pages;
      remaining = 0;
    } else if (!partialApplied && partialLeft > 0) {
      const applied = Math.min(partialLeft, pages);
      completedPages += applied;
      remaining = pages - applied;
      partialLeft -= applied;
      partialApplied = true;
    }

    remainingPages += remaining;
    const readingMinutes =
      remaining > 0
        ? calculateBookReadingTime(remaining, input.minutesPerPage)
        : 0;

    schedule.push({
      id,
      title: def.title,
      pages,
      remainingPages: remaining,
      readingMinutes: round2(readingMinutes),
      estimatedDays: null,
      completionDate: null,
      orderIndex: i + 1,
      completed: remaining === 0,
    });
  }

  const remainingReadingMinutes = calculateBookReadingTime(
    remainingPages,
    input.minutesPerPage
  );

  let estimatedReadingDays: number | null = null;
  let estimatedFinishDate: string | null = null;

  if (remainingPages <= 0) {
    estimatedReadingDays = 0;
    estimatedFinishDate = input.startDate;
  } else if (!(input.dailyReadingMinutes > 0)) {
    warnings.push(
      'Daily reading time must be greater than zero to estimate a completion date.'
    );
  } else {
    estimatedReadingDays = calculateReadingDays(
      remainingReadingMinutes,
      input.dailyReadingMinutes
    );

    // Per-book completion dates along the same weekday schedule
    let cursorSessionsUsed = 0;
    let planStart = input.startDate;
    for (const row of schedule) {
      if (row.remainingPages <= 0) {
        row.estimatedDays = 0;
        row.completionDate = null;
        continue;
      }
      const bookDays = calculateReadingDays(
        row.readingMinutes,
        input.dailyReadingMinutes
      );
      row.estimatedDays = bookDays;
      const done = completionAfterSessions(
        planStart,
        bookDays,
        input.readingWeekdays,
        0
      );
      if (done) {
        row.completionDate = done.completionDate;
        planStart = addDaysToIsoDate(done.completionDate, 1);
        cursorSessionsUsed += bookDays;
      }
    }

    const overall = completionAfterSessions(
      input.startDate,
      estimatedReadingDays,
      input.readingWeekdays,
      input.breakDays
    );
    if (overall) {
      estimatedFinishDate = overall.completionDate;
    } else {
      warnings.push(
        'Could not schedule reading days with the selected weekdays.'
      );
    }
    void cursorSessionsUsed;
  }

  return {
    schedule,
    totalPages,
    completedPages,
    remainingPages,
    remainingReadingMinutes,
    estimatedReadingDays,
    estimatedFinishDate,
    warnings,
  };
}

export function calculateWitcher(input: EngineInput): WitcherCalculatorResult {
  const gen = generateReadingSchedule(input);
  const completedBooks = input.orderedIds.filter((id) =>
    input.completedBookIds.includes(id)
  ).length;
  const totalBooks = input.orderedIds.filter(
    (id) => (input.bookPages[id] ?? 0) > 0
  ).length;

  const totalReadingMinutes = calculateBookReadingTime(
    gen.totalPages,
    input.minutesPerPage
  );

  return {
    totalBooks,
    completedBooks,
    remainingBooks: Math.max(0, totalBooks - completedBooks),
    totalPages: round2(gen.totalPages),
    completedPages: round2(gen.completedPages),
    remainingPages: round2(gen.remainingPages),
    minutesPerPage: round2(input.minutesPerPage),
    dailyReadingMinutes: round2(input.dailyReadingMinutes),
    totalReadingMinutes: round2(totalReadingMinutes),
    remainingReadingMinutes: round2(gen.remainingReadingMinutes),
    totalReadingHours: round2(totalReadingMinutes / 60),
    estimatedReadingDays: gen.estimatedReadingDays,
    estimatedFinishDate: gen.estimatedFinishDate,
    progressPercentage: round2(
      calculateReadingProgress(gen.completedPages, gen.totalPages)
    ),
    startDate: input.startDate,
    schedule: gen.schedule,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    warnings: gen.warnings,
  };
}

export function formatResultSummary(
  result: WitcherCalculatorResult,
  url: string
): string {
  const lines = [
    'The Witcher Calculator — Omega Calculators (unofficial fan planner)',
    `Start: ${result.startDate}`,
    `Books: ${result.totalBooks} · completed ${result.completedBooks} · remaining ${result.remainingBooks}`,
    `Pages: ${result.totalPages} total · ${result.completedPages} done · ${result.remainingPages} left`,
    `Speed: ${result.minutesPerPage} min/page · daily ${result.dailyReadingMinutes} min`,
    `Remaining reading: ${result.remainingReadingMinutes} min (~${round2(result.remainingReadingMinutes / 60)} h)`,
    `Estimated reading days: ${result.estimatedReadingDays ?? 'n/a'}`,
    `Estimated finish: ${result.estimatedFinishDate ?? 'n/a'}`,
    `Progress: ${result.progressPercentage}%`,
    '',
    'Schedule:',
    ...result.schedule.map(
      (r) =>
        `${r.orderIndex}. ${r.title} — ${r.remainingPages}/${r.pages} pages left · ${r.readingMinutes} min · finish ${r.completionDate ?? '—'}`
    ),
    '',
    result.modelNote,
    result.disclaimer,
    url,
  ];
  return lines.join('\n');
}
