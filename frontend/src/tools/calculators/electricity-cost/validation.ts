import { calculateElectricity } from './calculation';
import type {
  ElectricityCostFieldErrors,
  ElectricityCostInput,
  ElectricityCostResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

export function validateElectricityInputs(
  input: ElectricityCostInput,
): ElectricityCostFieldErrors {
  const errors: ElectricityCostFieldErrors = {};
  const mode = input.mode;

  const showPower = mode === 'cost' || mode === 'time';
  const showTime = mode === 'cost' || mode === 'power';
  const showRate =
    mode === 'cost' ||
    mode === 'power' ||
    mode === 'time' ||
    mode === 'energy' ||
    mode === 'multi';
  const showCost =
    mode === 'power' || mode === 'time' || mode === 'rate' || mode === 'energy';
  const showEnergy = mode === 'rate';

  if (showPower) {
    const n = parseNum(input.power);
    if (n === null) errors.power = 'Power is required.';
    else if (Number.isNaN(n) || n < 0)
      errors.power = 'Power cannot be negative.';
    else if (mode !== 'cost' && n === 0)
      errors.power = 'Power must be greater than zero.';
    else if (n > 1e12) errors.power = 'Power is too large.';
  }

  if (showTime) {
    const n = parseNum(input.usageTime);
    if (n === null) errors.usageTime = 'Usage time is required.';
    else if (Number.isNaN(n) || n < 0)
      errors.usageTime = 'Usage time cannot be negative.';
    else if (mode === 'power' && n === 0)
      errors.usageTime = 'Usage time must be greater than zero.';
    else if (n > 1e12) errors.usageTime = 'Usage time is too large.';
  }

  if (showRate) {
    const n = parseNum(input.rate);
    if (n === null) errors.rate = 'Energy price is required.';
    else if (Number.isNaN(n) || n < 0)
      errors.rate = 'Energy price cannot be negative.';
    else if (
      (mode === 'power' || mode === 'time' || mode === 'energy') &&
      n === 0
    )
      errors.rate = 'Energy price must be greater than zero.';
    else if (n > 1e9) errors.rate = 'Energy price is too large.';
  }

  if (showCost) {
    const n = parseNum(input.cost);
    if (n === null) errors.cost = 'Cost is required.';
    else if (Number.isNaN(n) || n < 0) errors.cost = 'Cost cannot be negative.';
    else if (n > 1e15) errors.cost = 'Cost is too large.';
  }

  if (showEnergy) {
    const n = parseNum(input.energy);
    if (n === null) errors.energy = 'Energy is required.';
    else if (Number.isNaN(n) || n <= 0)
      errors.energy = 'Energy must be greater than zero.';
    else if (n > 1e15) errors.energy = 'Energy is too large.';
  }

  if (input.showSchedule || mode === 'multi') {
    const h = parseNum(input.hoursPerDay);
    if (input.hoursPerDay.trim()) {
      if (h === null || Number.isNaN(h) || h < 0 || h > 24)
        errors.hoursPerDay = 'Hours/day must be between 0 and 24.';
    }
    const d = parseNum(input.daysPerWeek);
    if (input.daysPerWeek.trim()) {
      if (d === null || Number.isNaN(d) || d < 0 || d > 7)
        errors.daysPerWeek = 'Days/week must be between 0 and 7.';
    }
    const b = parseNum(input.billingDays);
    if (input.billingDays.trim()) {
      if (b === null || Number.isNaN(b) || b <= 0 || b > 366)
        errors.billingDays = 'Billing days must be between 1 and 366.';
    }
  }

  if (input.billStart.trim() || input.billEnd.trim()) {
    if (!input.billStart.trim() || !input.billEnd.trim()) {
      errors.billStart = 'Provide both billing start and end dates.';
    } else {
      const a = new Date(`${input.billStart}T00:00:00Z`);
      const b = new Date(`${input.billEnd}T00:00:00Z`);
      if (Number.isNaN(a.getTime()) || Number.isNaN(b.getTime()) || b < a) {
        errors.billEnd = 'Billing end must be on or after start.';
      }
    }
  }

  if (input.showTariffAdvanced && input.tariffType === 'tiered') {
    let prev = 0;
    for (let i = 0; i < input.tiers.length; i++) {
      const tier = input.tiers[i]!;
      const rate = parseNum(tier.rate);
      if (rate === null || Number.isNaN(rate) || rate < 0) {
        errors.tiers = 'Each tier needs a non-negative rate.';
        break;
      }
      const up = tier.upToKWh.trim();
      if (!up) {
        if (i !== input.tiers.length - 1) {
          errors.tiers = 'Only the last tier may be open-ended.';
          break;
        }
      } else {
        const u = Number(up.replace(/,/g, ''));
        if (!Number.isFinite(u) || u <= prev) {
          errors.tiers = 'Tier caps must increase without gaps or overlaps.';
          break;
        }
        prev = u;
      }
    }
  }

  if (input.showTariffAdvanced && input.tariffType === 'tou' && mode === 'cost') {
    for (const [key, label, max] of [
      ['peakHours', 'Peak hours', 24],
      ['offPeakHours', 'Off-peak hours', 24],
      ['peakRate', 'Peak rate', 1e9],
      ['offPeakRate', 'Off-peak rate', 1e9],
    ] as const) {
      const n = parseNum(input[key]);
      if (n === null) (errors as Record<string, string>)[key] = `${label} required.`;
      else if (Number.isNaN(n) || n < 0)
        (errors as Record<string, string>)[key] = `${label} cannot be negative.`;
      else if (key.includes('Hours') && n > max)
        (errors as Record<string, string>)[key] = `${label} too large.`;
    }
  }

  if (input.showCharges) {
    for (const key of [
      'fixedCharge',
      'fuelAdjustment',
      'surcharge',
      'discount',
      'taxPercent',
    ] as const) {
      if (!input[key].trim()) continue;
      const n = parseNum(input[key]);
      if (n === null || Number.isNaN(n) || n < 0)
        errors[key] = 'Must be a non-negative number.';
      if (key === 'taxPercent' && n != null && n > 100)
        errors.taxPercent = 'Tax percent cannot exceed 100.';
    }
  }

  if (mode === 'multi') {
    const appErrors: Record<string, string> = {};
    if (input.appliances.length === 0) {
      errors.form = 'Add at least one appliance.';
    }
    for (const a of input.appliances) {
      const p = parseNum(a.power);
      const q = parseNum(a.quantity);
      const h = parseNum(a.hoursPerDay);
      const d = parseNum(a.daysPerWeek);
      if (p === null || Number.isNaN(p) || p <= 0)
        appErrors[a.id] = 'Enter a positive power.';
      else if (q === null || Number.isNaN(q) || q <= 0)
        appErrors[a.id] = 'Enter a positive quantity.';
      else if (h === null || Number.isNaN(h) || h < 0 || h > 24)
        appErrors[a.id] = 'Hours/day must be 0–24.';
      else if (d === null || Number.isNaN(d) || d < 0 || d > 7)
        appErrors[a.id] = 'Days/week must be 0–7.';
    }
    if (Object.keys(appErrors).length) errors.appliances = appErrors;
  }

  return errors;
}

export function hasElectricityErrors(
  errors: ElectricityCostFieldErrors,
): boolean {
  if (errors.appliances && Object.keys(errors.appliances).length > 0) return true;
  return Object.keys(errors).some((k) => k !== 'appliances');
}

export function evaluateElectricity(input: ElectricityCostInput): {
  errors: ElectricityCostFieldErrors;
  result: ElectricityCostResult | null;
} {
  const errors = validateElectricityInputs(input);
  if (hasElectricityErrors(errors)) {
    return { errors, result: null };
  }
  const result = calculateElectricity(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
  return { errors: {}, result };
}
