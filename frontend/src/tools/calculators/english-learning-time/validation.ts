/**
 * English Learning Time — validation (pure).
 */

import {
  allocationSum,
  computeEnglishLearningTime,
} from './calculation';
import type {
  EnglishLearningTimeFieldErrors,
  EnglishLearningTimeInput,
  EnglishLearningTimeResult,
} from './types';
import { defaultAllocation } from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNumber(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

const ISO = /^\d{4}-\d{2}-\d{2}$/;

export function validateEnglishLearningTimeInputs(
  input: EnglishLearningTimeInput
): { ok: boolean; errors: EnglishLearningTimeFieldErrors } {
  const errors: EnglishLearningTimeFieldErrors = {};

  const dur = parseNumber(input.lessonDuration);
  if (trim(input.lessonDuration) === '') {
    errors.lessonDuration = 'Lesson duration is required.';
  } else if (dur === null || dur < 0) {
    errors.lessonDuration = 'Lesson duration cannot be negative.';
  } else if (dur === 0 && Number(input.lessonsPerWeek) > 0) {
    errors.lessonDuration =
      'Lesson duration must be greater than zero when lessons are scheduled.';
  }

  const lessons = parseNumber(input.lessonsPerWeek);
  if (trim(input.lessonsPerWeek) === '') {
    errors.lessonsPerWeek = 'Lessons per week are required.';
  } else if (
    lessons === null ||
    lessons < 0 ||
    !Number.isInteger(lessons) ||
    lessons > 40
  ) {
    errors.lessonsPerWeek =
      'Lessons per week must be a whole number from 0 to 40.';
  }

  if (input.showSelfStudy) {
    const sh = parseNumber(input.selfHoursPerDay);
    if (sh === null || sh < 0)
      errors.selfHoursPerDay = 'Self-study hours cannot be negative.';
    const sd = parseNumber(input.selfDaysPerWeek);
    if (sd === null || !Number.isInteger(sd) || sd < 0 || sd > 7)
      errors.selfDaysPerWeek = 'Self-study days must be 0–7.';
    const ch = parseNumber(input.conversationHoursPerWeek);
    if (ch === null || ch < 0)
      errors.conversationHoursPerWeek = 'Conversation hours cannot be negative.';
    const ph = parseNumber(input.practiceHoursPerWeek);
    if (ph === null || ph < 0)
      errors.practiceHoursPerWeek = 'Practice hours cannot be negative.';
  }

  const prog = parseNumber(input.progressPercent);
  if (trim(input.progressPercent) === '') {
    errors.progressPercent = 'Progress is required (use 0 if unknown).';
  } else if (prog === null || prog < 0 || prog > 100) {
    errors.progressPercent = 'Progress must be between 0 and 100%.';
  }

  if (!ISO.test(trim(input.startDate))) {
    errors.startDate = 'Enter a valid start date.';
  }

  if (input.showBreaks) {
    const bw = parseNumber(input.breakWeeksPerYear);
    if (bw === null || bw < 0 || bw > 51)
      errors.breakWeeksPerYear = 'Break weeks per year must be 0–51.';
    const vw = parseNumber(input.vacationWeeks);
    if (vw === null || vw < 0)
      errors.vacationWeeks = 'Vacation weeks cannot be negative.';
    const mw = parseNumber(input.missedWeeks);
    if (mw === null || mw < 0)
      errors.missedWeeks = 'Missed weeks cannot be negative.';
  }

  if (input.showReverse && trim(input.targetDate) !== '') {
    if (!ISO.test(trim(input.targetDate))) {
      errors.targetDate = 'Enter a valid target date.';
    } else if (input.targetDate < input.startDate) {
      errors.targetDate = 'Target date must be on or after the start date.';
    }
  }

  const days = parseNumber(input.studyDaysPerWeek);
  if (trim(input.studyDaysPerWeek) === '') {
    errors.studyDaysPerWeek = 'Study days per week are required.';
  } else if (days === null || !Number.isInteger(days) || days < 1 || days > 7) {
    errors.studyDaysPerWeek = 'Study days must be an integer from 1 to 7.';
  }

  for (const [key, label] of [
    ['lightHours', 'Light'],
    ['regularHours', 'Regular'],
    ['intensiveHours', 'Intensive'],
    ['veryIntensiveHours', 'Very intensive'],
  ] as const) {
    const n = parseNumber(input[key]);
    if (n === null || n < 0)
      errors[key] = `${label} weekly hours cannot be negative.`;
  }

  if (input.showPlan) {
    const sum = allocationSum(input.allocation);
    if (Math.abs(sum - 100) > 0.01) {
      errors.allocation = `Study allocation must total 100% (currently ${sum}%).`;
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateEnglishLearningTime(
  input: EnglishLearningTimeInput
): {
  errors: EnglishLearningTimeFieldErrors;
  result: EnglishLearningTimeResult | null;
} {
  const { ok, errors } = validateEnglishLearningTimeInputs(input);
  if (!ok) return { errors, result: null };

  const num = (raw: string) => parseNumber(raw)!;
  const optNum = (raw: string, fallback: number) =>
    trim(raw) === '' ? fallback : parseNumber(raw)!;

  try {
    const result = computeEnglishLearningTime({
      lessonDuration: num(input.lessonDuration),
      lessonUnit: input.lessonUnit,
      lessonsPerWeek: num(input.lessonsPerWeek),
      selfHoursPerDay: optNum(input.selfHoursPerDay, 0),
      selfDaysPerWeek: optNum(input.selfDaysPerWeek, 0),
      conversationHours: optNum(input.conversationHoursPerWeek, 0),
      practiceHours: optNum(input.practiceHoursPerWeek, 0),
      includeSelf: input.showSelfStudy,
      hourProfile: input.hourProfile,
      currentLevel: input.currentLevel,
      targetLevel: input.targetLevel,
      progressPercent: num(input.progressPercent),
      startDate: input.startDate.trim(),
      breakWeeksPerYear: optNum(input.breakWeeksPerYear, 0),
      vacationWeeks: optNum(input.vacationWeeks, 0),
      missedWeeks: optNum(input.missedWeeks, 0),
      includeBreaks: input.showBreaks,
      targetDate:
        input.showReverse && trim(input.targetDate)
          ? input.targetDate.trim()
          : null,
      studyDaysPerWeek: num(input.studyDaysPerWeek),
      lightHours: num(input.lightHours),
      regularHours: num(input.regularHours),
      intensiveHours: num(input.intensiveHours),
      veryIntensiveHours: num(input.veryIntensiveHours),
      allocation: input.showPlan
        ? input.allocation
        : defaultAllocation(input.emphasis),
    });
    return { errors: {}, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
