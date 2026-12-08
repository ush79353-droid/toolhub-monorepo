import { findSolarLocation } from '@/tools/calculators/solar-panel/presets';
import { calculateSolarPanelWattage } from './calculation';
import type {
  SolarPanelWattageFieldErrors,
  SolarPanelWattageInput,
  SolarPanelWattageResult,
} from './types';

function parsePositive(
  raw: string,
  field: keyof SolarPanelWattageInput,
  errors: SolarPanelWattageFieldErrors,
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[field] = 'Enter a value.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[field] = 'Enter a valid number.';
    return null;
  }
  if (n <= 0) {
    errors[field] = 'Must be greater than 0.';
    return null;
  }
  return n;
}

export function validateSolarPanelWattageInput(
  input: SolarPanelWattageInput,
): {
  errors: SolarPanelWattageFieldErrors;
  result: SolarPanelWattageResult | null;
} {
  const errors: SolarPanelWattageFieldErrors = {};
  const kwhPerYear = parsePositive(input.kwhPerYear, 'kwhPerYear', errors);
  const billOffsetPct = parsePositive(
    input.billOffsetPct,
    'billOffsetPct',
    errors,
  );
  const efficiencyPct = parsePositive(
    input.efficiencyPct,
    'efficiencyPct',
    errors,
  );

  let solarHoursPerDay: number | null = null;
  if (input.useLocationHours) {
    if (!input.locationId) {
      errors.locationId = 'Select a location.';
    } else {
      const loc = findSolarLocation(input.locationId);
      if (!loc) errors.locationId = 'Unknown location.';
      else solarHoursPerDay = loc.hours;
    }
  } else {
    solarHoursPerDay = parsePositive(
      input.solarHoursPerDay,
      'solarHoursPerDay',
      errors,
    );
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateSolarPanelWattage({
      kwhPerYear: kwhPerYear!,
      solarHoursPerDay: solarHoursPerDay!,
      billOffsetPct: billOffsetPct!,
      efficiencyPct: efficiencyPct!,
    }),
  };
}
