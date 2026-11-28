import { calculateBackToSchoolBudget } from './calculation';
import type {
  BackToSchoolFieldErrors,
  BackToSchoolInput,
  BackToSchoolResult,
  CostFrequency,
  SchoolExpenseItem,
} from './types';

export interface BackToSchoolValidation {
  isValid: boolean;
  errors: BackToSchoolFieldErrors;
  result: BackToSchoolResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

function parseItem(
  item: SchoolExpenseItem,
  index: number,
): { ok: true; numeric: Parameters<typeof calculateBackToSchoolBudget>[0]['items'][number] } | { ok: false; message: string } {
  const label = item.name.trim() || `item ${index + 1}`;
  if (!item.name.trim()) {
    return { ok: false, message: `Enter a name for item ${index + 1}.` };
  }

  const qty = parseNumber(item.quantity);
  if (qty.blank || qty.invalid || qty.value === null) {
    return { ok: false, message: `Enter a valid quantity for ${label}.` };
  }
  if (qty.value < 0) {
    return { ok: false, message: `Quantity for ${label} cannot be negative.` };
  }
  if (!Number.isInteger(qty.value)) {
    return {
      ok: false,
      message: `Quantity for ${label} must be a whole number.`,
    };
  }

  const price = parseNumber(item.unitPrice);
  if (price.blank || price.invalid || price.value === null) {
    return { ok: false, message: `Enter a valid unit price for ${label}.` };
  }
  if (price.value < 0) {
    return { ok: false, message: `Price for ${label} cannot be negative.` };
  }
  if (price.value > 1e12) {
    return { ok: false, message: `Price for ${label} is too large.` };
  }

  const disc = parseNumber(item.discountPercent);
  const discountPercent =
    disc.blank && item.discountPercent.trim() === ''
      ? 0
      : disc.value;
  if (disc.invalid || discountPercent === null) {
    return { ok: false, message: `Enter a valid discount % for ${label}.` };
  }
  if (discountPercent < 0 || discountPercent > 100) {
    return {
      ok: false,
      message: `Discount for ${label} must be between 0 and 100%.`,
    };
  }

  const fixed = parseNumber(item.fixedDiscount);
  const fixedDiscount =
    fixed.blank && item.fixedDiscount.trim() === '' ? 0 : fixed.value;
  if (fixed.invalid || fixedDiscount === null) {
    return {
      ok: false,
      message: `Enter a valid fixed discount for ${label}.`,
    };
  }
  if (fixedDiscount < 0) {
    return {
      ok: false,
      message: `Fixed discount for ${label} cannot be negative.`,
    };
  }

  const frequency: CostFrequency = item.frequency;
  let periods = 1;
  if (frequency !== 'one-time') {
    const p = parseNumber(item.periods);
    if (p.blank || p.invalid || p.value === null) {
      return {
        ok: false,
        message: `Enter periods (${frequency}) for ${label}.`,
      };
    }
    if (p.value <= 0 || !Number.isInteger(p.value)) {
      return {
        ok: false,
        message: `Periods for ${label} must be a positive whole number.`,
      };
    }
    if (p.value > 520) {
      return { ok: false, message: `Periods for ${label} is too large.` };
    }
    periods = p.value;
  }

  return {
    ok: true,
    numeric: {
      id: item.id,
      name: item.name.trim(),
      category: item.category,
      quantity: qty.value,
      unitPrice: price.value,
      discountPercent,
      fixedDiscount,
      purchased: item.purchased,
      frequency,
      periods,
    },
  };
}

export function validateBackToSchoolInputs(
  input: BackToSchoolInput,
): BackToSchoolValidation {
  const errors: BackToSchoolFieldErrors = {};

  const planned = parseNumber(input.plannedBudget);
  if (planned.blank) {
    errors.plannedBudget = 'Enter a planned budget.';
  } else if (planned.invalid || planned.value === null) {
    errors.plannedBudget = 'Enter a valid planned budget.';
  } else if (planned.value < 0) {
    errors.plannedBudget = 'Planned budget cannot be negative.';
  } else if (planned.value > 1e14) {
    errors.plannedBudget = 'Planned budget is too large.';
  }

  const students = parseNumber(input.numberOfStudents);
  if (students.blank) {
    errors.numberOfStudents = 'Enter the number of students.';
  } else if (students.invalid || students.value === null) {
    errors.numberOfStudents = 'Enter a valid number of students.';
  } else if (!(students.value > 0) || !Number.isInteger(students.value)) {
    errors.numberOfStudents =
      'Number of students must be a positive whole number.';
  } else if (students.value > 100) {
    errors.numberOfStudents = 'Number of students is too large.';
  }

  const savings = parseNumber(input.currentSavings);
  let currentSavings = 0;
  if (!savings.blank) {
    if (savings.invalid || savings.value === null) {
      errors.currentSavings = 'Enter a valid savings amount.';
    } else if (savings.value < 0) {
      errors.currentSavings = 'Savings cannot be negative.';
    } else {
      currentSavings = savings.value;
    }
  }

  let schoolStartDate: string | null = null;
  const dateRaw = input.schoolStartDate.trim();
  if (dateRaw) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateRaw)) {
      errors.schoolStartDate = 'Use a valid school start date (YYYY-MM-DD).';
    } else {
      schoolStartDate = dateRaw;
    }
  }

  if (input.items.length === 0) {
    errors.items = 'Add at least one shopping item.';
  }

  const names = new Set<string>();
  const numericItems: Parameters<
    typeof calculateBackToSchoolBudget
  >[0]['items'][number][] = [];

  for (let i = 0; i < input.items.length; i++) {
    const item = input.items[i]!;
    const key = `${item.category}:${item.name.trim().toLowerCase()}`;
    if (item.name.trim() && names.has(key)) {
      errors.items = `Duplicate item name "${item.name.trim()}" in the same category.`;
      break;
    }
    if (item.name.trim()) names.add(key);

    const parsed = parseItem(item, i);
    if (!parsed.ok) {
      errors.items = parsed.message;
      break;
    }
    numericItems.push(parsed.numeric);
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateBackToSchoolBudget({
    plannedBudget: planned.value!,
    currency: input.currency,
    numberOfStudents: students.value!,
    currentSavings,
    schoolStartDate,
    items: numericItems,
  });

  if (!result) {
    errors.form = 'This combination does not produce a finite budget.';
    return { isValid: false, errors, result: null };
  }

  return { isValid: true, errors: {}, result };
}
