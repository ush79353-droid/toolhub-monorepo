import { buildParamsFromUi, generateVampireResult } from './calculation';
import type {
  ScenarioId,
  VampireApocalypseInput,
  VampireApocalypseResult,
  VampireFieldErrors,
} from './types';
import { SCENARIOS } from './types';

const SCENARIO_IDS = new Set(SCENARIOS.map((s) => s.id));

function parseNonNeg(
  raw: string,
  label: string,
  errors: VampireFieldErrors,
  key: keyof VampireFieldErrors,
  opts?: { allowZero?: boolean; max?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a finite number.`;
    return null;
  }
  if (n < 0) {
    errors[key] = `${label} cannot be negative.`;
    return null;
  }
  if (opts?.allowZero === false && n === 0) {
    errors[key] = `${label} must be greater than zero.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

function parsePercentRate(
  raw: string,
  label: string,
  errors: VampireFieldErrors,
  key: keyof VampireFieldErrors,
  maxPct = 500
): number | null {
  const pct = parseNonNeg(raw, label, errors, key, { max: maxPct });
  if (pct == null) return null;
  return pct / 100;
}

export function evaluateVampireApocalypse(input: VampireApocalypseInput): {
  errors: VampireFieldErrors;
  result: VampireApocalypseResult | null;
} {
  const errors: VampireFieldErrors = {};

  if (!SCENARIO_IDS.has(input.scenarioId as ScenarioId)) {
    errors.form = 'Unknown scenario.';
    return { errors, result: null };
  }

  const H0 = parseNonNeg(input.H0, 'initial human population', errors, 'H0', {
    max: 1e14,
  });
  const V0 = parseNonNeg(
    input.V0,
    'initial vampire population',
    errors,
    'V0',
    { max: 1e14 }
  );
  const rH = parsePercentRate(
    input.humanGrowthPercent,
    'human growth rate (%)',
    errors,
    'humanGrowthPercent',
    100
  );
  const convert = parsePercentRate(
    input.convertPercent,
    'conversion rate (%)',
    errors,
    'convertPercent',
    100
  );
  const a = parseNonNeg(
    input.interactionA,
    'interaction coefficient a',
    errors,
    'interactionA',
    { max: 1 }
  );
  const d = parsePercentRate(
    input.vampireMortalityPercent,
    'vampire mortality (%)',
    errors,
    'vampireMortalityPercent',
    500
  );
  const years = parseNonNeg(
    input.years,
    'simulation duration (years)',
    errors,
    'years',
    { allowZero: false, max: 500 }
  );

  let K = Number.POSITIVE_INFINITY;
  if (input.useCarryingCapacity) {
    const k = parseNonNeg(
      input.carryingCapacity,
      'carrying capacity',
      errors,
      'carryingCapacity',
      { allowZero: false, max: 1e15 }
    );
    if (k != null) K = k;
  }

  if (
    H0 == null ||
    V0 == null ||
    rH == null ||
    convert == null ||
    a == null ||
    d == null ||
    years == null ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  if (H0 === 0 && V0 === 0) {
    errors.form = 'At least one population must be greater than zero.';
    return { errors, result: null };
  }

  const params = buildParamsFromUi({
    H0,
    V0,
    rH,
    a,
    convertProb: convert,
    d,
    years,
    K,
  });

  try {
    return {
      errors,
      result: generateVampireResult({
        scenarioId: input.scenarioId,
        params,
      }),
    };
  } catch {
    return {
      errors: { form: 'Simulation failed for these parameters.' },
      result: null,
    };
  }
}
