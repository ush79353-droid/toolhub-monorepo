import {
  calculateLordOfTheRings,
  pagesPerMinute,
  resolveBookOrder,
  toMinutes,
} from './calculation';
import {
  BOOK_CATALOG,
  MOVIE_CATALOG,
  type LordOfTheRingsFieldErrors,
  type LordOfTheRingsInput,
  type LordOfTheRingsResult,
  type MovieEdition,
} from './types';

function parsePositive(
  raw: string,
  label: string,
  errors: LordOfTheRingsFieldErrors,
  key: keyof LordOfTheRingsFieldErrors,
  opts: { allowZero?: boolean; max?: number; required?: boolean } = {}
): number | null {
  const t = raw.trim();
  if (t === '') {
    if (opts.required === false) return opts.allowZero ? 0 : null;
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a finite number.`;
    return null;
  }
  if (opts.allowZero ? n < 0 : n <= 0) {
    errors[key] = opts.allowZero
      ? `${label} cannot be negative.`
      : `${label} must be greater than zero.`;
    return null;
  }
  if (opts.max != null && n > opts.max) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

function parseIsoDate(
  raw: string,
  label: string,
  errors: LordOfTheRingsFieldErrors,
  key: keyof LordOfTheRingsFieldErrors
): string | null {
  const t = raw.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(t)) {
    errors[key] = `Enter a valid ${label} (YYYY-MM-DD).`;
    return null;
  }
  return t;
}

export function evaluateLordOfTheRings(input: LordOfTheRingsInput): {
  errors: LordOfTheRingsFieldErrors;
  result: LordOfTheRingsResult | null;
} {
  const errors: LordOfTheRingsFieldErrors = {};
  const includeBooks = input.mode === 'books' || input.mode === 'both';
  const includeMovies = input.mode === 'movies' || input.mode === 'both';

  if (includeBooks && input.selectedBooks.length === 0) {
    errors.books = 'Select at least one book.';
  }
  if (includeMovies && input.selectedMovies.length === 0) {
    errors.movies = 'Select at least one movie.';
  }

  let ppm = 0.5;
  let dailyReadingMinutes = 0;
  let readingStart = input.readingStartDate;
  const bookPages: Record<string, number> = {};

  if (includeBooks) {
    ppm = pagesPerMinute(
      input.speedPreset,
      Number(input.customSpeed),
      input.speedUnit
    );
    if (input.speedPreset === 'custom') {
      const s = parsePositive(
        input.customSpeed,
        'custom reading speed',
        errors,
        'customSpeed',
        { max: 1000 }
      );
      if (s == null) return { errors, result: null };
      ppm = pagesPerMinute('custom', s, input.speedUnit);
    } else if (!(ppm > 0)) {
      errors.customSpeed = 'Invalid reading speed preset.';
      return { errors, result: null };
    }

    const daily = parsePositive(
      input.dailyReading,
      'daily reading time',
      errors,
      'dailyReading',
      { max: 24 * 60 }
    );
    if (daily == null) return { errors, result: null };
    dailyReadingMinutes = toMinutes(daily, input.dailyReadingUnit);
    if (!(dailyReadingMinutes > 0) || dailyReadingMinutes > 24 * 60) {
      errors.dailyReading = 'Daily reading time must be between 0 and 24 hours.';
      return { errors, result: null };
    }

    const dateKey =
      input.mode === 'both' ? 'bothStartDate' : 'readingStartDate';
    const dateRaw =
      input.mode === 'both' ? input.bothStartDate : input.readingStartDate;
    const d = parseIsoDate(dateRaw, 'start date', errors, dateKey);
    if (!d) return { errors, result: null };
    readingStart = d;

    for (const id of input.selectedBooks) {
      const raw = input.bookPages[id] ?? '';
      const pages = Number(raw);
      if (!Number.isFinite(pages) || pages <= 0 || pages > 1e6 || !Number.isInteger(pages)) {
        errors.books = `Page count for each selected book must be a positive whole number (check ${BOOK_CATALOG.find((b) => b.id === id)?.title ?? id}).`;
        return { errors, result: null };
      }
      bookPages[id] = pages;
    }
  }

  let breakMinutes = 0;
  let dailyWatchingMinutes = 0;
  let movieStart = input.movieStartDate;
  const movieRuntimes: Record<string, number> = {};

  if (includeMovies) {
    const br = parsePositive(
      input.breakMinutes,
      'break duration',
      errors,
      'breakMinutes',
      { allowZero: true, max: 240, required: true }
    );
    if (br == null) return { errors, result: null };
    breakMinutes = br;

    const daily = parsePositive(
      input.dailyWatching,
      'daily watching time',
      errors,
      'dailyWatching',
      { max: 24 * 60 }
    );
    if (daily == null) return { errors, result: null };
    dailyWatchingMinutes = toMinutes(daily, input.dailyWatchingUnit);

    const dateKey =
      input.mode === 'both' ? 'bothStartDate' : 'movieStartDate';
    const dateRaw =
      input.mode === 'both' ? input.bothStartDate : input.movieStartDate;
    const d = parseIsoDate(dateRaw, 'start date', errors, dateKey);
    if (!d) return { errors, result: null };
    movieStart = d;

    if (!/^\d{2}:\d{2}$/.test(input.movieStartTime.trim())) {
      errors.movieStartTime = 'Enter a valid start time (HH:MM).';
      return { errors, result: null };
    }

    for (const id of input.selectedMovies) {
      const raw = input.movieRuntimes[id] ?? '';
      const mins = Number(raw);
      if (!Number.isFinite(mins) || mins <= 0 || mins > 1000) {
        errors.movies = `Runtime for each selected movie must be a positive number of minutes (check ${MOVIE_CATALOG.find((m) => m.id === id)?.title ?? id}).`;
        return { errors, result: null };
      }
      movieRuntimes[id] = mins;
    }
  }

  if (errors.books || errors.movies) {
    return { errors, result: null };
  }

  const order = resolveBookOrder(
    input.selectedBooks,
    input.readingOrderPreset,
    input.customBookOrder
  );

  const result = calculateLordOfTheRings({
    mode: input.mode,
    selectedBooks: input.selectedBooks,
    bookPages,
    order,
    pagesPerMinute: ppm,
    dailyReadingMinutes,
    readingStartDate: readingStart,
    readingWeekdays: input.readingWeekdays,
    selectedMovies: input.selectedMovies,
    edition: input.movieEdition as MovieEdition,
    movieRuntimes,
    breakMinutes,
    breakAfterEachMovie: input.breakAfterEachMovie,
    dailyWatchingMinutes,
    movieStartDate: movieStart,
    movieStartTime: input.movieStartTime.trim(),
    watchingWeekdays: input.watchingWeekdays,
    scheduleMode: input.scheduleMode,
    bothStartDate:
      input.mode === 'both'
        ? (parseIsoDate(
            input.bothStartDate,
            'start date',
            errors,
            'bothStartDate'
          ) ?? input.bothStartDate)
        : input.bothStartDate,
  });

  if (errors.bothStartDate) return { errors, result: null };

  return { errors, result };
}

/** Sync movie runtime defaults when edition changes. */
export function runtimesForEdition(
  edition: MovieEdition
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of MOVIE_CATALOG) {
    out[m.id] = String(
      edition === 'extended' ? m.extendedMinutes : m.theatricalMinutes
    );
  }
  return out;
}
