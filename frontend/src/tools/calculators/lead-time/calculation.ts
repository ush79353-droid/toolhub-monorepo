/**
 * Lead Time Calculator — pure elapsed-time + date-only calendar/business helpers.
 */

import { addDaysToIsoDate } from '../loan/calculation';
import type {
  DayMode,
  LeadTimeResult,
  StageBreakdown,
  TimeUnit,
  Weekday,
} from './types';

export const SECONDS_PER_UNIT: Record<TimeUnit, number> = {
  seconds: 1,
  minutes: 60,
  hours: 3600,
  days: 86400,
  weeks: 604800,
};

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;
const MAX_WALK = 200000;

export function roundN(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function convertTime(
  value: number,
  from: TimeUnit,
  to: TimeUnit
): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid time value');
  }
  const seconds = value * SECONDS_PER_UNIT[from];
  const result = seconds / SECONDS_PER_UNIT[to];
  if (!Number.isFinite(result)) {
    throw new Error('Time value exceeds supported range');
  }
  return result;
}

export function toSeconds(value: number, unit: TimeUnit): number {
  return convertTime(value, unit, 'seconds');
}

export function fromSeconds(seconds: number, unit: TimeUnit): number {
  return convertTime(seconds, 'seconds', unit);
}

export function calculateManufacturingLeadTime(
  preProduction: number,
  production: number,
  postProduction: number
): number {
  const values = [preProduction, production, postProduction];
  if (values.some((v) => !Number.isFinite(v) || v < 0)) {
    throw new Error('Invalid lead time input');
  }
  const result = values.reduce((t, v) => t + v, 0);
  if (!Number.isFinite(result)) {
    throw new Error('Lead time exceeds supported range');
  }
  return result;
}

export function isValidIsoDate(iso: string): boolean {
  const match = ISO_DATE.exec(iso.trim());
  if (!match) return false;
  const y = Number(match[1]);
  const m = Number(match[2]);
  const d = Number(match[3]);
  const utc = new Date(Date.UTC(y, m - 1, d));
  return (
    utc.getUTCFullYear() === y &&
    utc.getUTCMonth() === m - 1 &&
    utc.getUTCDate() === d
  );
}

export function calendarDayDiff(fromIso: string, toIso: string): number {
  const a = ISO_DATE.exec(fromIso.trim());
  const b = ISO_DATE.exec(toIso.trim());
  if (!a || !b) throw new Error('Invalid ISO date');
  const t0 = Date.UTC(Number(a[1]), Number(a[2]) - 1, Number(a[3]));
  const t1 = Date.UTC(Number(b[1]), Number(b[2]) - 1, Number(b[3]));
  return Math.round((t1 - t0) / 86_400_000);
}

export function weekdayUtc(iso: string): Weekday {
  const match = ISO_DATE.exec(iso.trim());
  if (!match) throw new Error(`Invalid ISO date "${iso}"`);
  const date = new Date(
    Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
  );
  return date.getUTCDay() as Weekday;
}

export function parseHolidays(csv: string): Set<string> {
  const set = new Set<string>();
  for (const part of csv.split(/[\n,;]+/)) {
    const t = part.trim();
    if (isValidIsoDate(t)) set.add(t);
  }
  return set;
}

export function isWorkingDay(
  iso: string,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): boolean {
  if (holidays.has(iso)) return false;
  return !weekends.has(weekdayUtc(iso));
}

/** Add N calendar days (start is day 0). Dec 1 + 10 = Dec 11. */
export function addCalendarLeadDays(startIso: string, days: number): string {
  if (!Number.isInteger(days) || days < 0) {
    throw new Error('Lead days must be a nonnegative integer');
  }
  return addDaysToIsoDate(startIso, days);
}

export function subtractCalendarLeadDays(
  targetIso: string,
  days: number
): string {
  if (!Number.isInteger(days) || days < 0) {
    throw new Error('Lead days must be a nonnegative integer');
  }
  return addDaysToIsoDate(targetIso, -days);
}

/**
 * Add N business days after the start date (start itself not counted unless N=0).
 * Convention: lead of N means N working days after start → completion date.
 */
export function addBusinessLeadDays(
  startIso: string,
  days: number,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): string {
  if (!Number.isInteger(days) || days < 0) {
    throw new Error('Lead days must be a nonnegative integer');
  }
  if (days === 0) return startIso;
  let cursor = startIso;
  let counted = 0;
  let walked = 0;
  while (counted < days && walked < MAX_WALK) {
    walked += 1;
    cursor = addDaysToIsoDate(cursor, 1);
    if (isWorkingDay(cursor, weekends, holidays)) counted += 1;
  }
  if (counted < days) throw new Error('Business-day walk exceeded range');
  return cursor;
}

