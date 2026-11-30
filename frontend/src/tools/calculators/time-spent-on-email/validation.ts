/**
 * Time Spent on Email — validation (pure).
 */

import {
  computeTimeSpentOnEmail,
  MAX_CHECKS_PER_DAY,
  MAX_EMAILS_PER_DAY,
} from './calculation';
import type {
  TimeSpentOnEmailFieldErrors,
  TimeSpentOnEmailInput,
  TimeSpentOnEmailResult,
} from './types';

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

function requireNonnegInt(
  raw: string,
  label: string,
  max: number
): { value: number | null; error?: string } {
  if (trim(raw) === '') return { value: null, error: `${label} is required.` };
  const n = parseNumber(raw);
  if (n === null || n < 0)
    return { value: null, error: `${label} cannot be negative.` };
  if (!Number.isInteger(n))
    return { value: null, error: `${label} must be a whole number.` };
  if (n > max)
    return { value: null, error: `${label} exceeds the supported maximum.` };
  return { value: n };
}

function requireNonneg(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  if (trim(raw) === '') return { value: null, error: `${label} is required.` };
  const n = parseNumber(raw);
  if (n === null || n < 0)
    return { value: null, error: `${label} cannot be negative.` };
  return { value: n };
}

export function validateTimeSpentOnEmailInputs(
  input: TimeSpentOnEmailInput
): {
  ok: boolean;
  errors: TimeSpentOnEmailFieldErrors;
} {
  const errors: TimeSpentOnEmailFieldErrors = {};

  const received = requireNonnegInt(
    input.emailsReceived,
    'Emails received',
    MAX_EMAILS_PER_DAY
  );
  if (received.error) errors.emailsReceived = received.error;

  const pct = requireNonneg(input.percentRead, 'Percent read');
  if (pct.error) errors.percentRead = pct.error;
  else if (pct.value != null && pct.value > 100)
    errors.percentRead = 'Percent read cannot exceed 100.';

  const checks = requireNonnegInt(
    input.checksPerDay,
    'Inbox checks',
    MAX_CHECKS_PER_DAY
  );
  if (checks.error) errors.checksPerDay = checks.error;

  const rt = requireNonneg(input.readTime, 'Reading time');
  if (rt.error) errors.readTime = rt.error;

  const replies = requireNonnegInt(
    input.repliesPerDay,
    'Replies',
    MAX_EMAILS_PER_DAY
  );
  if (replies.error) errors.repliesPerDay = replies.error;

  const rpt = requireNonneg(input.replyTime, 'Reply time');
  if (rpt.error) errors.replyTime = rpt.error;

  const neu = requireNonnegInt(
    input.newEmailsPerDay,
    'New emails',
    MAX_EMAILS_PER_DAY
  );
  if (neu.error) errors.newEmailsPerDay = neu.error;

  const net = requireNonneg(input.newEmailTime, 'New email writing time');
  if (net.error) errors.newEmailTime = net.error;

  const co = requireNonneg(input.checkOverhead, 'Check overhead');
  if (co.error) errors.checkOverhead = co.error;

  const wd = parseNumber(input.workDaysPerWeek);
  if (trim(input.workDaysPerWeek) === '') {
    errors.workDaysPerWeek = 'Working days per week are required.';
  } else if (wd === null || !Number.isInteger(wd) || wd < 1 || wd > 7) {
    errors.workDaysPerWeek = 'Working days must be an integer from 1 to 7.';
  }

  const ww = parseNumber(input.workWeeksPerYear);
  if (trim(input.workWeeksPerYear) === '') {
    errors.workWeeksPerYear = 'Working weeks per year are required.';
  } else if (ww === null || !Number.isInteger(ww) || ww < 1 || ww > 52) {
    errors.workWeeksPerYear = 'Working weeks must be an integer from 1 to 52.';
  }

  const wh = parseNumber(input.workHoursPerDay);
  if (trim(input.workHoursPerDay) === '') {
    errors.workHoursPerDay = 'Work hours per day are required.';
  } else if (wh === null || wh <= 0 || wh > 24) {
    errors.workHoursPerDay =
      'Work hours must be greater than 0 and at most 24.';
  }

  const age = parseNumber(input.currentAge);
  const retire = parseNumber(input.retirementAge);
  if (trim(input.currentAge) !== '') {
    if (age === null || age < 0 || age > 120)
      errors.currentAge = 'Enter a valid current age.';
  }
  if (trim(input.retirementAge) !== '') {
    if (retire === null || retire < 0 || retire > 120)
      errors.retirementAge = 'Enter a valid retirement age.';
  }
  if (
    age != null &&
    retire != null &&
    trim(input.currentAge) !== '' &&
    trim(input.retirementAge) !== '' &&
    retire < age
  ) {
    errors.retirementAge =
      'Retirement age cannot be earlier than current age.';
  }

  if (input.showSavings) {
    const sv = requireNonneg(input.savingsValue, 'Savings value');
    if (sv.error) errors.savingsValue = sv.error;
    else if (
      input.savingsMode === 'percent' &&
      sv.value != null &&
      sv.value > 100
    ) {
      errors.savingsValue = 'Percent reduction cannot exceed 100.';
    }
  }

  if (input.showMoney) {
    const hr = requireNonneg(input.hourlyRate, 'Hourly rate');
    if (hr.error) errors.hourlyRate = hr.error;
  }

  if (input.showScenarios && input.scenarioFewerEmails) {
    const fp = requireNonneg(input.fewerEmailsPercent, 'Fewer-emails percent');
    if (fp.error) errors.fewerEmailsPercent = fp.error;
    else if (fp.value != null && fp.value > 100)
      errors.fewerEmailsPercent = 'Percent cannot exceed 100.';
  }
  if (input.showScenarios && input.scenarioTemplates) {
    const tp = requireNonneg(
      input.templateWriteReducePercent,
      'Template reduction'
    );
    if (tp.error) errors.templateWriteReducePercent = tp.error;
    else if (tp.value != null && tp.value > 100)
      errors.templateWriteReducePercent = 'Percent cannot exceed 100.';
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateTimeSpentOnEmail(input: TimeSpentOnEmailInput): {
  errors: TimeSpentOnEmailFieldErrors;
  result: TimeSpentOnEmailResult | null;
} {
  const { ok, errors } = validateTimeSpentOnEmailInputs(input);
  if (!ok) return { errors, result: null };

  const num = (raw: string) => parseNumber(raw)!;
  const opt = (raw: string): number | null =>
    trim(raw) === '' ? null : parseNumber(raw);

  try {
    const result = computeTimeSpentOnEmail({
      emailsReceived: num(input.emailsReceived),
      percentRead: num(input.percentRead),
      checks: num(input.checksPerDay),
      readValue: num(input.readTime),
      readUnit: input.readUnit,
      replies: num(input.repliesPerDay),
      replyValue: num(input.replyTime),
      replyUnit: input.replyUnit,
      newEmails: num(input.newEmailsPerDay),
      newEmailValue: num(input.newEmailTime),
      newEmailUnit: input.newEmailUnit,
      checkOverheadValue: num(input.checkOverhead),
      checkOverheadUnit: input.checkOverheadUnit,
      workDays: num(input.workDaysPerWeek),
      workWeeks: num(input.workWeeksPerYear),
      workHoursPerDay: num(input.workHoursPerDay),
      currentAge: opt(input.currentAge),
      retirementAge: opt(input.retirementAge),
      emailStartAge: opt(input.emailStartAge),
      lifeExpectancy: opt(input.lifeExpectancy),
      savingsMode: input.savingsMode,
      savingsValue: input.showSavings ? num(input.savingsValue) : 0,
      includeSavings: input.showSavings,
      hourlyRate: input.showMoney ? num(input.hourlyRate) : null,
      currency: input.currency,
      pagesPerHour: input.showComparisons ? opt(input.pagesPerHour) : null,
      bookPages: input.showComparisons ? opt(input.bookPages) : null,
      exerciseMinutes: input.showComparisons
        ? opt(input.exerciseMinutes)
        : null,
      courseHours: input.showComparisons ? opt(input.courseHours) : null,
      movieMinutes: input.showComparisons ? opt(input.movieMinutes) : null,
      scenario: input.showScenarios
        ? {
            fewerChecks: input.scenarioFewerChecks,
            fasterRead: input.scenarioFasterRead,
            fewerEmails: input.scenarioFewerEmails,
            fewerEmailsPercent: num(input.fewerEmailsPercent || '0'),
            templates: input.scenarioTemplates,
            templateWriteReducePercent: num(
              input.templateWriteReducePercent || '0'
            ),
          }
        : null,
    });
    return { errors: {}, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
