import { isValidDate } from '../calendar-countdown/calculation';
import { generateResolutionsResult } from './calculation';
import {
  CATEGORIES,
  categoryById,
  type NewYearsResolutionsInput,
  type NewYearsResolutionsResult,
  type PlanningMode,
  type ResolutionCategoryId,
  type ResolutionsFieldErrors,
} from './types';

const CATEGORY_IDS = new Set(CATEGORIES.map((c) => c.id));
const MODES = new Set<PlanningMode>(['simple', 'daily', 'weekly', 'monthly']);

function parseNumber(
  raw: string,
  label: string,
  errors: ResolutionsFieldErrors,
  key: keyof ResolutionsFieldErrors,
  opts?: { allowEmpty?: boolean }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (opts?.allowEmpty) return null;
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a finite number.`;
    return null;
  }
  return n;
}

export function evaluateResolutions(input: NewYearsResolutionsInput): {
  errors: ResolutionsFieldErrors;
  result: NewYearsResolutionsResult | null;
} {
  const errors: ResolutionsFieldErrors = {};

  if (!CATEGORY_IDS.has(input.categoryId)) {
    errors.categoryId = 'Choose a resolution category.';
  }
  if (!MODES.has(input.planningMode)) {
    errors.planningMode = 'Choose a planning mode.';
  }

  const name = input.name.trim();
  if (!name) {
    errors.name = 'Enter a resolution name.';
  } else if (name.length > 120) {
    errors.name = 'Keep the name under 120 characters.';
  }

  const startValue = parseNumber(
    input.startValue,
    'starting value',
    errors,
    'startValue'
  );
  const targetValue = parseNumber(
    input.targetValue,
    'target value',
    errors,
    'targetValue'
  );

  let currentValue: number | null = parseNumber(
    input.currentValue,
    'current progress',
    errors,
    'currentValue',
    { allowEmpty: true }
  );
  if (currentValue == null && startValue != null && !errors.currentValue) {
    currentValue = startValue;
  }

  const unit = input.unit.trim();
  if (!unit) {
    errors.unit = 'Enter a unit label (e.g. USD, books, kg).';
  } else if (unit.length > 24) {
    errors.unit = 'Keep the unit under 24 characters.';
  }

  const startDate = input.startDate.trim();
  const endDate = input.endDate.trim();
  if (!startDate) {
    errors.startDate = 'Select a start date.';
  } else if (!isValidDate(startDate)) {
    errors.startDate = 'Enter a valid start date.';
  }
  if (!endDate) {
    errors.endDate = 'Select a completion date.';
  } else if (!isValidDate(endDate)) {
    errors.endDate = 'Enter a valid completion date.';
  }

  if (
    Object.keys(errors).length > 0 ||
    startValue == null ||
    targetValue == null ||
    currentValue == null ||
    !name
  ) {
    return { errors, result: null };
  }

  try {
    // Ensure category labels exist
    void categoryById(input.categoryId as ResolutionCategoryId);
    return {
      errors,
      result: generateResolutionsResult({
        categoryId: input.categoryId,
        name,
        description: input.description.trim(),
        startValue,
        targetValue,
        currentValue,
        unit,
        startDateIso: startDate,
        endDateIso: endDate,
        planningMode: input.planningMode,
      }),
    };
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Unable to plan this goal.';
    if (msg.includes('Completion date')) {
      errors.endDate = msg;
    } else if (msg.includes('starting value') || msg.includes('Target must')) {
      errors.targetValue = msg;
    } else {
      errors.form = msg;
    }
    return { errors, result: null };
  }
}
