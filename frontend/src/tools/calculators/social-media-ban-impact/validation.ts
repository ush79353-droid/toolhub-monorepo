import { computeImpact, toDailyHours } from './calculation';
import {
  MAX_DAILY_HOURS,
  type SocialMediaBanImpactFieldErrors,
  type SocialMediaBanImpactInput,
  type SocialMediaBanImpactResult,
} from './types';

function parseNum(
  raw: string,
  label: string,
  opts: { min?: number; max?: number; allowEmpty?: boolean } = {}
): { ok: true; value: number } | { ok: false; error: string } | { ok: true; value: null } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    if (opts.allowEmpty) return { ok: true, value: null };
    return { ok: false, error: `${label} is required.` };
  }
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be finite.` };
  }
  if (opts.min != null && value < opts.min) {
    return { ok: false, error: `${label} must be at least ${opts.min}.` };
  }
  if (opts.max != null && value > opts.max) {
    return { ok: false, error: `${label} must be at most ${opts.max}.` };
  }
  return { ok: true, value };
}

export function validateSocialMediaBanImpactInputs(
  input: SocialMediaBanImpactInput
): { ok: boolean; errors: SocialMediaBanImpactFieldErrors } {
  const errors: SocialMediaBanImpactFieldErrors = {};

  const days = parseNum(input.daysUsedPerWeek, 'Days used per week', {
    min: 0,
    max: 7,
  });
  if (!days.ok) errors.daysUsedPerWeek = days.error;

  const reduction = parseNum(input.reductionPercent, 'Reduction percentage', {
    min: 0,
    max: 100,
  });
  if (!reduction.ok) errors.reductionPercent = reduction.error;

  const workH = parseNum(input.workingHoursPerDay, 'Working hours per day', {
    min: 0.01,
    max: 24,
  });
  if (!workH.ok) errors.workingHoursPerDay = workH.error;

  if (input.periodKind === 'custom') {
    const custom = parseNum(input.customDays, 'Custom days', {
      min: 1,
      max: 36500,
    });
    if (!custom.ok) errors.customDays = custom.error;
  }

  let dailyHours = 0;
  if (input.usePlatformBreakdown) {
    if (input.platforms.length === 0) {
      errors.platforms = 'Add at least one platform or turn off breakdown.';
    }
    let sum = 0;
    input.platforms.forEach((row, i) => {
      if (!row.name.trim()) {
        errors[`platformName${i}`] = 'Platform name is required.';
      }
      const v = parseNum(row.dailyValue, `${row.name || 'Platform'} usage`, {
        min: 0,
        max: MAX_DAILY_HOURS,
      });
      if (!v.ok) {
        errors[`platformValue${i}`] = v.error;
      } else if (v.value != null) {
        sum += toDailyHours(v.value, input.dailyUnit);
      }
    });
    if (sum > MAX_DAILY_HOURS) {
      errors.platforms = `Combined daily usage cannot exceed ${MAX_DAILY_HOURS} hours (avoid double-counting overlapping sessions).`;
    }
    dailyHours = sum;
  } else {
    const daily = parseNum(input.dailyUsage, 'Daily social media usage', {
      min: 0,
      max: input.dailyUnit === 'minutes' ? MAX_DAILY_HOURS * 60 : MAX_DAILY_HOURS,
    });
    if (!daily.ok) {
      errors.dailyUsage = daily.error;
    } else if (daily.value != null) {
      dailyHours = toDailyHours(daily.value, input.dailyUnit);
      if (dailyHours > MAX_DAILY_HOURS) {
        errors.dailyUsage = `Daily usage cannot exceed ${MAX_DAILY_HOURS} hours.`;
      }
    }
  }

  if (input.showValuation) {
    const rate = parseNum(input.hourlyValue, 'Hourly value of time', {
      min: 0,
    });
    if (!rate.ok) errors.hourlyValue = rate.error;
    const realloc = parseNum(
      input.reallocationPercent,
      'Reallocation percentage',
      { min: 0, max: 100 }
    );
    if (!realloc.ok) errors.reallocationPercent = realloc.error;
  }

  if (input.mode === 'group') {
    const g = parseNum(input.groupSize, 'Group size', { min: 1, max: 1_000_000 });
    if (!g.ok) errors.groupSize = g.error;
  }

  if (input.age.trim()) {
    const age = parseNum(input.age, 'Age', { min: 1, max: 120 });
    if (!age.ok) errors.age = age.error;
  }

  // silence unused for TS when platforms empty path
  void dailyHours;

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateSocialMediaBanImpact(
  input: SocialMediaBanImpactInput
): {
  errors: SocialMediaBanImpactFieldErrors;
  result: SocialMediaBanImpactResult | null;
} {
  const { ok, errors } = validateSocialMediaBanImpactInputs(input);
  if (!ok) return { errors, result: null };

  try {
    let dailyHours = 0;
    const platformHours: { name: string; dailyHours: number }[] = [];

    if (input.usePlatformBreakdown) {
      for (const row of input.platforms) {
        const h = toDailyHours(Number(row.dailyValue), input.dailyUnit);
        platformHours.push({ name: row.name.trim(), dailyHours: h });
        dailyHours += h;
      }
    } else {
      dailyHours = toDailyHours(Number(input.dailyUsage), input.dailyUnit);
    }

    const hourly =
      input.showValuation && input.hourlyValue.trim() !== ''
        ? Number(input.hourlyValue)
        : null;

    const result = computeImpact({
      mode: input.mode,
      dailyHours,
      daysPerWeek: Number(input.daysUsedPerWeek),
      reductionPercent: Number(input.reductionPercent),
      periodKind: input.periodKind,
      customDays: Number(input.customDays || 365),
      workingHoursPerDay: Number(input.workingHoursPerDay),
      platforms: platformHours,
      showValuation: input.showValuation,
      hourlyValue: hourly,
      reallocationPercent: Number(input.reallocationPercent || 0),
      currency: input.currency,
      groupSize: Number(input.groupSize || 1),
    });

    return { errors: {}, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
