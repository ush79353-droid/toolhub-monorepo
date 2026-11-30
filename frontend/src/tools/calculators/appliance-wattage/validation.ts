/**
 * Appliance Wattage Calculator — validation.
 */

import {
  calculateApplianceWattage,
  normalizeHoursPerDay,
  toWatts,
} from './calculation';
import type {
  ApplianceRow,
  ApplianceWattageFieldErrors,
  ApplianceWattageInput,
  ApplianceWattageResult,
} from './types';
import { MAX_APPLIANCES } from './types';

function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function validateAppliance(
  row: ApplianceRow,
): {
  errors: Partial<Record<keyof ApplianceRow, string>>;
  line: Parameters<
    typeof calculateApplianceWattage
  >[0]['lines'][number] | null;
} {
  const errors: Partial<Record<keyof ApplianceRow, string>> = {};

  if (row.name.trim() === '') {
    errors.name = 'Enter an appliance name.';
  }

  const power = parseNumber(row.power);
  if (row.power.trim() === '') {
    errors.power = 'Enter power rating.';
  } else if (power == null) {
    errors.power = 'Enter a valid power rating.';
  } else if (power < 0) {
    errors.power = 'Power cannot be negative.';
  } else if (power === 0) {
    errors.power = 'Power must be greater than zero.';
  } else if (power > 1e7) {
    errors.power = 'Power is unrealistically large.';
  }

  const qty = parseNumber(row.quantity);
  if (row.quantity.trim() === '') {
    errors.quantity = 'Enter quantity.';
  } else if (qty == null || !Number.isInteger(qty) || qty < 1) {
    errors.quantity = 'Quantity must be a whole number ≥ 1.';
  } else if (qty > 1000) {
    errors.quantity = 'Quantity is unrealistically large.';
  }

  const hours = parseNumber(row.hoursPerDay);
  const minutes = parseNumber(row.minutesPerDay || '0');
  if (row.hoursPerDay.trim() === '' && (row.minutesPerDay.trim() === '' || minutes === 0)) {
    errors.hoursPerDay = 'Enter operating hours or minutes.';
  }
  if (hours != null && hours < 0) {
    errors.hoursPerDay = 'Hours cannot be negative.';
  }
  if (minutes != null && (minutes < 0 || minutes >= 60)) {
    errors.minutesPerDay = 'Minutes must be 0–59.99.';
  }

  let hoursPerDay = 0;
  if (
    (hours == null || hours >= 0) &&
    (minutes == null || (minutes >= 0 && minutes < 60))
  ) {
    hoursPerDay = normalizeHoursPerDay(hours ?? 0, minutes ?? 0);
    if (hoursPerDay > 24 + 1e-9) {
      errors.hoursPerDay = 'Operating time cannot exceed 24 hours/day.';
    }
  }

  const days = parseNumber(row.daysPerMonth);
  if (row.daysPerMonth.trim() === '') {
    errors.daysPerMonth = 'Enter days used per month.';
  } else if (days == null || days < 0) {
    errors.daysPerMonth = 'Days must be zero or greater.';
  } else if (days > 31) {
    errors.daysPerMonth = 'Days per month cannot exceed 31.';
  }

  const duty = parseNumber(row.dutyCyclePercent || '100');
  if (row.dutyCyclePercent.trim() !== '' && duty == null) {
    errors.dutyCyclePercent = 'Enter a valid duty cycle.';
  } else if (duty != null && (duty < 0 || duty > 100)) {
    errors.dutyCyclePercent = 'Duty cycle must be 0–100%.';
  }

  let standby = 0;
  if (row.useStandby) {
    const s = parseNumber(row.standbyWatts || '0');
    if (s == null || s < 0) {
      errors.standbyWatts = 'Enter a valid standby wattage.';
    } else {
      standby = s;
    }
  }

  if (Object.keys(errors).length > 0 || power == null || qty == null || days == null) {
    return { errors, line: null };
  }

  return {
    errors: {},
    line: {
      id: row.id,
      name: row.name.trim() || 'Appliance',
      powerWatts: toWatts(power, row.powerUnit),
      quantity: qty,
      hoursPerDay,
      daysPerMonth: days,
      dutyCyclePercent: duty ?? 100,
      standbyWatts: standby,
      useStandby: row.useStandby,
    },
  };
}

export function validateApplianceWattageInputs(
  input: ApplianceWattageInput,
): {
  errors: ApplianceWattageFieldErrors;
  result: ApplianceWattageResult | null;
} {
  const errors: ApplianceWattageFieldErrors = {};
  const applianceErrors: NonNullable<ApplianceWattageFieldErrors['appliances']> =
    {};

  if (input.appliances.length === 0) {
    errors.form = 'Add at least one appliance.';
  }
  if (input.appliances.length > MAX_APPLIANCES) {
    errors.form = `Maximum ${MAX_APPLIANCES} appliances.`;
  }

  const lines: NonNullable<
    ReturnType<typeof validateAppliance>['line']
  >[] = [];

  for (const row of input.appliances) {
    const v = validateAppliance(row);
    if (Object.keys(v.errors).length > 0) {
      applianceErrors[row.id] = v.errors;
    }
    if (v.line) lines.push(v.line);
  }

  if (Object.keys(applianceErrors).length > 0) {
    errors.appliances = applianceErrors;
  }

  const price = parseNumber(input.pricePerKWh);
  if (input.pricePerKWh.trim() === '') {
    errors.pricePerKWh = 'Enter electricity price per kWh.';
  } else if (price == null) {
    errors.pricePerKWh = 'Enter a valid price.';
  } else if (price < 0) {
    errors.pricePerKWh = 'Price cannot be negative.';
  }

  const billing = parseNumber(input.billingDays);
  if (input.billingDays.trim() === '') {
    errors.billingDays = 'Enter billing days.';
  } else if (billing == null || billing <= 0 || billing > 31) {
    errors.billingDays = 'Billing days must be 1–31.';
  }

  let fixed = 0;
  if (input.fixedMonthlyCharges.trim() !== '') {
    const f = parseNumber(input.fixedMonthlyCharges);
    if (f == null || f < 0) {
      errors.fixedMonthlyCharges = 'Enter a valid fixed charge (≥ 0).';
    } else {
      fixed = f;
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    lines.length !== input.appliances.length ||
    price == null ||
    billing == null
  ) {
    return { errors, result: null };
  }

  const result = calculateApplianceWattage({
    lines,
    pricePerKWh: price,
    billingDays: billing,
    fixedMonthlyCharges: fixed,
    currency: input.currency,
  });

  return { errors: {}, result };
}