export function subtractBusinessLeadDays(
  targetIso: string,
  days: number,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): string {
  if (!Number.isInteger(days) || days < 0) {
    throw new Error('Lead days must be a nonnegative integer');
  }
  if (days === 0) return targetIso;
  let cursor = targetIso;
  let counted = 0;
  let walked = 0;
  while (counted < days && walked < MAX_WALK) {
    walked += 1;
    cursor = addDaysToIsoDate(cursor, -1);
    if (isWorkingDay(cursor, weekends, holidays)) counted += 1;
  }
  if (counted < days) throw new Error('Business-day walk exceeded range');
  return cursor;
}

/** Business days in (from, to] when to >= from. */
export function countBusinessDaysBetween(
  fromIso: string,
  toIso: string,
  weekends: ReadonlySet<Weekday>,
  holidays: ReadonlySet<string>
): number {
  const diff = calendarDayDiff(fromIso, toIso);
  if (diff < 0) return -1;
  if (diff === 0) return 0;
  let count = 0;
  let cursor = fromIso;
  for (let i = 0; i < diff; i += 1) {
    cursor = addDaysToIsoDate(cursor, 1);
    if (isWorkingDay(cursor, weekends, holidays)) count += 1;
  }
  return count;
}

export function leadDaysFromSeconds(
  seconds: number,
  unit: TimeUnit
): number {
  const days = fromSeconds(seconds, 'days');
  if (unit === 'days') return Math.round(days);
  if (unit === 'weeks') return Math.round(days * 7);
  // For non-day units used as completion lead, convert to whole calendar days.
  return Math.round(days);
}

function buildEquivalents(totalSeconds: number) {
  return {
    seconds: totalSeconds,
    minutes: fromSeconds(totalSeconds, 'minutes'),
    hours: fromSeconds(totalSeconds, 'hours'),
    days: fromSeconds(totalSeconds, 'days'),
    weeks: fromSeconds(totalSeconds, 'weeks'),
  };
}

function stageRows(
  items: { key: string; label: string; seconds: number }[],
  resultUnit: TimeUnit
): StageBreakdown[] {
  const total = items.reduce((s, i) => s + i.seconds, 0) || 1;
  return items.map((i) => ({
    key: i.key,
    label: i.label,
    seconds: i.seconds,
    displayValue: fromSeconds(i.seconds, resultUnit),
    displayUnit: resultUnit,
    percent: (i.seconds / total) * 100,
  }));
}

