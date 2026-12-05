import {
  calculateDailySocialMediaMinutes,
  calculateSocialMediaTimeAlternatives,
  durationToDays,
  toMinutes,
} from './calculation';
import {
  DAYS_PER_YEAR,
  type SocialMediaFieldErrors,
  type SocialMediaTimeAlternativesInput,
  type SocialMediaTimeAlternativesResult,
} from './types';

const CHECKS_MAX = 500;
const PERIOD_VALUE_MAX = 100;

function parseNonNeg(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `${label} must be a number.` };
  }
  if (n < 0) {
    return { value: null, error: `${label} cannot be negative.` };
  }
  return { value: n };
}

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const p = parseNonNeg(raw, label, true);
  if (p.error) return p;
  if (p.value == null || p.value <= 0) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return p;
}

export function evaluateSocialMediaTimeAlternatives(
  input: SocialMediaTimeAlternativesInput
): {
  errors: SocialMediaFieldErrors;
  result: SocialMediaTimeAlternativesResult | null;
} {
  const errors: SocialMediaFieldErrors = {};

  let dailyMinutes: number | null = null;

  if (input.usageMode === 'checkins') {
    const checks = parseNonNeg(input.checksPerDay, 'checks per day', true);
    if (checks.error) errors.checksPerDay = checks.error;
    else if (checks.value != null) {
      if (!Number.isInteger(checks.value)) {
        errors.checksPerDay = 'Checks per day must be a whole number.';
      } else if (checks.value > CHECKS_MAX) {
        errors.checksPerDay = `Checks per day cannot exceed ${CHECKS_MAX}.`;
      }
    }

    const perCheck = parseNonNeg(
      input.timePerCheck,
      'average time per check',
      true
    );
    if (perCheck.error) errors.timePerCheck = perCheck.error;

    if (
      checks.value != null &&
      perCheck.value != null &&
      !errors.checksPerDay &&
      !errors.timePerCheck
    ) {
      dailyMinutes = calculateDailySocialMediaMinutes(
        checks.value,
        toMinutes(perCheck.value, input.timePerCheckUnit)
      );
    }
  } else {
    const direct = parseNonNeg(
      input.directDailyMinutes,
      'average daily social media time (minutes)',
      true
    );
    if (direct.error) errors.directDailyMinutes = direct.error;
    else if (direct.value != null && direct.value > 24 * 60) {
      errors.directDailyMinutes =
        'Daily usage cannot exceed 1,440 minutes (24 hours).';
    } else {
      dailyMinutes = direct.value;
    }
  }

  const period = parsePositive(input.periodValue, 'time period');
  if (period.error) errors.periodValue = period.error;
  else if (period.value != null && period.value > PERIOD_VALUE_MAX) {
    errors.periodValue =
      'Period value is unusually large—use a smaller number or a larger unit.';
  }

  const reduction = parseNonNeg(
    input.reductionPercent,
    'reduction percentage',
    true
  );
  if (reduction.error) errors.reductionPercent = reduction.error;
  else if (reduction.value != null && reduction.value > 100) {
    errors.reductionPercent = 'Reduction cannot exceed 100%.';
  }

  const allocKeys = [
    ['allocReading', 'reading allocation'],
    ['allocProject', 'project allocation'],
    ['allocFitness', 'fitness allocation'],
    ['allocLanguage', 'language allocation'],
    ['allocGuitar', 'guitar allocation'],
    ['allocCustom', 'custom allocation'],
  ] as const;

  const allocValues: Record<string, number> = {};
  for (const [key, label] of allocKeys) {
    const a = parseNonNeg(input[key], label, true);
    if (a.error) errors[key] = a.error;
    else if (a.value != null && a.value > 100) {
      errors[key] = `${label} cannot exceed 100%.`;
    } else if (a.value != null) {
      allocValues[key] = a.value;
    }
  }

  const allocSum = Object.values(allocValues).reduce((s, n) => s + n, 0);
  if (
    Object.keys(allocValues).length === allocKeys.length &&
    allocSum > 100 + 1e-9
  ) {
    errors.allocation =
      'Activity allocations total more than 100%. Reduce one or more percentages.';
  }

  const wpm = parsePositive(input.readingWpm, 'reading speed');
  if (wpm.error) errors.readingWpm = wpm.error;
  const wpp = parsePositive(input.wordsPerPage, 'words per page');
  if (wpp.error) errors.wordsPerPage = wpp.error;
  const ppb = parsePositive(input.pagesPerBook, 'pages per book');
  if (ppb.error) errors.pagesPerBook = ppb.error;

  const projectHrs = parsePositive(
    input.projectHoursRequired,
    'hours required per project'
  );
  if (projectHrs.error) errors.projectHoursRequired = projectHrs.error;

  const weight = parsePositive(input.bodyWeightKg, 'body weight');
  if (weight.error) errors.bodyWeightKg = weight.error;
  const session = parsePositive(input.sessionMinutes, 'session length');
  if (session.error) errors.sessionMinutes = session.error;

  let customMetVal = 4;
  if (input.fitnessActivity === 'custom') {
    const cm = parsePositive(input.customMet, 'custom MET');
    if (cm.error) errors.customMet = cm.error;
    else if (cm.value != null) customMetVal = cm.value;
  }

  const langGoal = parsePositive(
    input.languageGoalHours,
    'language study-hour goal'
  );
  if (langGoal.error) errors.languageGoalHours = langGoal.error;

  const guitarGoal = parsePositive(
    input.guitarGoalHours,
    'guitar practice-hour goal'
  );
  if (guitarGoal.error) errors.guitarGoalHours = guitarGoal.error;
  const guitarSession = parsePositive(
    input.guitarSessionMinutes,
    'guitar session length'
  );
  if (guitarSession.error) errors.guitarSessionMinutes = guitarSession.error;

  const customSession = parsePositive(
    input.customSessionMinutes,
    'custom session length'
  );
  if (customSession.error) errors.customSessionMinutes = customSession.error;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    dailyMinutes == null ||
    period.value == null ||
    reduction.value == null ||
    wpm.value == null ||
    wpp.value == null ||
    ppb.value == null ||
    projectHrs.value == null ||
    weight.value == null ||
    session.value == null ||
    langGoal.value == null ||
    guitarGoal.value == null ||
    guitarSession.value == null ||
    customSession.value == null
  ) {
    return { errors, result: null };
  }

  let periodDays: number;
  try {
    periodDays = durationToDays(period.value, input.periodUnit);
  } catch {
    errors.periodValue = 'Invalid time period.';
    return { errors, result: null };
  }

  if (periodDays > DAYS_PER_YEAR * 10) {
    errors.periodValue = 'Period cannot exceed about 10 average years.';
    return { errors, result: null };
  }

  const result = calculateSocialMediaTimeAlternatives({
    dailyMinutes,
    periodDays,
    reductionPercent: reduction.value,
    allocReading: allocValues.allocReading,
    allocProject: allocValues.allocProject,
    allocFitness: allocValues.allocFitness,
    allocLanguage: allocValues.allocLanguage,
    allocGuitar: allocValues.allocGuitar,
    allocCustom: allocValues.allocCustom,
    readingWpm: wpm.value,
    wordsPerPage: wpp.value,
    pagesPerBook: ppb.value,
    projectHoursRequired: projectHrs.value,
    fitnessActivity: input.fitnessActivity,
    bodyWeightKg: weight.value,
    customMet: customMetVal,
    sessionMinutes: session.value,
    languageGoalHours: langGoal.value,
    guitarGoalHours: guitarGoal.value,
    guitarSessionMinutes: guitarSession.value,
    customName: input.customName,
    customSessionMinutes: customSession.value,
  });

  return { errors, result };
}
