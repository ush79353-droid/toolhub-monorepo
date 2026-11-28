import { calculateGeneratorSizing } from './calculation';
import type {
  GeneratorFieldErrors,
  GeneratorSizingResult,
  GeneratorWattageInput,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

export function validateGeneratorInputs(
  input: GeneratorWattageInput,
): GeneratorFieldErrors {
  const errors: GeneratorFieldErrors = {};
  const appliances: NonNullable<GeneratorFieldErrors['appliances']> = {};

  if (input.appliances.length === 0) {
    errors.form = 'Add at least one appliance.';
  }

  let anyEnabled = false;
  for (const app of input.appliances) {
    const row: NonNullable<GeneratorFieldErrors['appliances']>[string] = {};
    if (!app.name.trim()) row.name = 'Name is required.';

    const run = parseNum(app.runningPower);
    if (run === null) row.runningPower = 'Running watts are required.';
    else if (Number.isNaN(run) || run < 0)
      row.runningPower = 'Running watts cannot be negative.';
    else if (run > 1e9) row.runningPower = 'Running watts are too large.';

    const start = parseNum(app.startingPower);
    if (app.startingBehavior !== 'none' && app.startingBehavior !== 'custom') {
      if (start === null) row.startingPower = 'Starting watts are required.';
      else if (Number.isNaN(start) || start < 0)
        row.startingPower = 'Starting watts cannot be negative.';
      else if (
        run != null &&
        !Number.isNaN(run) &&
        start != null &&
        !Number.isNaN(start) &&
        start < run
      ) {
        row.startingPower =
          'Starting watts are below running watts — treat as total start demand (extra surge will be 0).';
      }
    }

    if (app.startingBehavior === 'custom') {
      const m = parseNum(app.customMultiplier);
      if (m === null) row.customMultiplier = 'Multiplier is required.';
      else if (Number.isNaN(m) || m < 1)
        row.customMultiplier = 'Multiplier must be at least 1.';
    }

    const qty = parseNum(app.quantity);
    if (qty === null) row.quantity = 'Quantity is required.';
    else if (Number.isNaN(qty) || !Number.isInteger(qty) || qty < 1)
      row.quantity = 'Quantity must be a whole number ≥ 1.';

    if (app.enabled) anyEnabled = true;

    if (Object.keys(row).length) appliances[app.id] = row;
  }

  if (input.appliances.length > 0 && !anyEnabled) {
    errors.form = 'Enable at least one appliance for the simultaneous load.';
  }

  if (Object.keys(appliances).length) errors.appliances = appliances;

  const rm = parseNum(input.runningMarginPercent);
  if (rm === null) errors.runningMarginPercent = 'Running margin is required.';
  else if (Number.isNaN(rm) || rm < 0 || rm > 100)
    errors.runningMarginPercent = 'Margin must be between 0 and 100%.';

  const sm = parseNum(input.surgeMarginPercent);
  if (sm === null) errors.surgeMarginPercent = 'Surge margin is required.';
  else if (Number.isNaN(sm) || sm < 0 || sm > 100)
    errors.surgeMarginPercent = 'Margin must be between 0 and 100%.';

  const pf = parseNum(input.powerFactor);
  if (pf === null) errors.powerFactor = 'Power factor is required.';
  else if (Number.isNaN(pf) || pf <= 0 || pf > 1)
    errors.powerFactor = 'Power factor must be greater than 0 and at most 1.';

  if (input.showCompatibility) {
    const gr = parseNum(input.generatorRunning);
    if (gr === null) errors.generatorRunning = 'Generator running rating is required.';
    else if (Number.isNaN(gr) || gr <= 0)
      errors.generatorRunning = 'Generator running rating must be positive.';

    const gs = parseNum(input.generatorSurge);
    if (gs === null) errors.generatorSurge = 'Generator surge rating is required.';
    else if (Number.isNaN(gs) || gs <= 0)
      errors.generatorSurge = 'Generator surge rating must be positive.';
  }

  if (input.showEnergy) {
    const h = parseNum(input.hoursPerDay);
    if (h === null) errors.hoursPerDay = 'Hours per day are required.';
    else if (Number.isNaN(h) || h < 0 || h > 24)
      errors.hoursPerDay = 'Hours per day must be 0–24.';

    const d = parseNum(input.daysPerMonth);
    if (d === null) errors.daysPerMonth = 'Days per month are required.';
    else if (Number.isNaN(d) || d <= 0 || d > 31)
      errors.daysPerMonth = 'Days per month must be 1–31.';

    const duty = parseNum(input.dutyCyclePercent);
    if (duty === null) errors.dutyCyclePercent = 'Duty cycle is required.';
    else if (Number.isNaN(duty) || duty < 0 || duty > 100)
      errors.dutyCyclePercent = 'Duty cycle must be 0–100%.';
  }

  return errors;
}

export function hasGeneratorErrors(errors: GeneratorFieldErrors): boolean {
  if (errors.form) return true;
  if (errors.appliances && Object.keys(errors.appliances).length) {
    for (const row of Object.values(errors.appliances)) {
      for (const [k, msg] of Object.entries(row)) {
        if (k === 'startingPower' && msg.includes('below running')) continue;
        if (msg) return true;
      }
    }
  }
  const keys: (keyof GeneratorFieldErrors)[] = [
    'runningMarginPercent',
    'surgeMarginPercent',
    'powerFactor',
    'generatorRunning',
    'generatorSurge',
    'hoursPerDay',
    'daysPerMonth',
    'dutyCyclePercent',
  ];
  return keys.some((k) => !!errors[k]);
}

export function evaluateGenerator(input: GeneratorWattageInput): {
  errors: GeneratorFieldErrors;
  result: GeneratorSizingResult | null;
} {
  const errors = validateGeneratorInputs(input);
  if (hasGeneratorErrors(errors)) {
    return { errors, result: null };
  }
  const result = calculateGeneratorSizing(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
  return { errors, result };
}
