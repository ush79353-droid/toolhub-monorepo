/**
 * Meeting Cost Calculator — pure engine (No FX; denomination currency only).
 */

import { formatCurrencyValue, type SupportedCurrency } from '@/tools/shared/currency';
import type {
  DurationUnit,
  MeetingCostResult,
  SalaryPeriod,
} from './types';

export function roundN(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function toHours(value: number, unit: DurationUnit): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid duration');
  }
  return unit === 'hours' ? value : value / 60;
}

export function toMinutes(value: number, unit: DurationUnit): number {
  return toHours(value, unit) * 60;
}

export function annualWorkingHours(
  hoursPerDay: number,
  daysPerWeek: number,
  weeksPerYear: number
): number {
  if (
    [hoursPerDay, daysPerWeek, weeksPerYear].some(
      (v) => !Number.isFinite(v) || v <= 0
    )
  ) {
    throw new Error('Invalid working-time assumptions');
  }
  return hoursPerDay * daysPerWeek * weeksPerYear;
}

export function toHourlyRate(
  amount: number,
  period: SalaryPeriod,
  hoursPerDay: number,
  daysPerWeek: number,
  weeksPerYear: number
): number {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error('Invalid salary');
  }
  const awh = annualWorkingHours(hoursPerDay, daysPerWeek, weeksPerYear);
  switch (period) {
    case 'hourly':
      return amount;
    case 'daily':
      return amount / hoursPerDay;
    case 'weekly':
      return amount / (daysPerWeek * hoursPerDay);
    case 'monthly':
      return (amount * 12) / awh;
    case 'annual':
      return amount / awh;
  }
}

export function calculateMeetingLaborCost(
  hourlyRates: number[],
  durationMinutes: number
): number {
  const values = [...hourlyRates, durationMinutes];
  if (values.some((v) => !Number.isFinite(v) || v < 0)) {
    throw new Error('Invalid meeting cost input');
  }
  const combined = hourlyRates.reduce((s, r) => s + r, 0);
  const result = combined * (durationMinutes / 60);
  if (!Number.isFinite(result)) {
    throw new Error('Meeting cost exceeds supported range');
  }
  return result;
}

export function calculateTotalMeetingCost(
  laborCost: number,
  preparationCost: number,
  additionalCost: number
): number {
  const values = [laborCost, preparationCost, additionalCost];
  if (values.some((v) => !Number.isFinite(v) || v < 0)) {
    throw new Error('Invalid cost input');
  }
  const result = laborCost + preparationCost + additionalCost;
  if (!Number.isFinite(result)) {
    throw new Error('Meeting cost exceeds supported range');
  }
  return result;
}

export function liveLaborCost(
  combinedHourlyRate: number,
  elapsedSeconds: number
): number {
  if (
    !Number.isFinite(combinedHourlyRate) ||
    combinedHourlyRate < 0 ||
    !Number.isFinite(elapsedSeconds) ||
    elapsedSeconds < 0
  ) {
    throw new Error('Invalid live cost input');
  }
  return combinedHourlyRate * (elapsedSeconds / 3600);
}

export function countMeetingsInRange(
  startIso: string,
  endIso: string,
  meetingsPerWeek: number
): number | null {
  const a = /^(\d{4})-(\d{2})-(\d{2})$/.exec(startIso.trim());
  const b = /^(\d{4})-(\d{2})-(\d{2})$/.exec(endIso.trim());
  if (!a || !b || meetingsPerWeek < 0) return null;
  const t0 = Date.UTC(Number(a[1]), Number(a[2]) - 1, Number(a[3]));
  const t1 = Date.UTC(Number(b[1]), Number(b[2]) - 1, Number(b[3]));
  if (t1 < t0) return null;
  const days = Math.round((t1 - t0) / 86_400_000);
  const weeks = days / 7;
  return weeks * meetingsPerWeek;
}

