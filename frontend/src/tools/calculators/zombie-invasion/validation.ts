import {
  buildParamsFromUi,
  generateZombieResult,
} from './calculation';
import {
  DURATION_PRESETS,
  SCENARIOS,
  type DurationPreset,
  type ScenarioId,
  type ZombieFieldErrors,
  type ZombieInvasionInput,
  type ZombieInvasionResult,
} from './types';

const SCENARIO_IDS = new Set(SCENARIOS.map((s) => s.id));

function parseNonNeg(
  raw: string,
  label: string,
  errors: ZombieFieldErrors,
  key: keyof ZombieFieldErrors,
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

function parsePct(
  raw: string,
  label: string,
  errors: ZombieFieldErrors,
  key: keyof ZombieFieldErrors,
  max = 100
): number | null {
  return parseNonNeg(raw, label, errors, key, { max });
}

export function evaluateZombieInvasion(input: ZombieInvasionInput): {
  errors: ZombieFieldErrors;
  result: ZombieInvasionResult | null;
} {
  const errors: ZombieFieldErrors = {};

  if (!SCENARIO_IDS.has(input.scenarioId as ScenarioId)) {
    errors.form = 'Unknown scenario.';
    return { errors, result: null };
  }

  const humans = parseNonNeg(input.humans, 'initial human population', errors, 'humans', {
    max: 1e14,
  });
  const zombies = parseNonNeg(
    input.zombies,
    'initial zombie population',
    errors,
    'zombies',
    { max: 1e14 }
  );
  const infected = parseNonNeg(
    input.infected,
    'initial infected population',
    errors,
    'infected',
    { max: 1e14 }
  );
  const transmissionPct = parsePct(
    input.transmissionPct,
    'transmission rate (%)',
    errors,
    'transmissionPct'
  );
  const contactRate = parseNonNeg(
    input.contactRate,
    'contact rate',
    errors,
    'contactRate',
    { max: 1e6 }
  );
  const incubationDays = parseNonNeg(
    input.incubationDays,
    'incubation period (days)',
    errors,
    'incubationDays',
    { allowZero: false, max: 365 }
  );
  const conversionPct = parsePct(
    input.conversionPct,
    'conversion rate (%)',
    errors,
    'conversionPct'
  );
  const immunityPct = parsePct(
    input.immunityPct,
    'immunity rate (%)',
    errors,
    'immunityPct'
  );
  const zombieRemovalPct = parsePct(
    input.zombieRemovalPct,
    'zombie removal rate (%)',
    errors,
    'zombieRemovalPct'
  );
  const activityPct = parseNonNeg(
    input.activityPct,
    'zombie activity (%)',
    errors,
    'activityPct',
    { max: 500 }
  );
  const efficiencyPct = parsePct(
    input.efficiencyPct,
    'infection efficiency (%)',
    errors,
    'efficiencyPct'
  );
  const defensePct = parsePct(
    input.defensePct,
    'human defense (%)',
    errors,
    'defensePct'
  );
  const recoveryPct = parsePct(
    input.recoveryPct,
    'recovery rate (%)',
    errors,
    'recoveryPct'
  );

  let days: number | null = null;
  const preset = DURATION_PRESETS.find(
    (d) => d.value === (input.durationPreset as DurationPreset)
  );
  if (!preset) {
    errors.customDays = 'Select a simulation duration.';
  } else if (preset.days != null) {
    days = preset.days;
  } else {
    days = parseNonNeg(
      input.customDays,
      'custom duration (days)',
      errors,
      'customDays',
      { allowZero: false, max: 3650 }
    );
  }

  if (
    humans != null &&
    infected != null &&
    infected > humans
  ) {
    errors.infected =
      'Initial infected cannot exceed initial human population.';
  }

  if (
    humans != null &&
    infected != null &&
    immunityPct != null &&
    infected + humans * (immunityPct / 100) > humans + 1e-9
  ) {
    // Soft warning via form note — still allow by clamping in engine
  }

  if (
    Object.keys(errors).length > 0 ||
    humans == null ||
    zombies == null ||
    infected == null ||
    transmissionPct == null ||
    contactRate == null ||
    incubationDays == null ||
    conversionPct == null ||
    immunityPct == null ||
    zombieRemovalPct == null ||
    activityPct == null ||
    efficiencyPct == null ||
    defensePct == null ||
    recoveryPct == null ||
    days == null
  ) {
    return { errors, result: null };
  }

  const params = buildParamsFromUi({
    humans,
    zombies,
    infected,
    transmissionPct,
    contactRate,
    incubationDays,
    conversionPct,
    immunityPct,
    zombieRemovalPct,
    activityPct,
    efficiencyPct,
    defensePct,
    recoveryPct,
    days,
  });

  return {
    errors,
    result: generateZombieResult({
      scenarioId: input.scenarioId,
      params,
      initialHumans: humans,
      initialZombies: zombies,
    }),
  };
}
