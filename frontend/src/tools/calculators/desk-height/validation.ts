/**
 * Desk Height — input validation (pure).
 */

import {
  computeDeskHeight,
  IN_PER_FT,
  MAX_STATURE_CM,
  MIN_STATURE_CM,
  statureFromFields,
} from './calculation';
import type {
  DeskHeightFieldErrors,
  DeskHeightInput,
  DeskHeightResult,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNumber(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function parseOptionalNonneg(raw: string, label: string): {
  value: number | null;
  error?: string;
} {
  if (trim(raw) === '') return { value: null };
  const n = parseNumber(raw);
  if (n === null || n < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value: n };
}

export function validateDeskHeightInputs(input: DeskHeightInput): {
  ok: boolean;
  errors: DeskHeightFieldErrors;
  statureCm: number | null;
} {
  const errors: DeskHeightFieldErrors = {};
  let statureCm: number | null = null;

  if (input.unitMode === 'cm') {
    if (trim(input.heightCm) === '') {
      errors.height = 'Height is required.';
    } else {
      const h = parseNumber(input.heightCm);
      if (h === null || h <= 0) {
        errors.height = 'Height must be a positive number.';
      } else if (h < MIN_STATURE_CM || h > MAX_STATURE_CM) {
        errors.height = `Height must be between ${MIN_STATURE_CM} and ${MAX_STATURE_CM} cm.`;
      } else {
        statureCm = h;
      }
    }
  } else {
    const ft = parseNumber(input.heightFt);
    const inch = parseNumber(input.heightIn);
    if (trim(input.heightFt) === '' && trim(input.heightIn) === '') {
      errors.height = 'Height is required.';
    } else if (
      ft === null ||
      ft < 0 ||
      !Number.isInteger(ft) ||
      inch === null ||
      inch < 0
    ) {
      errors.height =
        'Enter nonnegative feet (whole number) and nonnegative inches.';
    } else if (inch >= IN_PER_FT) {
      errors.height = 'Inches must be less than 12 (or convert to feet).';
    } else {
      const cm = statureFromFields('ftin', null, ft, inch)!;
      if (cm < MIN_STATURE_CM || cm > MAX_STATURE_CM) {
        errors.height = `Height must be between ${MIN_STATURE_CM} and ${MAX_STATURE_CM} cm.`;
      } else {
        statureCm = cm;
      }
    }
  }

  const kb = parseOptionalNonneg(
    input.keyboardThicknessCm,
    'Keyboard thickness'
  );
  if (kb.error) errors.keyboardThicknessCm = kb.error;

  const se = parseOptionalNonneg(input.seatedElbowCm, 'Seated elbow height');
  if (se.error) errors.seatedElbowCm = se.error;
  const ste = parseOptionalNonneg(
    input.standingElbowCm,
    'Standing elbow height'
  );
  if (ste.error) errors.standingElbowCm = ste.error;
  const ch = parseOptionalNonneg(input.chairSeatCm, 'Chair seat height');
  if (ch.error) errors.chairSeatCm = ch.error;
  const ll = parseOptionalNonneg(input.lowerLegCm, 'Lower-leg height');
  if (ll.error) errors.lowerLegCm = ll.error;
  const sey = parseOptionalNonneg(input.seatedEyeCm, 'Seated eye height');
  if (sey.error) errors.seatedEyeCm = sey.error;
  const stey = parseOptionalNonneg(input.standingEyeCm, 'Standing eye height');
  if (stey.error) errors.standingEyeCm = stey.error;

  if (input.showDeskFit) {
    const dmin = parseNumber(input.deskMinCm);
    const dmax = parseNumber(input.deskMaxCm);
    if (trim(input.deskMinCm) === '' || dmin === null || dmin < 0) {
      errors.deskMinCm = 'Enter a valid minimum desk height.';
    }
    if (trim(input.deskMaxCm) === '' || dmax === null || dmax < 0) {
      errors.deskMaxCm = 'Enter a valid maximum desk height.';
    }
    if (
      dmin != null &&
      dmax != null &&
      dmin >= 0 &&
      dmax >= 0 &&
      dmin > dmax
    ) {
      errors.deskMinCm =
        'Minimum desk height cannot exceed maximum desk height.';
    }
  }

  // Consistency: elbow should not exceed stature by a wild margin
  if (statureCm != null) {
    if (se.value != null && se.value > statureCm * 0.85) {
      errors.seatedElbowCm =
        'Seated elbow height looks inconsistent with stature.';
    }
    if (ste.value != null && ste.value > statureCm * 1.05) {
      errors.standingElbowCm =
        'Standing elbow height looks inconsistent with stature.';
    }
  }

  return { ok: Object.keys(errors).length === 0, errors, statureCm };
}

export function evaluateDeskHeight(input: DeskHeightInput): {
  errors: DeskHeightFieldErrors;
  result: DeskHeightResult | null;
} {
  const { ok, errors, statureCm } = validateDeskHeightInputs(input);
  if (!ok || statureCm == null) return { errors, result: null };

  const kbRaw = parseNumber(input.keyboardThicknessCm);
  const keyboardThicknessCm = kbRaw == null ? 0 : kbRaw;

  const opt = (raw: string): number | null => {
    const n = parseNumber(raw);
    return n == null || trim(raw) === '' ? null : n;
  };

  let deskFit: {
    deskMinCm: number;
    deskMaxCm: number;
    deskType: DeskHeightInput['deskType'];
  } | null = null;
  if (input.showDeskFit) {
    deskFit = {
      deskMinCm: parseNumber(input.deskMinCm)!,
      deskMaxCm: parseNumber(input.deskMaxCm)!,
      deskType: input.deskType,
    };
  }

  try {
    const result = computeDeskHeight({
      statureCm,
      position: input.position,
      keyboardThicknessCm,
      seatedElbowCm: opt(input.seatedElbowCm),
      standingElbowCm: opt(input.standingElbowCm),
      chairSeatCm: opt(input.chairSeatCm),
      lowerLegCm: opt(input.lowerLegCm),
      seatedEyeCm: opt(input.seatedEyeCm),
      standingEyeCm: opt(input.standingEyeCm),
      deskFit,
    });
    return { errors: {}, result };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
