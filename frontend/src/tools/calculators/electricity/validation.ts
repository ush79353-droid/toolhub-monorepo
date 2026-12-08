import {
  calculateFromBasicInput,
  calculateFromMultiRows,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type ElectricityFieldErrors,
  type ElectricityInput,
  type ElectricityResult,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseRequiredNumber(
  raw: string,
  label: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!isFilled(raw)) {
    return { ok: false, error: `${label} is required.` };
  }
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw.trim())) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  return { ok: true, value: n };
}

export function evaluateElectricity(input: ElectricityInput): {
  errors: ElectricityFieldErrors;
  result: ElectricityResult | null;
  incomplete: boolean;
} {
  if (input.mode === 'multi') {
    return evaluateMulti(input);
  }

  const none =
    !isFilled(input.power) &&
    !isFilled(input.usageAmount) &&
    !isFilled(input.pricePerKwh);
  if (none) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: ElectricityFieldErrors = {};
  const powerP = parseRequiredNumber(input.power, 'Appliance power');
  if (!powerP.ok) errors.power = powerP.error;
  else if (!(powerP.value > 0)) {
    errors.power = 'Appliance power must be greater than zero.';
  }

  const pctP = parseRequiredNumber(input.usagePercent, 'Usage capacity');
  if (!pctP.ok) errors.usagePercent = pctP.error;
  else if (pctP.value < 0 || pctP.value > 100) {
    errors.usagePercent = 'Usage capacity must be between 0 and 100%.';
  }

  const timeP = parseRequiredNumber(input.usageAmount, 'Usage time');
  if (!timeP.ok) errors.usageAmount = timeP.error;
  else if (timeP.value < 0) {
    errors.usageAmount = 'Usage time cannot be negative.';
  }

  const priceP = parseRequiredNumber(input.pricePerKwh, 'Electricity price');
  if (!priceP.ok) errors.pricePerKwh = priceP.error;
  else if (priceP.value < 0) {
    errors.pricePerKwh = 'Electricity price cannot be negative.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  try {
    const result = calculateFromBasicInput(input, {
      power: powerP.ok ? powerP.value : 0,
      usagePercent: pctP.ok ? pctP.value : 0,
      usageAmount: timeP.ok ? timeP.value : 0,
      pricePerKwh: priceP.ok ? priceP.value : 0,
    });
    return { errors: {}, result, incomplete: false };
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

function evaluateMulti(input: ElectricityInput): {
  errors: ElectricityFieldErrors;
  result: ElectricityResult | null;
  incomplete: boolean;
} {
  if (input.rows.length === 0) {
    return {
      errors: { form: 'Add at least one appliance.' },
      result: null,
      incomplete: true,
    };
  }

  const rowErrors: Record<string, string> = {};
  const parsed: Array<{
    power: number;
    usagePercent: number;
    usageAmount: number;
    pricePerKwh: number;
  }> = [];

  for (const row of input.rows) {
    const powerP = parseRequiredNumber(row.power, 'Power');
    const pctP = parseRequiredNumber(row.usagePercent, 'Usage %');
    const timeP = parseRequiredNumber(row.usageAmount, 'Usage');
    const priceP = parseRequiredNumber(row.pricePerKwh, 'Price');
    const messages: string[] = [];
    if (!powerP.ok) messages.push(powerP.error);
    else if (!(powerP.value > 0)) messages.push('Power must be > 0.');
    if (!pctP.ok) messages.push(pctP.error);
    else if (pctP.value < 0 || pctP.value > 100) {
      messages.push('Usage % must be 0–100.');
    }
    if (!timeP.ok) messages.push(timeP.error);
    else if (timeP.value < 0) messages.push('Usage cannot be negative.');
    if (!priceP.ok) messages.push(priceP.error);
    else if (priceP.value < 0) messages.push('Price cannot be negative.');

    if (messages.length > 0) {
      rowErrors[row.id] = messages.join(' ');
      continue;
    }
    parsed.push({
      power: powerP.ok ? powerP.value : 0,
      usagePercent: pctP.ok ? pctP.value : 0,
      usageAmount: timeP.ok ? timeP.value : 0,
      pricePerKwh: priceP.ok ? priceP.value : 0,
    });
  }

  if (Object.keys(rowErrors).length > 0) {
    return {
      errors: { rows: rowErrors },
      result: null,
      incomplete: true,
    };
  }

  try {
    const result = calculateFromMultiRows(input.rows, input.currency, parsed);
    return { errors: {}, result, incomplete: false };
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

export function resetElectricityCalculator(): ElectricityInput {
  return createDefaultInput();
}

export function clearElectricityCalculator(): ElectricityInput {
  return createBlankInput();
}
