import type {
  DateFormat,
  PalindromeDateResult,
  PalindromeMatch,
  YearFormat,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function pad4(n: number): string {
  return String(n).padStart(4, '0');
}

export function isPalindrome(value: string): boolean {
  const normalized = value.replace(/\D/g, '');
  if (!normalized) return false;
  return normalized === normalized.split('').reverse().join('');
}

export function isValidCalendarDate(
  year: number,
  month: number,
  day: number
): boolean {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return false;
  }
  if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
    return false;
  }
  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  );
}

export function parseIso(iso: string): {
  year: number;
  month: number;
  day: number;
} | null {
  const m = ISO.exec(iso.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (!isValidCalendarDate(year, month, day)) return null;
  return { year, month, day };
}

export function toIso(year: number, month: number, day: number): string {
  return `${pad4(year)}-${pad2(month)}-${pad2(day)}`;
}

export function formatDisplayDate(iso: string): string {
  const p = parseIso(iso);
  if (!p) return iso;
  const dt = new Date(Date.UTC(p.year, p.month - 1, p.day));
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

export function formatPalindromeDate(
  year: number,
  month: number,
  day: number,
  format: DateFormat,
  yearFormat: YearFormat
): string {
  const dd = pad2(day);
  const mm = pad2(month);
  const yyyy = pad4(year);
  const yy = pad2(year % 100);
  const y = yearFormat === 'TWO_DIGIT' ? yy : yyyy;

  switch (format) {
    case 'DD-MM-YYYY':
      return `${dd}-${mm}-${y}`;
    case 'MM-DD-YYYY':
      return `${mm}-${dd}-${y}`;
    case 'YYYY-MM-DD':
      return `${y}-${mm}-${dd}`;
  }
}

export function palindromeDigitString(
  year: number,
  month: number,
  day: number,
  format: DateFormat,
  yearFormat: YearFormat
): string {
  return formatPalindromeDate(year, month, day, format, yearFormat).replace(
    /\D/g,
    ''
  );
}

export function digitPatternHint(
  format: DateFormat,
  yearFormat: YearFormat
): string {
  const y = yearFormat === 'TWO_DIGIT' ? 'YY' : 'YYYY';
  switch (format) {
    case 'DD-MM-YYYY':
      return `Digit pattern: DD MM ${y} (compare DDMM${y} without separators)`;
    case 'MM-DD-YYYY':
      return `Digit pattern: MM DD ${y} (compare MMDD${y} without separators)`;
    case 'YYYY-MM-DD':
      return `Digit pattern: ${y} MM DD (compare ${y}MMDD without separators)`;
  }
}

function compareIso(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

function inInclusiveRange(iso: string, start: string, end: string): boolean {
  return compareIso(iso, start) >= 0 && compareIso(iso, end) <= 0;
}

function pushMatch(
  out: PalindromeMatch[],
  seen: Set<string>,
  year: number,
  month: number,
  day: number,
  start: string,
  end: string,
  format: DateFormat,
  yearFormat: YearFormat
): void {
  if (!isValidCalendarDate(year, month, day)) return;
  const iso = toIso(year, month, day);
  if (!inInclusiveRange(iso, start, end)) return;
  const digits = palindromeDigitString(year, month, day, format, yearFormat);
  if (!isPalindrome(digits)) return;
  if (seen.has(iso)) return;
  seen.add(iso);
  out.push({
    iso,
    label: formatDisplayDate(iso),
    formattedDate: formatPalindromeDate(year, month, day, format, yearFormat),
    palindromeString: digits,
  });
}

/** Years in [start,end] whose last two digits equal yy (0–99). */
function yearsWithYy(startY: number, endY: number, yy: number): number[] {
  const years: number[] = [];
  let y = startY;
  while (y % 100 !== yy && y <= endY) y += 1;
  for (; y <= endY; y += 100) years.push(y);
  return years;
}

function generateCandidates(
  start: string,
  end: string,
  format: DateFormat,
  yearFormat: YearFormat
): PalindromeMatch[] {
  const startP = parseIso(start);
  const endP = parseIso(end);
  if (!startP || !endP) return [];

  const out: PalindromeMatch[] = [];
  const seen = new Set<string>();
  const startY = startP.year;
  const endY = endP.year;

  if (yearFormat === 'FOUR_DIGIT') {
    if (format === 'DD-MM-YYYY') {
      for (let month = 1; month <= 12; month++) {
        for (let day = 1; day <= 31; day++) {
          const head = pad2(day) + pad2(month);
          const year = Number(head.split('').reverse().join(''));
          pushMatch(out, seen, year, month, day, start, end, format, yearFormat);
        }
      }
    } else if (format === 'MM-DD-YYYY') {
      for (let month = 1; month <= 12; month++) {
        for (let day = 1; day <= 31; day++) {
          const head = pad2(month) + pad2(day);
          const year = Number(head.split('').reverse().join(''));
          pushMatch(out, seen, year, month, day, start, end, format, yearFormat);
        }
      }
    } else {
      // YYYY-MM-DD: month/day determined by year digits
      for (let year = Math.max(1, startY - 1); year <= endY + 1; year++) {
        const s = pad4(year);
        const month = Number(s[3] + s[2]);
        const day = Number(s[1] + s[0]);
        pushMatch(out, seen, year, month, day, start, end, format, yearFormat);
      }
    }
  } else {
    // TWO_DIGIT — century from real calendar year; digit string uses YY
    if (format === 'DD-MM-YYYY') {
      // DDMMYY palindrome ⇒ month digits equal ⇒ month = 11; YY = reverse(DD)
      const month = 11;
      for (let day = 1; day <= 31; day++) {
        const yy = Number(pad2(day).split('').reverse().join(''));
        for (const year of yearsWithYy(startY, endY, yy)) {
          pushMatch(out, seen, year, month, day, start, end, format, yearFormat);
        }
      }
    } else if (format === 'MM-DD-YYYY') {
      // MMDDYY ⇒ day digits equal ⇒ day ∈ {11,22}; YY = reverse(MM)
      for (const day of [11, 22] as const) {
        for (let month = 1; month <= 12; month++) {
          const yy = Number(pad2(month).split('').reverse().join(''));
          for (const year of yearsWithYy(startY, endY, yy)) {
            pushMatch(out, seen, year, month, day, start, end, format, yearFormat);
          }
        }
      }
    } else {
      // YY-MM-DD ⇒ month digits equal ⇒ month = 11; DD = reverse(YY)
      const month = 11;
      for (let year = startY; year <= endY; year++) {
        const yy = year % 100;
        const day = Number(pad2(yy).split('').reverse().join(''));
        pushMatch(out, seen, year, month, day, start, end, format, yearFormat);
      }
    }
  }

  out.sort((a, b) => compareIso(a.iso, b.iso));
  return out;
}

export function findPalindromeDates(
  startDate: string,
  endDate: string,
  dateFormat: DateFormat,
  yearFormat: YearFormat
): PalindromeDateResult {
  const matches = generateCandidates(
    startDate,
    endDate,
    dateFormat,
    yearFormat
  );
  const totalCount = matches.length;
  const startLabel = formatDisplayDate(startDate);
  const endLabel = formatDisplayDate(endDate);
  const yLabel = yearFormat === 'TWO_DIGIT' ? '2-digit year' : '4-digit year';

  return {
    matches,
    totalCount,
    startDate,
    endDate,
    startLabel,
    endLabel,
    dateFormat,
    yearFormat,
    primaryLabel: String(totalCount),
    secondaryLines: [
      `Range: ${startLabel} → ${endLabel}`,
      `Format: ${dateFormat} · ${yLabel}`,
      totalCount === 0
        ? 'No palindrome dates found in the selected range. Try a different date range or format.'
        : `${totalCount} palindrome date${totalCount === 1 ? '' : 's'} found`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    digitPatternHint: digitPatternHint(dateFormat, yearFormat),
  };
}

export function countPalindromeDates(matches: PalindromeMatch[]): number {
  return matches.length;
}

export function getNextPalindromeDate(
  matches: PalindromeMatch[],
  currentIndex: number
): PalindromeMatch | null {
  if (matches.length === 0) return null;
  if (currentIndex < 0 || currentIndex >= matches.length - 1) return null;
  return matches[currentIndex + 1] ?? null;
}

export function getPreviousPalindromeDate(
  matches: PalindromeMatch[],
  currentIndex: number
): PalindromeMatch | null {
  if (matches.length === 0) return null;
  if (currentIndex <= 0) return null;
  return matches[currentIndex - 1] ?? null;
}

export function formatResultSummary(
  result: PalindromeDateResult,
  pageUrl: string,
  current: PalindromeMatch | null
): string {
  const lines = [
    'Palindrome Date Finder — Omega Calculators',
    '',
    `Range: ${result.startLabel} → ${result.endLabel}`,
    `Format: ${result.dateFormat} (${result.yearFormat === 'TWO_DIGIT' ? '2-digit' : '4-digit'} year)`,
    `Matches: ${result.totalCount}`,
  ];
  if (current) {
    lines.push(
      '',
      `Current: ${current.label}`,
      `Formatted: ${current.formattedDate}`,
      `Digits: ${current.palindromeString}`
    );
  }
  if (result.totalCount > 0 && result.totalCount <= 20) {
    lines.push('', 'All matches:');
    for (const m of result.matches) {
      lines.push(`- ${m.iso} → ${m.formattedDate} (${m.palindromeString})`);
    }
  }
  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}
