import {
  convertTemperature,
  depthToCm,
  generateWhiteChristmasResult,
} from './calculation';
import { stationById } from './catalog';
import type {
  WhiteChristmasInput,
  WhiteChristmasResult,
  WcFieldErrors,
} from './types';

function parseNumber(
  raw: string,
  label: string,
  errors: WcFieldErrors,
  key: keyof WcFieldErrors,
  opts?: { allowEmpty?: boolean; allowNegative?: boolean; integer?: boolean }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (opts?.allowEmpty) return null;
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (opts?.integer && !Number.isInteger(n)) {
    errors[key] = `${label} must be a whole number.`;
    return null;
  }
  if (!opts?.allowNegative && n < 0) {
    errors[key] = `${label} cannot be negative.`;
    return null;
  }
  return n;
}

export function evaluateWhiteChristmas(input: WhiteChristmasInput): {
  errors: WcFieldErrors;
  result: WhiteChristmasResult | null;
} {
  const errors: WcFieldErrors = {};

  const thresholdVal = parseNumber(
    input.thresholdValue,
    'snow-depth threshold',
    errors,
    'thresholdValue'
  );
  const thresholdCm =
    thresholdVal != null
      ? depthToCm(thresholdVal, input.thresholdUnit)
      : null;

  if (thresholdCm != null && thresholdCm <= 0) {
    errors.thresholdValue = 'Threshold must be greater than zero.';
  }

  if (input.mode === 'historical') {
    const useManual =
      input.useCustomCounts || input.stationId === 'custom';

    if (!useManual) {
      const station = stationById(input.stationId);
      if (!station || station.id === 'custom') {
        errors.stationId = 'Select a catalog station or use custom counts.';
      }
    }

    let customQualifying = 0;
    let customValid = 0;
    if (useManual) {
      const q = parseNumber(
        input.customQualifying,
        'qualifying Christmas days',
        errors,
        'customQualifying',
        { integer: true }
      );
      const v = parseNumber(
        input.customValid,
        'valid observed years',
        errors,
        'customValid',
        { integer: true }
      );
      if (q != null) customQualifying = q;
      if (v != null) customValid = v;
      if (q != null && v != null && q > v) {
        errors.customQualifying =
          'Qualifying years cannot exceed valid observed years.';
      }
      if (v != null && v <= 0) {
        errors.customValid =
          'Valid observed years must be at least 1 (exclude missing years).';
      }
    }

    if (
      thresholdCm == null ||
      thresholdCm <= 0 ||
      Object.keys(errors).length > 0
    ) {
      return { errors, result: null };
    }

    return {
      errors,
      result: generateWhiteChristmasResult({
        mode: 'historical',
        stationId: input.stationId,
        useCustomCounts: useManual,
        customLocationLabel: input.customLocationLabel,
        customQualifying,
        customValid,
        customPeriodLabel: input.customPeriodLabel,
        thresholdCm,
        thresholdUnit: input.thresholdUnit,
        snowDepthCm: null,
        freshSnowfallCm: null,
        coverage: input.coverage,
        temperatureC: null,
        observationDate: '',
      }),
    };
  }

  // Custom mode
  const snowDepthVal = parseNumber(
    input.snowDepth,
    'snow depth',
    errors,
    'snowDepth',
    {
      allowEmpty:
        input.coverage === 'unknown' || input.coverage === 'none',
    }
  );
  const freshVal = parseNumber(
    input.freshSnowfall,
    'fresh snowfall',
    errors,
    'freshSnowfall',
    { allowEmpty: true }
  );
  const tempVal = parseNumber(
    input.temperature,
    'temperature',
    errors,
    'temperature',
    { allowEmpty: true, allowNegative: true }
  );

  if (
    thresholdCm == null ||
    thresholdCm <= 0 ||
    Object.keys(errors).length > 0
  ) {
    // Still allow building a result when only optional fields fail? No — return null.
    // But if only optional temp/fresh empty, errors may be empty.
  }

  if (thresholdCm == null || thresholdCm <= 0 || errors.thresholdValue) {
    return { errors, result: null };
  }
  if (errors.snowDepth) {
    return { errors, result: null };
  }

  const snowDepthCm =
    snowDepthVal != null
      ? depthToCm(snowDepthVal, input.snowDepthUnit)
      : null;
  const freshSnowfallCm =
    freshVal != null ? depthToCm(freshVal, input.freshUnit) : null;
  const temperatureC =
    tempVal != null
      ? convertTemperature(tempVal, input.tempUnit, 'C')
      : null;

  const result = generateWhiteChristmasResult({
    mode: 'custom',
    stationId: input.stationId,
    useCustomCounts: false,
    customLocationLabel: input.customLocationLabel,
    customQualifying: 0,
    customValid: 0,
    customPeriodLabel: '',
    thresholdCm,
    thresholdUnit: input.thresholdUnit,
    snowDepthCm,
    freshSnowfallCm,
    coverage: input.coverage,
    temperatureC,
    observationDate: input.observationDate.trim(),
  });

  return { errors, result };
}
