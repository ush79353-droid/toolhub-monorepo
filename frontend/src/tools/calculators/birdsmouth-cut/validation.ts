import { calculateBirdsmouthCut, thetaFromPitch } from './calculation';
import type {
  BirdsmouthCutFieldErrors,
  BirdsmouthCutInput,
  BirdsmouthCutResult,
} from './types';

export interface BirdsmouthCutValidation {
  isValid: boolean;
  errors: BirdsmouthCutFieldErrors;
  result: BirdsmouthCutResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

function requirePos(
  errors: BirdsmouthCutFieldErrors,
  key: keyof BirdsmouthCutInput,
  raw: string,
  label: string,
): number | null {
  const parsed = parseNum(raw);
  if (
    parsed.blank ||
    parsed.invalid ||
    parsed.value === null ||
    !(parsed.value > 0)
  ) {
    errors[key] = `Enter a positive ${label}.`;
    return null;
  }
  return parsed.value;
}

export function validateBirdsmouthCutInput(
  input: BirdsmouthCutInput,
): BirdsmouthCutValidation {
  if (
    [
      input.buildingWidthM,
      input.ridgeThicknessCm,
      input.pitchAngleDeg,
      input.pitchPercent,
      input.pitchX12,
      input.seatCutCm,
      input.overhangM,
    ].every((f) => f.trim() === '')
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BirdsmouthCutFieldErrors = {};
  const W = requirePos(
    errors,
    'buildingWidthM',
    input.buildingWidthM,
    'building width',
  );
  const ridgeCmParsed = parseNum(input.ridgeThicknessCm);
  let ridgeCm: number | null = null;
  if (
    ridgeCmParsed.blank ||
    ridgeCmParsed.invalid ||
    ridgeCmParsed.value === null ||
    ridgeCmParsed.value < 0
  ) {
    errors.ridgeThicknessCm = 'Enter a non-negative ridge thickness.';
  } else {
    ridgeCm = ridgeCmParsed.value;
  }

  const seatCm = requirePos(
    errors,
    'seatCutCm',
    input.seatCutCm,
    'seat cut length',
  );
  const overhangParsed = parseNum(input.overhangM);
  let overhangM: number | null = null;
  if (
    overhangParsed.blank ||
    overhangParsed.invalid ||
    overhangParsed.value === null ||
    overhangParsed.value < 0
  ) {
    errors.overhangM = 'Enter a non-negative overhang.';
  } else {
    overhangM = overhangParsed.value;
  }

  let angleDeg: number | undefined;
  let percent: number | undefined;
  let x12: number | undefined;
  if (input.pitchMode === 'angle') {
    const a = requirePos(
      errors,
      'pitchAngleDeg',
      input.pitchAngleDeg,
      'pitch angle',
    );
    if (a !== null) {
      if (!(a < 90)) errors.pitchAngleDeg = 'Pitch angle must be below 90°.';
      else angleDeg = a;
    }
  } else if (input.pitchMode === 'percent') {
    const p = requirePos(
      errors,
      'pitchPercent',
      input.pitchPercent,
      'pitch percent',
    );
    if (p !== null) percent = p;
  } else {
    const x = requirePos(errors, 'pitchX12', input.pitchX12, 'pitch x:12');
    if (x !== null) x12 = x;
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const thetaRad = thetaFromPitch({
      mode: input.pitchMode,
      angleDeg,
      percent,
      x12,
    });
    const result = calculateBirdsmouthCut({
      buildingWidthM: W!,
      ridgeThicknessM: ridgeCm! / 100,
      thetaRad,
      seatCutM: seatCm! / 100,
      overhangM: overhangM!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate birdsmouth cut.',
      },
      result: null,
    };
  }
}
