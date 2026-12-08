import {
  detectSolveTarget,
  solveDewPointTrio,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type DewPointFieldErrors,
  type DewPointInput,
  type DewPointResult,
} from './types';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parseOptionalNumber(
  raw: string,
  label: string,
):
  | { ok: true; value: number | null }
  | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: true, value: null };
  if (!/^-?\d+(\.\d+)?$/.test(raw.trim())) {
    return { ok: false, error: `${label} must be a number.` };
  }
  const n = Number(raw.trim());
  if (!Number.isFinite(n)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  return { ok: true, value: n };
}

export function evaluateDewPoint(input: DewPointInput): {
  errors: DewPointFieldErrors;
  result: DewPointResult | null;
  incomplete: boolean;
  solvingFor: string | null;
} {
  const errors: DewPointFieldErrors = {};
  const airP = parseOptionalNumber(input.airTemp, 'Air temperature');
  if (!airP.ok) errors.airTemp = airP.error;
  const humP = parseOptionalNumber(input.humidity, 'Relative humidity');
  if (!humP.ok) {
    errors.humidity = humP.error;
  } else if (humP.value != null && (humP.value < 0 || humP.value > 100)) {
    errors.humidity = 'Relative humidity must be between 0 and 100%.';
  }
  const dewP = parseOptionalNumber(input.dewPoint, 'Dew point');
  if (!dewP.ok) errors.dewPoint = dewP.error;

  const filled = {
    air: airP.ok && airP.value != null,
    humidity: humP.ok && humP.value != null,
    dew: dewP.ok && dewP.value != null,
  };

  const none =
    !isFilled(input.airTemp) &&
    !isFilled(input.humidity) &&
    !isFilled(input.dewPoint);
  if (none) {
    return {
      errors: {},
      result: null,
      incomplete: true,
      solvingFor: null,
    };
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true, solvingFor: null };
  }

  const detected = detectSolveTarget(filled);
  if (!detected.ok) {
    return {
      errors: { form: detected.error },
      result: null,
      incomplete: true,
      solvingFor: null,
    };
  }

  // RH = 0 cannot produce a finite dew point via ln(RH/100).
  if (
    detected.target === 'dew-point' &&
    humP.ok &&
    humP.value != null &&
    humP.value <= 0
  ) {
    return {
      errors: {
        humidity:
          'Relative humidity must be greater than 0% to calculate dew point.',
      },
      result: null,
      incomplete: true,
      solvingFor: null,
    };
  }
  if (
    detected.target === 'air-temp' &&
    humP.ok &&
    humP.value != null &&
    humP.value <= 0
  ) {
    return {
      errors: {
        humidity:
          'Relative humidity must be greater than 0% to calculate air temperature.',
      },
      result: null,
      incomplete: true,
      solvingFor: null,
    };
  }

  const solvingFor =
    detected.target === 'dew-point'
      ? 'Dew point temperature'
      : detected.target === 'humidity'
        ? 'Relative humidity'
        : 'Air temperature';

  try {
    const result = solveDewPointTrio({
      airTemp: airP.ok ? airP.value : null,
      airUnit: input.airUnit,
      humidity: humP.ok ? humP.value : null,
      dewPoint: dewP.ok ? dewP.value : null,
      dewUnit: input.dewUnit,
    });
    return { errors: {}, result, incomplete: false, solvingFor };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Unable to calculate.',
      },
      result: null,
      incomplete: false,
      solvingFor,
    };
  }
}

export function resetDewPointCalculator(): DewPointInput {
  return createDefaultInput();
}

export function clearDewPointCalculator(): DewPointInput {
  return createBlankInput();
}
