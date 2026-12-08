import {
  calculateHeatIndexFromDewPoint,
  calculateHeatIndexFromHumidity,
  convertTemperature,
} from './calculation';
import {
  createBlankDewPointInput,
  createBlankHumidityInput,
  createDefaultInput,
  type DewPointModeInput,
  type HeatIndexFieldErrors,
  type HeatIndexInput,
  type HeatIndexResult,
  type HumidityModeInput,
} from './types';

function parseNumber(
  raw: string,
  label: string,
): { ok: true; value: number } | { ok: false; error: string } {
  const t = raw.trim();
  if (!t) return { ok: false, error: `Enter ${label}.` };
  if (!/^-?\d+(\.\d+)?$/.test(t)) {
    return { ok: false, error: `${label} must be a number.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  return { ok: true, value: n };
}

export function evaluateHumidityMode(input: HumidityModeInput): {
  errors: HeatIndexFieldErrors;
  result: HeatIndexResult | null;
  incomplete: boolean;
} {
  const errors: HeatIndexFieldErrors = {};
  const blank = !input.airTemp.trim() && !input.humidity.trim();
  if (blank) return { errors: {}, result: null, incomplete: true };

  const air = parseNumber(input.airTemp, 'air temperature');
  if (!air.ok) errors.humAirTemp = air.error;

  const hum = parseNumber(input.humidity, 'relative humidity');
  if (!hum.ok) {
    errors.humidity = hum.error;
  } else if (hum.value < 0 || hum.value > 100) {
    errors.humidity = 'Relative humidity must be between 0 and 100%.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const result = calculateHeatIndexFromHumidity({
    airTemp: air.ok ? air.value : 0,
    airUnit: input.airUnit,
    humidity: hum.ok ? hum.value : 0,
  });
  return { errors: {}, result, incomplete: false };
}

export function evaluateDewPointMode(input: DewPointModeInput): {
  errors: HeatIndexFieldErrors;
  result: HeatIndexResult | null;
  incomplete: boolean;
} {
  const errors: HeatIndexFieldErrors = {};
  const blank = !input.airTemp.trim() && !input.dewPoint.trim();
  if (blank) return { errors: {}, result: null, incomplete: true };

  const air = parseNumber(input.airTemp, 'air temperature');
  if (!air.ok) errors.dewAirTemp = air.error;

  const dew = parseNumber(input.dewPoint, 'dew point');
  if (!dew.ok) errors.dewPoint = dew.error;

  if (air.ok && dew.ok) {
    const airC = convertTemperature(air.value, input.airUnit, 'C');
    const dewC = convertTemperature(dew.value, input.dewUnit, 'C');
    if (dewC > airC + 0.05) {
      errors.dewPoint =
        'Dew point cannot exceed air temperature under normal conditions.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, incomplete: true };
  }

  const result = calculateHeatIndexFromDewPoint({
    airTemp: air.ok ? air.value : 0,
    airUnit: input.airUnit,
    dewPoint: dew.ok ? dew.value : 0,
    dewUnit: input.dewUnit,
  });
  return { errors: {}, result, incomplete: false };
}

export function resetHeatIndexCalculator(): HeatIndexInput {
  return createDefaultInput();
}

export function clearHumidityMode(prev: HeatIndexInput): HeatIndexInput {
  return { ...prev, humidity: createBlankHumidityInput() };
}

export function clearDewPointMode(prev: HeatIndexInput): HeatIndexInput {
  return { ...prev, dewPoint: createBlankDewPointInput() };
}

export function clearHeatIndexCalculator(): HeatIndexInput {
  return {
    humidity: createBlankHumidityInput(),
    dewPoint: createBlankDewPointInput(),
  };
}
