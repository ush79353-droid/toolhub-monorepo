import {
  calculateSunscreen,
  outdoorToHours,
  toCm,
  toKg,
} from './calculation';
import {
  type SunscreenFieldErrors,
  type SunscreenInput,
  type SunscreenResult,
} from './types';

function parseNonNeg(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) return { value: null, error: `${label} must be a number.` };
  if (n < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value: n };
}

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const base = parseNonNeg(raw, label, true);
  if (base.error || base.value === null) return base;
  if (!(base.value > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return base;
}

function parsePositiveInt(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const base = parsePositive(raw, label);
  if (base.error || base.value === null) return base;
  if (!Number.isInteger(base.value)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  return base;
}

export function evaluateSunscreen(input: SunscreenInput): {
  errors: SunscreenFieldErrors;
  result: SunscreenResult | null;
} {
  const errors: SunscreenFieldErrors = {};

  const weight = parsePositive(input.weight, 'body weight');
  if (weight.error) errors.weight = weight.error;

  const height = parsePositive(input.height, 'body height');
  if (height.error) errors.height = height.error;

  let customPct = 100;
  if (input.bodyCoverage === 'custom') {
    const pct = parseNonNeg(
      input.customExposedPercent,
      'exposed body percentage',
      true
    );
    if (pct.error) errors.customExposedPercent = pct.error;
    else if (pct.value != null && pct.value > 100) {
      errors.customExposedPercent = 'Exposed percentage cannot exceed 100%.';
    } else if (pct.value != null) customPct = pct.value;
  }

  const density = parsePositive(
    input.applicationDensityMgCm2,
    'application density'
  );
  if (density.error) errors.applicationDensityMgCm2 = density.error;

  const productDensity = parsePositive(
    input.sunscreenDensityGPerMl,
    'sunscreen density (g/mL)'
  );
  if (productDensity.error) errors.sunscreenDensityGPerMl = productDensity.error;

  const outdoor = parseNonNeg(input.outdoorAmount, 'outdoor time', true);
  if (outdoor.error) errors.outdoorAmount = outdoor.error;

  const interval = parsePositive(
    input.reapplicationIntervalHours,
    'reapplication interval'
  );
  if (interval.error) errors.reapplicationIntervalHours = interval.error;

  let apps = 1;
  if (input.manualApplications) {
    const a = parsePositiveInt(
      input.applicationsPerDay,
      'applications per day'
    );
    if (a.error) errors.applicationsPerDay = a.error;
    else if (a.value != null) apps = a.value;
  }

  const days = parsePositive(input.vacationDays, 'number of days');
  if (days.error) errors.vacationDays = days.error;

  const people = parsePositiveInt(input.people, 'number of people');
  if (people.error) errors.people = people.error;

  const packageSize = parsePositive(input.packageSize, 'package size');
  if (packageSize.error) errors.packageSize = packageSize.error;

  let packagePrice = 0;
  if (input.includeCost) {
    const price = parseNonNeg(input.packagePrice, 'package price', true);
    if (price.error) errors.packagePrice = price.error;
    else if (price.value != null) packagePrice = price.value;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    weight.value == null ||
    height.value == null ||
    density.value == null ||
    productDensity.value == null ||
    outdoor.value == null ||
    interval.value == null ||
    days.value == null ||
    people.value == null ||
    packageSize.value == null
  ) {
    return { errors, result: null };
  }

  try {
    const result = calculateSunscreen({
      ageGroup: input.ageGroup,
      heightCm: toCm(height.value, input.heightUnit),
      weightKg: toKg(weight.value, input.weightUnit),
      coverage: input.bodyCoverage,
      customExposedPercent: customPct,
      densityMgCm2: density.value,
      densityGPerMl: productDensity.value,
      outdoorHours: outdoorToHours(outdoor.value, input.outdoorUnit),
      reapplicationIntervalHours: interval.value,
      manualApplications: input.manualApplications,
      applicationsPerDay: apps,
      vacationDays: days.value,
      people: people.value,
      packageSize: packageSize.value,
      packageUnit: input.packageUnit,
      includeCost: input.includeCost,
      packagePrice,
      currency: input.currency,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