export function computeMeetingCost(args: {
  meetingType: 'oneTime' | 'recurring';
  salaryMode: 'average' | 'individual';
  currency: SupportedCurrency;
  hoursPerDay: number;
  daysPerWeek: number;
  weeksPerYear: number;
  durationMinutes: number;
  averageSalary?: number;
  averagePeriod?: SalaryPeriod;
  attendeeCount?: number;
  individual?: { id: string; label: string; salary: number; period: SalaryPeriod }[];
  prepMode: 'organizer' | 'allAttendees' | 'custom';
  prepMinutes: number;
  organizerSalary: number;
  organizerPeriod: SalaryPeriod;
  customPrepCount: number;
  expenseMode: 'total' | 'detailed';
  supplementaryTotal: number;
  expenseItems: number[];
  recurrenceMode: 'weekly' | 'monthly' | 'yearly' | 'custom';
  meetingsPerWeek: number;
  meetingsPerYear: number;
  customMeetingCount: number;
  compare: { original: number; next: number } | null;
  efficiency: {
    plannedMin: number;
    actualMin: number;
    plannedAttendees: number;
    actualAttendees: number;
    hourly: number;
  } | null;
}): MeetingCostResult {
  const awh = annualWorkingHours(
    args.hoursPerDay,
    args.daysPerWeek,
    args.weeksPerYear
  );

  let rates: number[] = [];
  let perAttendee: MeetingCostResult['perAttendeeCosts'] = [];
  let attendeeCount = 0;
  let averageHourlyRate = 0;

  if (args.salaryMode === 'average') {
    attendeeCount = args.attendeeCount ?? 0;
    averageHourlyRate = toHourlyRate(
      args.averageSalary ?? 0,
      args.averagePeriod ?? 'hourly',
      args.hoursPerDay,
      args.daysPerWeek,
      args.weeksPerYear
    );
    rates = Array.from({ length: attendeeCount }, () => averageHourlyRate);
  } else {
    const inds = args.individual ?? [];
    attendeeCount = inds.length;
    rates = inds.map((a) =>
      toHourlyRate(
        a.salary,
        a.period,
        args.hoursPerDay,
        args.daysPerWeek,
        args.weeksPerYear
      )
    );
    averageHourlyRate =
      rates.length > 0 ? rates.reduce((s, r) => s + r, 0) / rates.length : 0;
    perAttendee = inds.map((a, i) => ({
      id: a.id,
      label: a.label,
      hourly: rates[i]!,
      cost: rates[i]! * (args.durationMinutes / 60),
    }));
  }

  const combinedHourlyRate = rates.reduce((s, r) => s + r, 0);
  const laborCost = calculateMeetingLaborCost(rates, args.durationMinutes);
  const meetingHours = args.durationMinutes / 60;

  let preparationCost = 0;
  if (args.prepMinutes > 0) {
    const prepH = args.prepMinutes / 60;
    if (args.prepMode === 'organizer') {
      const org = toHourlyRate(
        args.organizerSalary,
        args.organizerPeriod,
        args.hoursPerDay,
        args.daysPerWeek,
        args.weeksPerYear
      );
      preparationCost = org * prepH;
    } else if (args.prepMode === 'allAttendees') {
      preparationCost = combinedHourlyRate * prepH;
    } else {
      const n = Math.min(args.customPrepCount, Math.max(attendeeCount, 1));
      const rate =
        args.salaryMode === 'average'
          ? averageHourlyRate * n
          : rates.slice(0, n).reduce((s, r) => s + r, 0);
      preparationCost = rate * prepH;
    }
  }

  const additionalCost =
    args.expenseMode === 'total'
      ? args.supplementaryTotal
      : args.expenseItems.reduce((s, x) => s + x, 0);

  const totalCost = calculateTotalMeetingCost(
    laborCost,
    preparationCost,
    additionalCost
  );

  const costPerAttendee =
    attendeeCount > 0 ? totalCost / attendeeCount : null;
  const costPerMinute =
    args.durationMinutes > 0 ? totalCost / args.durationMinutes : null;
  const attendeeHours = attendeeCount * meetingHours;

  let weeklyCost: number | null = null;
  let monthlyCost: number | null = null;
  let annualCost: number | null = null;
  let periodCost: number | null = null;
  let meetingsInPeriod: number | null = null;

  if (args.meetingType === 'recurring') {
    if (args.recurrenceMode === 'weekly') {
      meetingsInPeriod = args.meetingsPerWeek;
      weeklyCost = totalCost * args.meetingsPerWeek;
      annualCost = weeklyCost * args.weeksPerYear;
      monthlyCost = annualCost / 12; // annualized month, not ×4
      periodCost = annualCost;
    } else if (args.recurrenceMode === 'monthly') {
      // Annualized: meetings/year = meetingsPerWeek * weeksPerYear, month = annual/12
      // Or interpret meetingsPerYear field as yearly count when monthly mode uses meetingsPerYear/12
      const yearly = args.meetingsPerYear;
      annualCost = totalCost * yearly;
      monthlyCost = annualCost / 12;
      weeklyCost = annualCost / args.weeksPerYear;
      meetingsInPeriod = yearly;
      periodCost = annualCost;
    } else if (args.recurrenceMode === 'yearly') {
      meetingsInPeriod = args.meetingsPerYear;
      annualCost = totalCost * args.meetingsPerYear;
      monthlyCost = annualCost / 12;
      weeklyCost = annualCost / args.weeksPerYear;
      periodCost = annualCost;
    } else {
      meetingsInPeriod = args.customMeetingCount;
      periodCost = totalCost * args.customMeetingCount;
      annualCost = null;
      monthlyCost = null;
      weeklyCost = null;
    }
  }

  let compare: MeetingCostResult['compare'] = null;
  if (args.compare) {
    const savings = args.compare.original - args.compare.next;
    const percent =
      args.compare.original > 0
        ? (savings / args.compare.original) * 100
        : null;
    compare = { savings, percent };
  }

  let efficiency: MeetingCostResult['efficiency'] = null;
  if (args.efficiency) {
    const e = args.efficiency;
    const plannedLabor =
      e.plannedAttendees * e.hourly * (e.plannedMin / 60);
    const actualLabor =
      e.actualAttendees * e.hourly * (e.actualMin / 60);
    efficiency = {
      plannedLabor,
      actualLabor,
      extraCost: actualLabor - plannedLabor,
      plannedHours: e.plannedAttendees * (e.plannedMin / 60),
      actualHours: e.actualAttendees * (e.actualMin / 60),
    };
  }

  return {
    meetingType: args.meetingType,
    salaryMode: args.salaryMode,
    currency: args.currency,
    attendeeCount,
    meetingHours,
    meetingMinutes: args.durationMinutes,
    combinedHourlyRate,
    averageHourlyRate,
    laborCost,
    preparationCost,
    additionalCost,
    totalCost,
    costPerAttendee,
    costPerMinute,
    attendeeHours,
    perAttendeeCosts: perAttendee,
    weeklyCost,
    monthlyCost,
    annualCost,
    periodCost,
    meetingsInPeriod,
    compare,
    efficiency,
    annualWorkingHours: awh,
  };
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatResultSummary(
  result: MeetingCostResult,
  pageUrl: string
): string {
  return [
    'Omega Calculators',
    'Meeting Cost Calculator',
    '',
    `Meeting Type: ${result.meetingType === 'oneTime' ? 'One-Time' : 'Recurring'}`,
    '',
    `Attendees: ${result.attendeeCount}`,
    `Duration: ${roundN(result.meetingMinutes, 2)} minutes`,
    `Average Hourly Rate: ${formatMoney(result.averageHourlyRate, result.currency)}`,
    '',
    `Labor Cost: ${formatMoney(result.laborCost, result.currency)}`,
    `Preparation Cost: ${formatMoney(result.preparationCost, result.currency)}`,
    `Additional Expenses: ${formatMoney(result.additionalCost, result.currency)}`,
    '',
    `Total Meeting Cost: ${formatMoney(result.totalCost, result.currency)}`,
    '',
    pageUrl,
  ].join('\n');
}
