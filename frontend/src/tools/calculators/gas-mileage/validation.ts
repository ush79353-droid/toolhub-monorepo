import { calculateGasMileage, inputHasAnyValue } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type GasMileageFieldErrors,
  type GasMileageInput,
  type GasMileageResult,
  type UnitTab,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseRequired(
  raw: string,
  emptyMsg: string,
  invalidMsg: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: false, error: emptyMsg };
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw.trim())) {
    return { ok: false, error: invalidMsg };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n)) return { ok: false, error: invalidMsg };
  return { ok: true, value: n };
}

function parseOptionalNonNegative(
  raw: string,
  invalidMsg: string,
):
  | { ok: true; value: number | null }
  | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: true, value: null };
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw.trim())) {
    return { ok: false, error: invalidMsg };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || n < 0) {
    return { ok: false, error: invalidMsg };
  }
  return { ok: true, value: n };
}

export function evaluateGasMileage(input: GasMileageInput): {
  errors: GasMileageFieldErrors;
  result: GasMileageResult | null;
  incomplete: boolean;
} {
  if (!inputHasAnyValue(input)) {
    return { errors: {}, result: null, incomplete: true };
  }

  const errors: GasMileageFieldErrors = {};

  const currentP = parseRequired(
    input.currentOdometer,
    'Please enter a valid current odometer reading.',
    'Please enter a valid current odometer reading.',
  );
  if (!currentP.ok) errors.currentOdometer = currentP.error;
  else if (!(currentP.value > 0)) {
    errors.currentOdometer = 'Please enter a valid current odometer reading.';
  }

  const previousP = parseRequired(
    input.previousOdometer,
    'Please enter a valid previous odometer reading.',
    'Please enter a valid previous odometer reading.',
  );
  if (!previousP.ok) errors.previousOdometer = previousP.error;
  else if (previousP.value < 0) {
    errors.previousOdometer = 'Please enter a valid previous odometer reading.';
  }

  if (
    currentP.ok &&
    previousP.ok &&
    !(currentP.value > previousP.value)
  ) {
    errors.form = 'Current odometer must be greater than previous odometer.';
  }

  const fuelP = parseRequired(
    input.fuelAdded,
    'Please enter a valid amount of fuel.',
    'Please enter a valid amount of fuel.',
  );
  if (!fuelP.ok) errors.fuelAdded = fuelP.error;
  else if (!(fuelP.value > 0)) {
    errors.fuelAdded = 'Fuel added must be greater than zero.';
  }

  const priceP = parseOptionalNonNegative(
    input.fuelPrice,
    'Please enter a valid fuel price.',
  );
  if (!priceP.ok) errors.fuelPrice = priceP.error;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  try {
    const result = calculateGasMileage({
      tab: input.tab,
      currentOdometer: currentP.ok ? currentP.value : 0,
      previousOdometer: previousP.ok ? previousP.value : 0,
      distanceUnit: input.distanceUnit,
      fuelAdded: fuelP.ok ? fuelP.value : 0,
      fuelUnit: input.fuelUnit,
      fuelPrice: priceP.ok ? priceP.value : null,
    });
    return { errors: {}, result, incomplete: false };
  } catch (err) {
    return {
      errors: {
        form:
          err instanceof Error
            ? err.message
            : 'These values cannot produce a valid fuel economy result.',
      },
      result: null,
      incomplete: false,
    };
  }
}

export function resetGasMileageCalculator(tab: UnitTab = 'us'): GasMileageInput {
  const d = createDefaultInput();
  if (tab === 'us') return { ...d, tab };
  if (tab === 'metric') {
    return {
      tab: 'metric',
      currentOdometer: '18900',
      previousOdometer: '18300',
      distanceUnit: 'km',
      fuelAdded: '50',
      fuelUnit: 'L',
      fuelPrice: '1',
    };
  }
  return {
    ...d,
    tab: 'other',
    distanceUnit: 'mi',
    fuelUnit: 'us_gal',
  };
}

export function clearGasMileageCalculator(tab: UnitTab): GasMileageInput {
  return createBlankInput(tab);
}
