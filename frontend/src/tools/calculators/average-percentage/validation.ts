import {
  buildAveragePercentageResult,
  isValidPercentage,
  isValidWeight,
  parseNumber,
} from './calculation';
import {
  MAX_ROWS,
  MIN_ROWS,
  createBlankInput,
  createDefaultInput,
  createRow,
  type AveragePercentageFieldErrors,
  type AveragePercentageInput,
  type AveragePercentageResult,
  type PercentageRow,
} from './types';

export function validateAveragePercentageInput(
  input: AveragePercentageInput,
): AveragePercentageFieldErrors {
  const errors: AveragePercentageFieldErrors = {};
  const rowErrors: NonNullable<AveragePercentageFieldErrors['rows']> = {};

  if (input.rows.length < MIN_ROWS) {
    errors.form = `Enter at least ${MIN_ROWS} percentage values.`;
  }

  for (const row of input.rows) {
    const cell: { percentage?: string; weight?: string } = {};
    const pctRaw = row.percentage.trim();
    if (pctRaw) {
      const pct = parseNumber(row.percentage);
      if (pct == null || !isValidPercentage(pct, input.allowOver100)) {
        cell.percentage = input.allowOver100
          ? 'Enter a non-negative percentage.'
          : 'Enter a percentage between 0 and 100.';
      }
    }
    if (input.mode === 'weighted') {
      const wRaw = row.weight.trim();
      if (wRaw) {
        const w = parseNumber(row.weight);
        if (w == null || !isValidWeight(w)) {
          cell.weight = 'Enter a non-negative weight.';
        }
      }
    }
    if (cell.percentage || cell.weight) {
      rowErrors[row.id] = cell;
    }
  }

  if (Object.keys(rowErrors).length > 0) {
    errors.rows = rowErrors;
  }

  if (input.mode === 'weighted') {
    const weights = input.rows.map((r) => parseNumber(r.weight));
    const allFilled = input.rows.every(
      (r) => r.percentage.trim() && r.weight.trim(),
    );
    const validWeights = weights.filter(
      (w): w is number => w != null && isValidWeight(w),
    );
    if (
      allFilled &&
      validWeights.length === weights.length &&
      !(validWeights.reduce((a, b) => a + b, 0) > 0)
    ) {
      errors.form = 'Total weight must be greater than zero.';
    }
  }

  return errors;
}

export function evaluateAveragePercentage(input: AveragePercentageInput): {
  errors: AveragePercentageFieldErrors;
  result: AveragePercentageResult | null;
  incomplete: boolean;
} {
  const errors = validateAveragePercentageInput(input);
  if (errors.form || errors.rows) {
    return { errors, result: null, incomplete: true };
  }

  const percentages: number[] = [];
  const weights: number[] = [];

  for (const row of input.rows) {
    if (!row.percentage.trim()) {
      return { errors, result: null, incomplete: true };
    }
    const pct = parseNumber(row.percentage);
    if (pct == null || !isValidPercentage(pct, input.allowOver100)) {
      return { errors, result: null, incomplete: true };
    }
    percentages.push(pct);

    if (input.mode === 'weighted') {
      if (!row.weight.trim()) {
        return { errors, result: null, incomplete: true };
      }
      const w = parseNumber(row.weight);
      if (w == null || !isValidWeight(w)) {
        return { errors, result: null, incomplete: true };
      }
      weights.push(w);
    }
  }

  if (percentages.length < MIN_ROWS) {
    return {
      errors: { form: `Enter at least ${MIN_ROWS} percentage values.` },
      result: null,
      incomplete: true,
    };
  }

  const result = buildAveragePercentageResult({
    mode: input.mode,
    percentages,
    weights: input.mode === 'weighted' ? weights : undefined,
    precision: input.precision,
  });

  if (!result) {
    return {
      errors: {
        form:
          input.mode === 'weighted'
            ? 'Unable to calculate — check that total weight is greater than zero.'
            : 'Unable to calculate average percentage.',
      },
      result: null,
      incomplete: false,
    };
  }

  return { errors: {}, result, incomplete: false };
}

export function addPercentageRow(
  input: AveragePercentageInput,
): AveragePercentageInput {
  if (input.rows.length >= MAX_ROWS) return input;
  const id = `row-${input.nextRowId}`;
  return {
    ...input,
    rows: [...input.rows, createRow(id)],
    nextRowId: input.nextRowId + 1,
  };
}

export function removePercentageRow(
  input: AveragePercentageInput,
  id: string,
): AveragePercentageInput {
  if (input.rows.length <= MIN_ROWS) return input;
  return {
    ...input,
    rows: input.rows.filter((row) => row.id !== id),
  };
}

export function updatePercentageRow(
  input: AveragePercentageInput,
  id: string,
  patch: Partial<PercentageRow>,
): AveragePercentageInput {
  return {
    ...input,
    rows: input.rows.map((row) =>
      row.id === id ? { ...row, ...patch } : row,
    ),
  };
}

export function resetAveragePercentageCalculator(): AveragePercentageInput {
  return createDefaultInput();
}

export function clearAveragePercentageCalculator(
  mode: AveragePercentageInput['mode'] = 'simple',
): AveragePercentageInput {
  return createBlankInput(mode);
}
