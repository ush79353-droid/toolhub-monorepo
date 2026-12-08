import {
  calculateConductorFromInput,
  calculateParallelResistance,
  calculateResistorColorCode,
  calculateSeriesResistance,
  parseResistanceValues,
} from './calculation';
import {
  createBlankConductorInput,
  createBlankParallelInput,
  createBlankSeriesInput,
  createDefaultColorInput,
  createDefaultInput,
  type ColorCodeInput,
  type ColorCodeResult,
  type ConductorInput,
  type ConductorResult,
  type NetworkResult,
  type ResistorCalculatorInput,
  type ResistorFieldErrors,
  type SeriesParallelInput,
} from './types';

export function evaluateColorCode(input: ColorCodeInput): {
  errors: ResistorFieldErrors;
  result: ColorCodeResult | null;
} {
  try {
    return { errors: {}, result: calculateResistorColorCode(input) };
  } catch (err) {
    return {
      errors: {
        color: err instanceof Error ? err.message : 'Invalid color bands.',
      },
      result: null,
    };
  }
}

export function evaluateParallel(input: SeriesParallelInput): {
  errors: ResistorFieldErrors;
  result: NetworkResult | null;
  incomplete: boolean;
} {
  if (!input.valuesText.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }
  try {
    const values = parseResistanceValues(input.valuesText);
    return {
      errors: {},
      result: calculateParallelResistance(values),
      incomplete: false,
    };
  } catch (err) {
    return {
      errors: {
        parallel: err instanceof Error ? err.message : 'Invalid values.',
      },
      result: null,
      incomplete: true,
    };
  }
}

export function evaluateSeries(input: SeriesParallelInput): {
  errors: ResistorFieldErrors;
  result: NetworkResult | null;
  incomplete: boolean;
} {
  if (!input.valuesText.trim()) {
    return { errors: {}, result: null, incomplete: true };
  }
  try {
    const values = parseResistanceValues(input.valuesText);
    return {
      errors: {},
      result: calculateSeriesResistance(values),
      incomplete: false,
    };
  } catch (err) {
    return {
      errors: {
        series: err instanceof Error ? err.message : 'Invalid values.',
      },
      result: null,
      incomplete: true,
    };
  }
}

export function evaluateConductor(input: ConductorInput): {
  errors: ResistorFieldErrors;
  result: ConductorResult | null;
  incomplete: boolean;
} {
  const errors: ResistorFieldErrors = {};
  const blank =
    !input.length.trim() &&
    !input.diameter.trim() &&
    !input.conductivity.trim();
  if (blank) return { errors: {}, result: null, incomplete: true };

  const parsePos = (
    raw: string,
    key: keyof ResistorFieldErrors,
    label: string,
  ) => {
    if (!raw.trim()) {
      errors[key] = `Enter ${label}.`;
      return null;
    }
    if (!/^\d+(\.\d+)?$/.test(raw.trim())) {
      errors[key] = `${label} must be a positive number.`;
      return null;
    }
    const n = Number(raw.trim());
    if (!(n > 0)) {
      errors[key] = `${label} must be greater than zero.`;
      return null;
    }
    return n;
  };

  parsePos(input.length, 'length', 'length');
  parsePos(input.diameter, 'diameter', 'diameter');
  parsePos(input.conductivity, 'conductivity', 'conductivity');

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  try {
    return {
      errors: {},
      result: calculateConductorFromInput(input),
      incomplete: false,
    };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetResistorCalculator(): ResistorCalculatorInput {
  return createDefaultInput();
}

export function clearColor(prev: ResistorCalculatorInput): ResistorCalculatorInput {
  return { ...prev, color: createDefaultColorInput() };
}

export function clearParallel(
  prev: ResistorCalculatorInput,
): ResistorCalculatorInput {
  return { ...prev, parallel: createBlankParallelInput() };
}

export function clearSeries(
  prev: ResistorCalculatorInput,
): ResistorCalculatorInput {
  return { ...prev, series: createBlankSeriesInput() };
}

export function clearConductor(
  prev: ResistorCalculatorInput,
): ResistorCalculatorInput {
  return { ...prev, conductor: createBlankConductorInput() };
}

export function clearAllResistors(): ResistorCalculatorInput {
  return {
    color: createDefaultColorInput(),
    parallel: createBlankParallelInput(),
    series: createBlankSeriesInput(),
    conductor: createBlankConductorInput(),
  };
}
