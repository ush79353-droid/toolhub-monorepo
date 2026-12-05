/**
 * Calendar conversion via ICU / Intl — no extra npm deps.
 * Chinese: en-u-ca-chinese relatedYear + month/day.
 * Hijri: en-u-ca-islamic-umalqura year/month/day (civil table, not sighting).
 */

export interface ChineseLunarDate {
  relatedYear: number;
  month: number;
  day: number;
  label: string;
}

export interface HijriDate {
  year: number;
  month: number;
  day: number;
  label: string;
}

function parseIsoLocal(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(y, mo - 1, d);
  if (
    dt.getFullYear() !== y ||
    dt.getMonth() !== mo - 1 ||
    dt.getDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function parseIsoDate(iso: string): Date | null {
  return parseIsoLocal(iso);
}

function partsMap(
  dtf: Intl.DateTimeFormat,
  date: Date
): Record<string, string> {
  return Object.fromEntries(
    dtf
      .formatToParts(date)
      .filter((p) => p.type !== 'literal')
      .map((p) => [p.type, p.value])
  );
}

const chineseFmt = new Intl.DateTimeFormat('en-u-ca-chinese', {
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

const hijriFmt = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
});

export function convertGregorianToChineseLunarDate(
  date: Date
): ChineseLunarDate {
  const p = partsMap(chineseFmt, date);
  const relatedYear = Number(p.relatedYear ?? p.year);
  const month = Number(p.month);
  const day = Number(p.day);
  if (
    !Number.isFinite(relatedYear) ||
    !Number.isFinite(month) ||
    !Number.isFinite(day)
  ) {
    throw new Error('Chinese calendar conversion unavailable');
  }
  return {
    relatedYear,
    month,
    day,
    label: `${relatedYear}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} (Chinese lunar)`,
  };
}

export function convertGregorianToHijriDate(date: Date): HijriDate {
  const p = partsMap(hijriFmt, date);
  const year = Number(p.year);
  const month = Number(p.month);
  const day = Number(p.day);
  if (!Number.isFinite(year) || !Number.isFinite(month) || !Number.isFinite(day)) {
    throw new Error('Hijri calendar conversion unavailable');
  }
  return {
    year,
    month,
    day,
    label: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')} AH (Umm al-Qura)`,
  };
}

/** True if Chinese New Year of this Gregorian year has already occurred on `date`. */
export function chineseNewYearHasOccurred(date: Date): boolean {
  const gy = date.getFullYear();
  const lunar = convertGregorianToChineseLunarDate(date);
  return lunar.relatedYear >= gy;
}
