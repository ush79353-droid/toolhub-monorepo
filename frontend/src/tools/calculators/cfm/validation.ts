import {
  calculateCfmFromRoomM,
  calculateCfmFromVolumeM3,
} from './calculation';
import type { CfmFieldErrors, CfmInput, CfmResult } from './types';

export interface CfmValidation {
  isValid: boolean;
  errors: CfmFieldErrors;
  result: CfmResult | null;
  derived: Partial<CfmInput>;
}

function parsePos(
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

function fmt(n: number, digits = 4): string {
  const s = n.toFixed(digits);
  return s.replace(/\.?0+$/, '') || '0';
}

/**
 * Keep L×W ↔ area and area×H ↔ volume linked. Prefer L/W/H when present;
 * otherwise use entered volume.
 */
export function validateCfmInput(input: CfmInput): CfmValidation {
  const length = parsePos(input.lengthM);
  const width = parsePos(input.widthM);
  const area = parsePos(input.floorAreaM2);
  const height = parsePos(input.ceilingHeightM);
  const volume = parsePos(input.volumeM3);
  const ach = parsePos(input.ach);

  const anyDim =
    !length.blank ||
    !width.blank ||
    !area.blank ||
    !height.blank ||
    !volume.blank;
  // Defaults may include ACH=4 with empty dimensions — wait for room size.
  if (!anyDim) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: CfmFieldErrors = {};
  const derived: Partial<CfmInput> = {};

  if (ach.blank || ach.invalid || ach.value === null || !(ach.value > 0)) {
    errors.ach = 'Enter a positive air changes per hour.';
  }

  const lengthM = length.value;
  const widthM = width.value;
  let areaM2 = area.value;
  const heightM = height.value;
  let volumeM3 = volume.value;

  if (
    lengthM !== null &&
    widthM !== null &&
    lengthM > 0 &&
    widthM > 0
  ) {
    areaM2 = lengthM * widthM;
    derived.floorAreaM2 = fmt(areaM2);
  } else if (
    area.invalid ||
    (area.value !== null && !(area.value > 0) && !area.blank)
  ) {
    errors.floorAreaM2 = 'Enter a positive floor area.';
  }

  if (
    areaM2 !== null &&
    heightM !== null &&
    areaM2 > 0 &&
    heightM > 0
  ) {
    volumeM3 = areaM2 * heightM;
    derived.volumeM3 = fmt(volumeM3);
  }

  // Validate positives when provided
  for (const [key, parsed] of [
    ['lengthM', length],
    ['widthM', width],
    ['floorAreaM2', area],
    ['ceilingHeightM', height],
    ['volumeM3', volume],
  ] as const) {
    if (
      !parsed.blank &&
      (parsed.invalid || parsed.value === null || !(parsed.value > 0))
    ) {
      errors[key] = 'Enter a positive value.';
    }
  }

  if (Object.keys(errors).length > 0 || ach.value === null) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    let result: CfmResult;
    if (
      lengthM !== null &&
      widthM !== null &&
      heightM !== null &&
      lengthM > 0 &&
      widthM > 0 &&
      heightM > 0
    ) {
      result = calculateCfmFromRoomM(lengthM, widthM, heightM, ach.value);
      derived.floorAreaM2 = fmt(result.floorAreaM2);
      derived.volumeM3 = fmt(result.volumeM3);
    } else if (volumeM3 !== null && volumeM3 > 0) {
      result = calculateCfmFromVolumeM3(volumeM3, ach.value);
      if (areaM2 !== null && areaM2 > 0) {
        result = { ...result, floorAreaM2: areaM2 };
      }
    } else {
      return {
        isValid: false,
        errors: {
          form: 'Enter length & width & height, or volume (and ACH).',
        },
        result: null,
        derived,
      };
    }
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate CFM.',
      },
      result: null,
      derived,
    };
  }
}
