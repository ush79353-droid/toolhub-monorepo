import {
  calculateDilution,
  parseDilutionRatio,
  resolveRatioParts,
  toLiters,
  validateDilutionRatio,
} from './calculation';
import type {
  DilutionRatioFieldErrors,
  DilutionRatioInput,
  DilutionRatioResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

export function validateDilutionInputs(
  input: DilutionRatioInput,
): DilutionRatioFieldErrors {
  const errors: DilutionRatioFieldErrors = {};
  const mode = input.mode;

  if (mode !== 'from-volumes' && mode !== 'dilution-factor') {
    if (input.ratioPreset === 'custom') {
      const a = parseNum(input.concentrateParts);
      const b = parseNum(input.otherParts);
      if (a === null) errors.concentrateParts = 'Concentrate parts are required.';
      else if (Number.isNaN(a) || a <= 0)
        errors.concentrateParts = 'Concentrate parts must be greater than zero.';
      if (b === null) errors.otherParts = 'Other parts are required.';
      else if (Number.isNaN(b) || b <= 0)
        errors.otherParts = 'Other parts must be greater than zero.';
      if (a != null && b != null && !Number.isNaN(a) && !Number.isNaN(b)) {
        const msg = validateDilutionRatio(a, b, input.convention);
        if (msg) errors.form = msg;
      }
    } else {
      const parsed = parseDilutionRatio(input.ratioPreset);
      if (!parsed) errors.form = 'Invalid ratio preset.';
      else {
        const msg = validateDilutionRatio(
          parsed.concentrateParts,
          parsed.otherParts,
          input.convention,
        );
        if (msg) errors.form = msg;
      }
    }
  }

  const needFinal = mode === 'from-final' || mode === 'dilution-factor';
  const needConc =
    mode === 'from-concentrate' ||
    mode === 'from-volumes' ||
    mode === 'dilution-factor';
  const needSolv = mode === 'from-solvent' || mode === 'from-volumes';

  if (needFinal) {
    const n = parseNum(input.finalVolume);
    if (n === null) errors.finalVolume = 'Final volume is required.';
    else if (Number.isNaN(n) || n <= 0)
      errors.finalVolume = 'Final volume must be greater than zero.';
    else if (n > 1e15) errors.finalVolume = 'Final volume is too large.';
  }

  if (needConc) {
    const n = parseNum(input.concentrateVolume);
    if (n === null) errors.concentrateVolume = 'Concentrate volume is required.';
    else if (Number.isNaN(n) || n <= 0)
      errors.concentrateVolume = 'Concentrate volume must be greater than zero.';
    else if (n > 1e15) errors.concentrateVolume = 'Concentrate volume is too large.';
  }

  if (needSolv) {
    const n = parseNum(input.solventVolume);
    if (n === null) errors.solventVolume = 'Solvent volume is required.';
    else if (Number.isNaN(n) || n <= 0)
      errors.solventVolume = 'Solvent volume must be greater than zero.';
    else if (n > 1e15) errors.solventVolume = 'Solvent volume is too large.';
  }

  if (mode === 'dilution-factor') {
    const cv = parseNum(input.concentrateVolume);
    const fv = parseNum(input.finalVolume);
    if (
      cv != null &&
      fv != null &&
      !Number.isNaN(cv) &&
      !Number.isNaN(fv) &&
      cv > 0 &&
      fv > 0 &&
      toLiters(cv, input.volumeUnit) >= toLiters(fv, input.volumeUnit)
    ) {
      errors.form =
        'Concentrate volume must be less than final volume for a dilution.';
    }
  }

  const chart = parseNum(input.chartFinalVolume);
  if (input.chartFinalVolume.trim()) {
    if (chart === null || Number.isNaN(chart) || chart < 0)
      errors.chartFinalVolume = 'Chart volume must be a non-negative number.';
    else if (chart === 0)
      errors.chartFinalVolume = 'Chart volume must be greater than zero when set.';
  }

  return errors;
}

export function hasDilutionErrors(errors: DilutionRatioFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function evaluateDilution(
  input: DilutionRatioInput,
): {
  errors: DilutionRatioFieldErrors;
  result: DilutionRatioResult | null;
} {
  const errors = validateDilutionInputs(input);
  if (hasDilutionErrors(errors)) {
    return { errors, result: null };
  }
  if (modeNeedsRatio(input.mode)) {
    const parts = resolveRatioParts(input);
    if ('error' in parts) {
      return { errors: { form: parts.error }, result: null };
    }
  }
  const result = calculateDilution(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
  return { errors: {}, result };
}

function modeNeedsRatio(mode: DilutionRatioInput['mode']): boolean {
  return mode !== 'from-volumes' && mode !== 'dilution-factor';
}
