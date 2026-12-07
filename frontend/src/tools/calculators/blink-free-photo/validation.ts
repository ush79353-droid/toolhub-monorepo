import { buildBlinkFreeResult } from './calculation';
import {
  LIGHT_OPTIONS,
  type BlinkFreeFieldErrors,
  type BlinkFreeInput,
  type BlinkFreeResult,
  type LightQuality,
} from './types';

const LIGHT_IDS = new Set(LIGHT_OPTIONS.map((o) => o.id));
const MAX_PEOPLE = 10_000;
const MAX_CHART = 5_000;

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0 || !Number.isInteger(n)) return null;
  return n;
}

function parseProbability(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 1) return null;
  return n;
}

export function validateBlinkFreeInput(
  input: BlinkFreeInput,
): BlinkFreeFieldErrors {
  const errors: BlinkFreeFieldErrors = {};

  if (!LIGHT_IDS.has(input.light as LightQuality)) {
    errors.form = 'Select a valid light quality.';
  }

  const people = parsePositiveInt(input.people);
  if (people == null) {
    errors.people = 'Enter a whole number of people (≥ 1).';
  } else if (people > MAX_PEOPLE) {
    errors.people = `Group size must be ≤ ${MAX_PEOPLE.toLocaleString()}.`;
  }

  const p = parseProbability(input.probability);
  if (p == null) {
    errors.probability =
      'Enter an individual eyes-open probability between 0 and 1 (not a percent).';
  }

  const lower = parsePositiveInt(input.chartLower);
  const upper = parsePositiveInt(input.chartUpper);
  if (lower == null) {
    errors.chartLower = 'Enter a whole lower range ≥ 1.';
  } else if (lower > MAX_CHART) {
    errors.chartLower = `Lower range must be ≤ ${MAX_CHART.toLocaleString()}.`;
  }
  if (upper == null) {
    errors.chartUpper = 'Enter a whole upper range ≥ 1.';
  } else if (upper > MAX_CHART) {
    errors.chartUpper = `Upper range must be ≤ ${MAX_CHART.toLocaleString()}.`;
  }
  if (lower != null && upper != null && upper < lower) {
    errors.chartUpper = 'Upper range must be ≥ lower range.';
  }

  return errors;
}

export function evaluateBlinkFree(input: BlinkFreeInput): {
  errors: BlinkFreeFieldErrors;
  result: BlinkFreeResult | null;
} {
  const errors = validateBlinkFreeInput(input);
  if (
    errors.form ||
    errors.people ||
    errors.probability ||
    errors.chartLower ||
    errors.chartUpper
  ) {
    return { errors, result: null };
  }

  const people = parsePositiveInt(input.people)!;
  const pOpen = parseProbability(input.probability)!;
  const chartLower = parsePositiveInt(input.chartLower)!;
  const chartUpper = parsePositiveInt(input.chartUpper)!;

  return {
    errors,
    result: buildBlinkFreeResult({
      people,
      light: input.light,
      pOpen,
      chartLower,
      chartUpper,
    }),
  };
}
