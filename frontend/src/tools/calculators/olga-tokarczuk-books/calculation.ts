import { addDaysToIsoDate } from '@/tools/calculators/loan/calculation';
import { BOOK_DATA_NOTE, OLGA_BOOKS, type OlgaBook } from './books';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type BookReadingRow,
  type OlgaReadingResult,
  type OlgaTokarczukInput,
  type SortOrder,
} from './types';

export function calculateAvailableMinutes(
  days: number,
  hoursPerDay: number
): number {
  if (!(days > 0) || !(hoursPerDay > 0)) throw new Error('Invalid schedule');
  return days * hoursPerDay * 60;
}

export function calculateAvailablePages(
  availableMinutes: number,
  pagesPerMinute: number
): number {
  if (!(availableMinutes >= 0) || !(pagesPerMinute > 0)) {
    throw new Error('Invalid capacity');
  }
  return availableMinutes * pagesPerMinute;
}

export function calculateBookReadingTime(
  pages: number,
  pagesPerMinute: number
): number {
  if (!(pages > 0) || !(pagesPerMinute > 0)) {
    throw new Error('Invalid book timing');
  }
  return pages / pagesPerMinute;
}

export function calculateBookReadingDays(
  readingMinutes: number,
  hoursPerDay: number
): number {
  if (!(hoursPerDay > 0)) throw new Error('Invalid hours/day');
  return readingMinutes / (hoursPerDay * 60);
}

