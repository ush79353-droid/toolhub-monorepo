/**
 * Deadline Calculator — input validation (pure).
 */

import {
  buildDeadlineResult,
  computeDaysBetween,
  computeDeadline,
  findStartDate,
  holidaySet,
  isValidIsoDate,
  MAX_DAY_SPAN,
  normalizeHolidays,
  weekendSet,
} from './calculation';
import type {
  DeadlineFieldErrors,
  DeadlineInput,
  DeadlineResult,
  DurationUnit,
  Weekday,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNonnegInt(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) && Number.isInteger(n) ? n : null;
}

function maxForUnit(unit: DurationUnit): number {
  if (unit === 'days') return MAX_DAY_SPAN;
  if (unit === 'weeks') return Math.floor(MAX_DAY_SPAN / 7);
  if (unit === 'months') return 1200;
  return 100;
}

export function validateDeadlineInputs(input: DeadlineInput): {
  ok: boolean;
  errors: DeadlineFieldErrors;
} {
  const errors: DeadlineFieldErrors = {};

  if (input.calcMode === 'daysBetween') {
    if (!trim(input.startDate)) {
      errors.startDate = 'Please select a valid start date.';
    } else if (!isValidIsoDate(input.startDate)) {
      errors.startDate = 'Please select a valid start date.';
    }
    if (!trim(input.endDate)) {
      errors.endDate = 'Please select a valid end date.';
    } else if (!isValidIsoDate(input.endDate)) {
      errors.endDate = 'Please select a valid end date.';
    }
  } else if (input.calcMode === 'findStart') {
    // deadline stored in startDate field for findStart UI simplicity
    if (!trim(input.startDate)) {
      errors.startDate = 'Please select a valid deadline date.';
    } else if (!isValidIsoDate(input.startDate)) {
      errors.startDate = 'Please select a valid deadline date.';
    }
  } else {
    if (!trim(input.startDate)) {
      errors.startDate = 'Please select a valid start date.';
    } else if (!isValidIsoDate(input.startDate)) {
      errors.startDate = 'Please select a valid start date.';
    }
  }

  if (input.calcMode !== 'daysBetween') {
    const dur = parseNonnegInt(input.duration);
    if (trim(input.duration) === '') {
      errors.duration = 'Enter a nonnegative duration.';
    } else if (dur === null) {
      errors.duration = 'Enter a nonnegative duration.';
    } else if (dur > maxForUnit(input.unit)) {
      errors.duration = 'Duration exceeds the supported date range.';
    }

    if (input.dayType === 'business' && (input.unit === 'months' || input.unit === 'years')) {
      errors.duration =
        'Business-day mode supports Days or Weeks only (weeks = 7 business-day steps each).';
    }
  }

  if (input.dayType === 'business' || input.adjustment !== 'none') {
    const unique = new Set(input.weekendDays);
    if (unique.size >= 7) {
      errors.weekendDays = 'Select at least one working day.';
    }
  }

  for (const h of input.customHolidays) {
    if (h && !isValidIsoDate(h)) {
      errors.customHolidays = 'Each holiday must be a valid date.';
      break;
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

function businessDuration(input: DeadlineInput, duration: number): number {
  if (input.dayType !== 'business') return duration;
  if (input.unit === 'weeks') return duration * 7;
  return duration;
}

export function evaluateDeadline(input: DeadlineInput): {
  errors: DeadlineFieldErrors;
  result: DeadlineResult | null;
} {
  const { ok, errors } = validateDeadlineInputs(input);
  if (!ok) return { errors, result: null };

  const weekends = weekendSet(input.weekendDays as Weekday[]);
  const holidays = holidaySet(normalizeHolidays(input.customHolidays));

  try {
    if (input.calcMode === 'daysBetween') {
      const result = computeDaysBetween({
        startIso: input.startDate.trim(),
        endIso: input.endDate.trim(),
        weekends,
        holidays,
      });
      return { errors: {}, result };
    }

    const duration = parseNonnegInt(input.duration)!;
    const bizDuration = businessDuration(input, duration);
    const unit =
      input.dayType === 'business' ? 'days' : input.unit;

    if (input.calcMode === 'findStart') {
      const partial = findStartDate({
        deadlineIso: input.startDate.trim(),
        duration: bizDuration,
        unit,
        dayType: input.dayType,
        direction: input.direction,
        includeStart: input.includeStart,
        weekends,
        holidays,
      });
      const result = buildDeadlineResult('findStart', {
        ...partial,
        explanation: `Required start date: ${partial.resultDateDisplay}.`,
      });
      return { errors: {}, result };
    }

    const partial = computeDeadline({
      startIso: input.startDate.trim(),
      duration: bizDuration,
      unit,
      dayType: input.dayType,
      direction: input.direction,
      includeStart: input.includeStart,
      weekends,
      holidays,
      adjustment: input.adjustment,
    });
    return {
      errors: {},
      result: buildDeadlineResult('deadline', partial),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
