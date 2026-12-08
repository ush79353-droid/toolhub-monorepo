import { findSolarLocation } from './presets';
import { calculateSolarPanel } from './calculation';
import type {
  SolarPanelFieldErrors,
  SolarPanelInput,
  SolarPanelResult,
} from './types';

function parsePositive(
  raw: string,
  field: keyof SolarPanelInput,
  errors: SolarPanelFieldErrors,
  opts?: { allowZero?: boolean; optional?: boolean },
): number | null {
  const t = raw.trim();
  if (t === '') {
    if (opts?.optional) return null;
    errors[field] = 'Enter a value.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[field] = 'Enter a valid number.';
    return null;
  }
  if (opts?.allowZero ? n < 0 : n <= 0) {
    errors[field] = opts?.allowZero
      ? 'Cannot be negative.'
      : 'Must be greater than 0.';
    return null;
  }
  return n;
}

export function validateSolarPanelInput(input: SolarPanelInput): {
  errors: SolarPanelFieldErrors;
  result: SolarPanelResult | null;
} {
  const errors: SolarPanelFieldErrors = {};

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
  const panelAreaM2 = parsePositive(input.panelAreaM2, 'panelAreaM2', errors);
  const powerPerPanelW = parsePositive(
    input.powerPerPanelW,
    'powerPerPanelW',
    errors,
  );
  const roofAreaM2 = parsePositive(input.roofAreaM2, 'roofAreaM2', errors, {
    optional: true,
    allowZero: true,
  });

  let solarHoursPerDay: number | null = null;
  if (input.useLocationHours) {
    if (!input.locationId) {
      errors.locationId = 'Select a location.';
    } else {
      const loc = findSolarLocation(input.locationId);
      if (!loc) {
        errors.locationId = 'Unknown location.';
      } else {
        solarHoursPerDay = loc.hours;
      }
    }
  } else {
    solarHoursPerDay = parsePositive(
      input.solarHoursPerDay,
      'solarHoursPerDay',
      errors,
    );
  }

  if (
    efficiencyPct != null &&
    efficiencyPct === 0
  ) {
    errors.efficiencyPct = 'Efficiency must be greater than 0.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateSolarPanel({
      kwhPerYear: kwhPerYear!,
      solarHoursPerDay: solarHoursPerDay!,
      billOffsetPct: billOffsetPct!,
      efficiencyPct: efficiencyPct!,
      panelAreaM2: panelAreaM2!,
      powerPerPanelW: powerPerPanelW!,
      roofAreaM2,
    }),
  };
}
