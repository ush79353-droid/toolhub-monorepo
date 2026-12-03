import {
  calculateTVAlternatives,
  weightToKg,
} from './calculation';
import type {
  TVAlternativesInput,
  TVAlternativesResult,
  TVFieldErrors,
} from './types';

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

export function evaluateTVAlternatives(input: TVAlternativesInput): {
  errors: TVFieldErrors;
  result: TVAlternativesResult | null;
} {
  const errors: TVFieldErrors = {};

  const daily = parseNonNeg(input.dailyTVHours, 'daily TV hours', true);
  if (daily.error) errors.dailyTVHours = daily.error;
  else if (daily.value != null && daily.value > 24) {
    errors.dailyTVHours = 'Daily TV hours cannot exceed 24.';
  }

  const days = parseNonNeg(input.tvDaysPerWeek, 'TV days per week', true);
  if (days.error) errors.tvDaysPerWeek = days.error;
  else if (days.value != null) {
    if (!Number.isInteger(days.value) || days.value > 7) {
      errors.tvDaysPerWeek = 'TV days must be a whole number from 0 to 7.';
    }
  }

  let reductionHours = 0;
  let reductionPercentage = 0;
  if (input.reductionMode === 'hours') {
    const h = parseNonNeg(input.reductionHours, 'hours reduced per day', true);
    if (h.error) errors.reductionHours = h.error;
    else if (
      h.value != null &&
      daily.value != null &&
      h.value > daily.value
    ) {
      errors.reductionHours =
        'Hours reduced cannot exceed daily TV watching time.';
    } else if (h.value != null) {
      reductionHours = h.value;
    }
  } else if (input.reductionMode === 'percentage') {
    const p = parseNonNeg(
      input.reductionPercentage,
      'reduction percentage',
      true
    );
    if (p.error) errors.reductionPercentage = p.error;
    else if (p.value != null && p.value > 100) {
      errors.reductionPercentage = 'Reduction cannot exceed 100%.';
    } else if (p.value != null) {
      reductionPercentage = p.value;
    }
  }

  const allocKeys = [
    ['allocCycling', 'cycling allocation'],
    ['allocWalkJog', 'walking/jogging allocation'],
    ['allocReading', 'reading allocation'],
    ['allocLearning', 'learning allocation'],
    ['allocCustom', 'custom allocation'],
  ] as const;

  const allocValues: Record<string, number> = {};
  if (input.planMode === 'allocate') {
    for (const [key, label] of allocKeys) {
      const a = parseNonNeg(input[key], label, true);
      if (a.error) errors[key] = a.error;
      else if (a.value != null && a.value > 100) {
        errors[key] = `${label} cannot exceed 100%.`;
      } else if (a.value != null) {
        allocValues[key] = a.value;
      }
    }
    const sum = Object.values(allocValues).reduce((s, n) => s + n, 0);
    if (
      Object.keys(allocValues).length === allocKeys.length &&
      sum > 100 + 1e-9
    ) {
      errors.allocation =
        'Activity allocations total more than 100%. Reduce one or more percentages.';
    }
  } else {
    for (const [key] of allocKeys) {
      allocValues[key] = Number(input[key]) || 0;
    }
  }

  let weightKg: number | null = null;
  const weightRaw = input.weight.trim();
  if (weightRaw !== '') {
    const w = parsePositive(input.weight, 'weight');
    if (w.error) errors.weight = w.error;
    else if (w.value != null) {
      try {
        weightKg = weightToKg(w.value, input.weightUnit);
        if (weightKg > 500) errors.weight = 'Weight seems unrealistically high.';
      } catch {
        errors.weight = 'Invalid weight.';
      }
    }
  }

  let age: number | null = null;
  if (input.age.trim() !== '') {
    const a = parseNonNeg(input.age, 'age', true);
    if (a.error) errors.age = a.error;
    else if (a.value != null && (a.value > 120 || !Number.isInteger(a.value))) {
      errors.age = 'Enter a whole-number age up to 120.';
    } else {
      age = a.value;
    }
  }

  let lifeExpectancy: number | null = null;
  if (input.lifeExpectancy.trim() !== '') {
    const le = parsePositive(input.lifeExpectancy, 'life expectancy reference');
    if (le.error) errors.lifeExpectancy = le.error;
    else if (le.value != null && le.value > 150) {
      errors.lifeExpectancy = 'Life expectancy reference seems too high.';
    } else {
      lifeExpectancy = le.value;
    }
  }

  const wpm = parsePositive(input.readingWpm, 'reading speed');
  if (wpm.error) errors.readingWpm = wpm.error;
  const wpp = parsePositive(input.wordsPerPage, 'words per page');
  if (wpp.error) errors.wordsPerPage = wpp.error;
  const ppb = parsePositive(input.pagesPerBook, 'pages per book');
  if (ppb.error) errors.pagesPerBook = ppb.error;
  const learnHrs = parsePositive(
    input.learningHoursPerProject,
    'hours per learning project'
  );
  if (learnHrs.error) errors.learningHoursPerProject = learnHrs.error;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    daily.value == null ||
    days.value == null ||
    wpm.value == null ||
    wpp.value == null ||
    ppb.value == null ||
    learnHrs.value == null
  ) {
    return { errors, result: null };
  }

  const result = calculateTVAlternatives({
    dailyTVHours: daily.value,
    tvDaysPerWeek: days.value,
    reductionMode: input.reductionMode,
    reductionHours,
    reductionPercentage,
    planMode: input.planMode,
    allocCycling: allocValues.allocCycling ?? 0,
    allocWalkJog: allocValues.allocWalkJog ?? 0,
    allocReading: allocValues.allocReading ?? 0,
    allocLearning: allocValues.allocLearning ?? 0,
    allocCustom: allocValues.allocCustom ?? 0,
    weightKg,
    age,
    country: input.country.trim(),
    lifeExpectancy,
    cyclingIntensity: input.cyclingIntensity,
    walkJogActivity: input.walkJogActivity,
    readingWpm: wpm.value,
    wordsPerPage: wpp.value,
    pagesPerBook: ppb.value,
    learningHoursPerProject: learnHrs.value,
    customActivityName: input.customActivityName,
  });

  return { errors, result };
}
