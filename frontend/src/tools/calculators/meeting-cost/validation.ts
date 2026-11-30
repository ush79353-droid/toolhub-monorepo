/**
 * Meeting Cost Calculator — validation + evaluate (pure).
 */

import { computeMeetingCost, toMinutes } from './calculation';
import type {
  DurationUnit,
  MeetingCostFieldErrors,
  MeetingCostInput,
  MeetingCostResult,
  SalaryPeriod,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNonNeg(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function parseIntNonNeg(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validateMeetingCostInputs(input: MeetingCostInput): {
  ok: boolean;
  errors: MeetingCostFieldErrors;
} {
  const errors: MeetingCostFieldErrors = {};

  const hpd = parseNonNeg(input.hoursPerDay);
  if (hpd === null || hpd <= 0) {
    errors.hoursPerDay = 'Hours per day must be greater than zero.';
  }
  const dpw = parseNonNeg(input.daysPerWeek);
  if (dpw === null || dpw <= 0 || dpw > 7) {
    errors.daysPerWeek = 'Working days per week must be 1–7.';
  }
  const wpy = parseNonNeg(input.weeksPerYear);
  if (wpy === null || wpy <= 0) {
    errors.weeksPerYear = 'Working weeks per year must be greater than zero.';
  }

  if (input.salaryMode === 'average') {
    const sal = parseNonNeg(input.averageSalary);
    if (sal === null || sal < 0) {
      errors.averageSalary = 'Average salary must be a nonnegative number.';
    }
    const n = parseIntNonNeg(input.attendeeCount);
    if (n === null || n < 0) {
      errors.attendeeCount =
        'Attendee count must be a nonnegative whole number.';
    }
  } else {
    if (input.attendees.length === 0) {
      errors.attendees = 'Add at least one attendee.';
    }
    input.attendees.forEach((a, i) => {
      const s = parseNonNeg(a.salary);
      if (s === null || s < 0) {
        errors[`attendee-${a.id}`] = `Attendee ${i + 1} salary is invalid.`;
      }
    });
  }

  const dur = parseNonNeg(input.durationValue);
  if (dur === null || dur < 0) {
    errors.durationValue = 'Meeting duration must be nonnegative.';
  }

  const prep = parseNonNeg(input.prepValue);
  if (prep === null || prep < 0) {
    errors.prepValue = 'Preparation time must be nonnegative.';
  }
  if (input.prepMode === 'organizer') {
    const o = parseNonNeg(input.organizerSalary);
    if (o === null || o < 0) {
      errors.organizerSalary = 'Organizer salary must be nonnegative.';
    }
  }
  if (input.prepMode === 'custom') {
    const c = parseIntNonNeg(input.customPrepCount);
    if (c === null || c < 0) {
      errors.customPrepCount = 'Prep count must be a nonnegative integer.';
    }
  }

  if (input.expenseMode === 'total') {
    const t = parseNonNeg(input.supplementaryTotal);
    if (t === null || t < 0) {
      errors.supplementaryTotal = 'Supplementary cost must be nonnegative.';
    }
  } else {
    input.expenses.forEach((e) => {
      const a = parseNonNeg(e.amount);
      if (a === null || a < 0) {
        errors[`expense-${e.id}`] = `Expense "${e.label}" is invalid.`;
      }
    });
  }

  if (input.meetingType === 'recurring') {
    if (input.recurrenceMode === 'weekly') {
      const m = parseNonNeg(input.meetingsPerWeek);
      if (m === null || m < 0) {
        errors.meetingsPerWeek = 'Meetings per week must be nonnegative.';
      }
    } else if (
      input.recurrenceMode === 'monthly' ||
      input.recurrenceMode === 'yearly'
    ) {
      const m = parseNonNeg(input.meetingsPerYear);
      if (m === null || m < 0) {
        errors.meetingsPerYear = 'Meetings per year must be nonnegative.';
      }
    } else {
      const m = parseIntNonNeg(input.customMeetingCount);
      if (m === null || m < 0) {
        errors.customMeetingCount =
          'Custom meeting count must be a nonnegative integer.';
      }
    }
  }

  if (input.showCompare) {
    const o = parseNonNeg(input.compareOriginal);
    const n = parseNonNeg(input.compareNew);
    if (o === null || o < 0) errors.compareOriginal = 'Invalid original cost.';
    if (n === null || n < 0) errors.compareNew = 'Invalid new cost.';
  }

  if (input.showEfficiency) {
    for (const [raw, key, label] of [
      [input.plannedDurationMin, 'plannedDurationMin', 'Planned duration'],
      [input.actualDurationMin, 'actualDurationMin', 'Actual duration'],
      [input.efficiencyHourly, 'efficiencyHourly', 'Hourly rate'],
    ] as const) {
      const v = parseNonNeg(raw);
      if (v === null || v < 0) errors[key] = `${label} must be nonnegative.`;
    }
    for (const [raw, key] of [
      [input.plannedAttendees, 'plannedAttendees'],
      [input.actualAttendees, 'actualAttendees'],
    ] as const) {
      const v = parseIntNonNeg(raw);
      if (v === null || v < 0) {
        errors[key] = 'Attendee counts must be nonnegative integers.';
      }
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateMeetingCost(input: MeetingCostInput): {
  errors: MeetingCostFieldErrors;
  result: MeetingCostResult | null;
} {
  const { ok, errors } = validateMeetingCostInputs(input);
  if (!ok) return { errors, result: null };

  const hoursPerDay = parseNonNeg(input.hoursPerDay)!;
  const daysPerWeek = parseNonNeg(input.daysPerWeek)!;
  const weeksPerYear = parseNonNeg(input.weeksPerYear)!;
  const durationMinutes = toMinutes(
    parseNonNeg(input.durationValue)!,
    input.durationUnit as DurationUnit
  );
  const prepMinutes = toMinutes(
    parseNonNeg(input.prepValue)!,
    input.prepUnit as DurationUnit
  );

  const result = computeMeetingCost({
    meetingType: input.meetingType,
    salaryMode: input.salaryMode,
    currency: input.currency,
    hoursPerDay,
    daysPerWeek,
    weeksPerYear,
    durationMinutes,
    averageSalary:
      input.salaryMode === 'average'
        ? parseNonNeg(input.averageSalary)!
        : undefined,
    averagePeriod: input.averagePeriod as SalaryPeriod,
    attendeeCount:
      input.salaryMode === 'average'
        ? parseIntNonNeg(input.attendeeCount)!
        : undefined,
    individual:
      input.salaryMode === 'individual'
        ? input.attendees.map((a) => ({
            id: a.id,
            label: a.label,
            salary: parseNonNeg(a.salary)!,
            period: a.period,
          }))
        : undefined,
    prepMode: input.prepMode,
    prepMinutes,
    organizerSalary: parseNonNeg(input.organizerSalary) ?? 0,
    organizerPeriod: input.organizerPeriod,
    customPrepCount: parseIntNonNeg(input.customPrepCount) ?? 0,
    expenseMode: input.expenseMode,
    supplementaryTotal: parseNonNeg(input.supplementaryTotal) ?? 0,
    expenseItems: input.expenses.map((e) => parseNonNeg(e.amount) ?? 0),
    recurrenceMode: input.recurrenceMode,
    meetingsPerWeek: parseNonNeg(input.meetingsPerWeek) ?? 0,
    meetingsPerYear: parseNonNeg(input.meetingsPerYear) ?? 0,
    customMeetingCount: parseIntNonNeg(input.customMeetingCount) ?? 0,
    compare: input.showCompare
      ? {
          original: parseNonNeg(input.compareOriginal)!,
          next: parseNonNeg(input.compareNew)!,
        }
      : null,
    efficiency: input.showEfficiency
      ? {
          plannedMin: parseNonNeg(input.plannedDurationMin)!,
          actualMin: parseNonNeg(input.actualDurationMin)!,
          plannedAttendees: parseIntNonNeg(input.plannedAttendees)!,
          actualAttendees: parseIntNonNeg(input.actualAttendees)!,
          hourly: parseNonNeg(input.efficiencyHourly)!,
        }
      : null,
  });

  return { errors: {}, result };
}