export function computeLeadTime(args: {
  mode: 'manufacturing' | 'order' | 'supply';
  resultUnit: TimeUnit;
  manufacturing?: {
    pre: { value: number; unit: TimeUnit };
    prod: { value: number; unit: TimeUnit };
    post: { value: number; unit: TimeUnit };
  };
  order?: {
    orderDate: string;
    receiptDate: string;
    dayMode: DayMode;
    weekends: ReadonlySet<Weekday>;
    holidays: ReadonlySet<string>;
  };
  supply?: {
    stages: { key: string; label: string; value: number; unit: TimeUnit }[];
  };
  completion?: {
    startDate: string;
    leadSeconds: number;
    dayMode: DayMode;
    leadUnit: TimeUnit;
    weekends: ReadonlySet<Weekday>;
    holidays: ReadonlySet<string>;
  } | null;
  reverse?: {
    targetDate: string;
    leadSeconds: number;
    dayMode: DayMode;
    leadUnit: TimeUnit;
    weekends: ReadonlySet<Weekday>;
    holidays: ReadonlySet<string>;
  } | null;
  compare?: {
    originalSeconds: number;
    newSeconds: number;
  } | null;
}): LeadTimeResult {
  let totalSeconds = 0;
  let stages: StageBreakdown[] = [];
  let explanation = '';
  let orderCalendarDays: number | null = null;
  let orderBusinessDays: number | null = null;
  let largestStage: string | null = null;

  if (args.mode === 'manufacturing' && args.manufacturing) {
    const preS = toSeconds(
      args.manufacturing.pre.value,
      args.manufacturing.pre.unit
    );
    const prodS = toSeconds(
      args.manufacturing.prod.value,
      args.manufacturing.prod.unit
    );
    const postS = toSeconds(
      args.manufacturing.post.value,
      args.manufacturing.post.unit
    );
    totalSeconds = calculateManufacturingLeadTime(preS, prodS, postS);
    stages = stageRows(
      [
        { key: 'pre', label: 'Pre-production', seconds: preS },
        { key: 'prod', label: 'Production', seconds: prodS },
        { key: 'post', label: 'Post-production', seconds: postS },
      ],
      args.resultUnit
    );
    explanation = `Manufacturing Lead Time = ${roundN(fromSeconds(preS, args.resultUnit), 4)} + ${roundN(fromSeconds(prodS, args.resultUnit), 4)} + ${roundN(fromSeconds(postS, args.resultUnit), 4)} ${args.resultUnit} (converted to a common unit before summing).`;
  } else if (args.mode === 'order' && args.order) {
    const cal = calendarDayDiff(args.order.orderDate, args.order.receiptDate);
    orderCalendarDays = cal;
    if (args.order.dayMode === 'business') {
      orderBusinessDays = countBusinessDaysBetween(
        args.order.orderDate,
        args.order.receiptDate,
        args.order.weekends,
        args.order.holidays
      );
      totalSeconds = (orderBusinessDays ?? 0) * SECONDS_PER_UNIT.days;
      explanation = `Order lead time = ${orderBusinessDays} business days between ${args.order.orderDate} and ${args.order.receiptDate} (start excluded from count; weekends/holidays skipped). Calendar span: ${cal} days.`;
    } else {
      totalSeconds = cal * SECONDS_PER_UNIT.days;
      explanation = `Order lead time = receipt − order = ${cal} calendar days (${args.order.orderDate} → ${args.order.receiptDate}). Start date is day 0.`;
    }
    stages = [];
  } else if (args.mode === 'supply' && args.supply) {
    const rows = args.supply.stages.map((s) => ({
      key: s.key,
      label: s.label,
      seconds: toSeconds(s.value, s.unit),
    }));
    totalSeconds = rows.reduce((t, r) => t + r.seconds, 0);
    stages = stageRows(rows, args.resultUnit);
    explanation =
      'Supply chain lead time = sum of sequential non-overlapping stage durations. Overlapping work is not modeled in this simple total.';
  }

  if (stages.length > 0) {
    let max = stages[0]!;
    for (const s of stages) if (s.seconds > max.seconds) max = s;
    largestStage = max.label;
  }

  let completionDate: string | null = null;
  if (args.completion) {
    const leadDays = Math.round(
      fromSeconds(args.completion.leadSeconds, 'days')
    );
    if (args.completion.dayMode === 'business') {
      completionDate = addBusinessLeadDays(
        args.completion.startDate,
        leadDays,
        args.completion.weekends,
        args.completion.holidays
      );
    } else {
      completionDate = addCalendarLeadDays(
        args.completion.startDate,
        leadDays
      );
    }
  }

  let reverseStartDate: string | null = null;
  if (args.reverse) {
    const leadDays = Math.round(
      fromSeconds(args.reverse.leadSeconds, 'days')
    );
    if (args.reverse.dayMode === 'business') {
      reverseStartDate = subtractBusinessLeadDays(
        args.reverse.targetDate,
        leadDays,
        args.reverse.weekends,
        args.reverse.holidays
      );
    } else {
      reverseStartDate = subtractCalendarLeadDays(
        args.reverse.targetDate,
        leadDays
      );
    }
  }

  let compare: LeadTimeResult['compare'] = null;
  if (args.compare) {
    const saved = args.compare.originalSeconds - args.compare.newSeconds;
    const reductionPercent =
      args.compare.originalSeconds > 0
        ? (saved / args.compare.originalSeconds) * 100
        : null;
    compare = {
      originalSeconds: args.compare.originalSeconds,
      newSeconds: args.compare.newSeconds,
      savedSeconds: saved,
      reductionPercent,
    };
  }

  return {
    mode: args.mode,
    totalSeconds,
    totalInResultUnit: fromSeconds(totalSeconds, args.resultUnit),
    resultUnit: args.resultUnit,
    equivalents: buildEquivalents(totalSeconds),
    stages,
    largestStage,
    explanation,
    orderCalendarDays,
    orderBusinessDays,
    completionDate,
    reverseStartDate,
    compare,
  };
}

export function formatResultSummary(
  result: LeadTimeResult,
  pageUrl: string
): string {
  const lines = [
    'Omega Calculators',
    'Lead Time Calculator',
    '',
    `Calculation Mode: ${result.mode}`,
    '',
  ];
  for (const s of result.stages) {
    lines.push(
      `${s.label}: ${roundN(s.displayValue, 4)} ${s.displayUnit}`
    );
  }
  lines.push(
    '',
    `Total Lead Time: ${roundN(result.totalInResultUnit, 4)} ${result.resultUnit}`,
    '',
    pageUrl
  );
  return lines.join('\n');
}

export { addDaysToIsoDate };