export function formatReadingDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes < 0) return '—';
  const total = Math.round(minutes);
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr${h === 1 ? '' : 's'}`;
  return `${h} hr${h === 1 ? '' : 's'} ${m} min`;
}

export function calculateEstimatedCompletionDate(
  startDate: string,
  totalReadingMinutes: number,
  hoursPerDay: number
): string {
  if (!(hoursPerDay > 0)) throw new Error('Invalid hours/day');
  const scheduleDays = Math.max(
    0,
    Math.ceil(totalReadingMinutes / (hoursPerDay * 60) - 1e-9)
  );
  return addDaysToIsoDate(startDate, scheduleDays);
}

export function sortOlgaBooks(
  books: readonly OlgaBook[],
  sortOrder: SortOrder
): OlgaBook[] {
  const list = [...books];
  const byYear = (a: OlgaBook, b: OlgaBook) =>
    a.publicationYear - b.publicationYear || a.title.localeCompare(b.title);
  const byPagesAsc = (a: OlgaBook, b: OlgaBook) =>
    a.pages - b.pages || byYear(a, b);
  const byPagesDesc = (a: OlgaBook, b: OlgaBook) =>
    b.pages - a.pages || byYear(a, b);
  // Ratings not bundled — stable fallback to chronological year.
  const byRatingFallback = (a: OlgaBook, b: OlgaBook, high: boolean) => {
    const ra = a.rating;
    const rb = b.rating;
    if (ra != null && rb != null && ra !== rb) {
      return high ? rb - ra : ra - rb;
    }
    if (ra != null && rb == null) return -1;
    if (ra == null && rb != null) return 1;
    return byYear(a, b);
  };

  switch (sortOrder) {
    case 'chronological':
      return list.sort(byYear);
    case 'shortest':
      return list.sort(byPagesAsc);
    case 'longest':
      return list.sort(byPagesDesc);
    case 'rating-high':
    case 'rating-high-alt':
      return list.sort((a, b) => byRatingFallback(a, b, true));
    case 'rating-low':
      return list.sort((a, b) => byRatingFallback(a, b, false));
  }
}

function toRow(
  book: OlgaBook,
  ppm: number,
  hoursPerDay: number
): BookReadingRow {
  const readingMinutes = calculateBookReadingTime(book.pages, ppm);
  const readingHours = readingMinutes / 60;
  const estimatedDays = calculateBookReadingDays(readingMinutes, hoursPerDay);
  return {
    book,
    readingMinutes,
    readingHours,
    estimatedDays,
    formattedDuration: formatReadingDuration(readingMinutes),
  };
}

export function recommendBooks(
  preferences: {
    readingMode: OlgaTokarczukInput['readingMode'];
    startDate: string;
    totalDays: number;
    pagesPerMinute: number;
    hoursPerDay: number;
    sortOrder: SortOrder;
  },
  catalog: readonly OlgaBook[] = OLGA_BOOKS
): OlgaReadingResult {
  const {
    readingMode,
    startDate,
    totalDays,
    pagesPerMinute: ppm,
    hoursPerDay,
    sortOrder,
  } = preferences;

  const availableMinutes = calculateAvailableMinutes(totalDays, hoursPerDay);
  const availablePages = calculateAvailablePages(availableMinutes, ppm);
  const endDate = addDaysToIsoDate(startDate, totalDays);
  const sorted = sortOlgaBooks(catalog, sortOrder);
  const ratingsAvailable = catalog.some((b) => b.rating != null);

  let selected: OlgaBook[];
  if (readingMode === 'everything') {
    selected = sorted;
  } else {
    selected = [];
    let usedPages = 0;
    for (const book of sorted) {
      if (usedPages + book.pages <= availablePages + 1e-9) {
        selected.push(book);
        usedPages += book.pages;
      }
      // Continue evaluating remaining books (do not stop at first miss).
    }
  }

  const books = selected.map((b) => toRow(b, ppm, hoursPerDay));
  const totalPages = books.reduce((s, r) => s + r.book.pages, 0);
  const totalReadingMinutes = books.reduce((s, r) => s + r.readingMinutes, 0);
  const totalReadingHours = totalReadingMinutes / 60;
  const remainingReadingMinutes = availableMinutes - totalReadingMinutes;
  const remainingPages = availablePages - totalPages;
  const fitsAvailableTime = totalReadingMinutes <= availableMinutes + 1e-9;
  const additionalMinutesNeeded = fitsAvailableTime
    ? 0
    : totalReadingMinutes - availableMinutes;

  const estimatedCompletionDate = calculateEstimatedCompletionDate(
    startDate,
    totalReadingMinutes,
    hoursPerDay
  );

  const primaryLabel =
    readingMode === 'everything'
      ? `${books.length} books · ${formatReadingDuration(totalReadingMinutes)}`
      : `${books.length} recommended · ${formatReadingDuration(totalReadingMinutes)}`;

  return {
    books,
    totalBooks: books.length,
    totalPages,
    totalReadingMinutes,
    totalReadingHours,
    availableReadingMinutes: availableMinutes,
    availablePages,
    remainingReadingMinutes,
    remainingPages,
    endDate,
    estimatedCompletionDate,
    fitsAvailableTime,
    additionalMinutesNeeded,
    ratingsAvailable,
    primaryLabel,
    secondaryLines: [
      BOOK_DATA_NOTE,
      `Available: ${formatReadingDuration(availableMinutes)} (${Math.round(availablePages)} pages @ ${ppm} ppm)`,
      `Selected: ${books.length} books · ${totalPages} pages · ${formatReadingDuration(totalReadingMinutes)}`,
      fitsAvailableTime
        ? `Remaining capacity: ${formatReadingDuration(Math.max(0, remainingReadingMinutes))}`
        : `Additional time needed: ${formatReadingDuration(additionalMinutesNeeded)}`,
      `Plan window ends: ${endDate}`,
      `Estimated completion (at daily pace): ${estimatedCompletionDate}`,
      ratingsAvailable
        ? 'Ratings present in dataset.'
        : 'Rating sorts fall back to publication year (ratings not bundled).',
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: OlgaReadingResult,
  pageUrl: string
): string {
  return [
    'Olga Tokarczuk Books Calculator — Omega Calculators',
    '',
    result.primaryLabel,
    ...result.books.map(
      (r) => `• ${r.book.title} (${r.book.pages} pp) — ${r.formattedDuration}`
    ),
    '',
    ...result.secondaryLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
