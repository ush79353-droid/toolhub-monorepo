import {
  calculateWitcher,
  minutesPerPageForSpeed,
  resolveBookOrder,
  toMinutes,
} from './calculation';
import {
  WITCHER_BOOKS,
  type WitcherCalculatorInput,
  type WitcherCalculatorResult,
  type WitcherFieldErrors,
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

export function evaluateWitcher(input: WitcherCalculatorInput): {
  errors: WitcherFieldErrors;
  result: WitcherCalculatorResult | null;
} {
  const errors: WitcherFieldErrors = {};

  if (input.selectedBookIds.length === 0) {
    errors.books = 'Select at least one book.';
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.startDate.trim())) {
    errors.startDate = 'Enter a valid start date (YYYY-MM-DD).';
  }

  if (!input.readingWeekdays.some(Boolean)) {
    errors.weekdays = 'Select at least one reading weekday.';
  }

  let minutesPerPage = 2;
  if (input.readingSpeed === 'custom') {
    const c = parsePositive(
      input.customMinutesPerPage,
      'custom minutes per page'
    );
    if (c.error) errors.customMinutesPerPage = c.error;
    else if (c.value != null) {
      if (c.value > 60) {
        errors.customMinutesPerPage =
          'Minutes per page seems unusually high (max 60).';
      } else {
        minutesPerPage = c.value;
      }
    }
  } else {
    minutesPerPage = minutesPerPageForSpeed(input.readingSpeed, 2);
  }

  const dailyRaw = parsePositive(input.dailyReading, 'daily reading time');
  if (dailyRaw.error) errors.dailyReading = dailyRaw.error;
  else if (dailyRaw.value != null && dailyRaw.value > 24 && input.dailyReadingUnit === 'hours') {
    errors.dailyReading = 'Daily reading cannot exceed 24 hours.';
  } else if (
    dailyRaw.value != null &&
    dailyRaw.value > 24 * 60 &&
    input.dailyReadingUnit === 'minutes'
  ) {
    errors.dailyReading = 'Daily reading cannot exceed 1,440 minutes.';
  }

  const breakDays = parseNonNeg(input.breakDays, 'break days', true);
  if (breakDays.error) errors.breakDays = breakDays.error;
  else if (breakDays.value != null && breakDays.value > 365) {
    errors.breakDays = 'Break days cannot exceed 365.';
  }

  const partial = parseNonNeg(
    input.currentBookPagesRead,
    'pages already read',
    true
  );
  if (partial.error) errors.currentBookPagesRead = partial.error;

  const bookPages: Record<string, number> = {};
  for (const id of input.selectedBookIds) {
    const raw = input.bookPages[id] ?? '';
    const p = parsePositive(raw, 'page count');
    if (p.error) {
      errors.books = `Invalid page count for a selected book.`;
      break;
    }
    if (p.value != null && p.value > 5000) {
      errors.books = 'A page count exceeds 5,000—check your edition estimate.';
      break;
    }
    if (p.value != null) bookPages[id] = p.value;
  }

  for (const id of input.completedBookIds) {
    if (!input.selectedBookIds.includes(id)) {
      errors.books = 'Completed books must also be selected.';
      break;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    dailyRaw.value == null ||
    breakDays.value == null ||
    partial.value == null
  ) {
    return { errors, result: null };
  }

  let dailyReadingMinutes: number;
  try {
    dailyReadingMinutes = toMinutes(dailyRaw.value, input.dailyReadingUnit);
  } catch {
    errors.dailyReading = 'Invalid daily reading time.';
    return { errors, result: null };
  }

  const orderedIds = resolveBookOrder(
    input.selectedBookIds,
    input.readingOrder,
    input.customBookOrder
  ).filter((id) => WITCHER_BOOKS.some((b) => b.id === id));

  // Cap partial pages to first incomplete book
  let currentBookPagesRead = partial.value;
  const firstIncomplete = orderedIds.find(
    (id) => !input.completedBookIds.includes(id)
  );
  if (firstIncomplete) {
    const pages = bookPages[firstIncomplete] ?? 0;
    if (currentBookPagesRead > pages) {
      errors.currentBookPagesRead =
        'Pages already read cannot exceed the current book’s page count.';
      return { errors, result: null };
    }
  } else {
    currentBookPagesRead = 0;
  }

  const result = calculateWitcher({
    startDate: input.startDate.trim(),
    minutesPerPage,
    dailyReadingMinutes,
    orderedIds,
    bookPages,
    completedBookIds: input.completedBookIds,
    currentBookPagesRead,
    readingWeekdays: input.readingWeekdays,
    breakDays: breakDays.value,
  });

  return { errors, result };
}
