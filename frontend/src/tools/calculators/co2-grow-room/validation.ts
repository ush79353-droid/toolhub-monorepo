import { calculateCo2GrowRoom } from './calculation';
import type {
  Co2GrowRoomFieldErrors,
  Co2GrowRoomInput,
  Co2GrowRoomResult,
} from './types';

export interface Co2GrowRoomValidation {
  isValid: boolean;
  errors: Co2GrowRoomFieldErrors;
  result: Co2GrowRoomResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateCo2GrowRoomInput(
  input: Co2GrowRoomInput,
): Co2GrowRoomValidation {
  const width = parseNum(input.widthM);
  const length = parseNum(input.lengthM);
  const height = parseNum(input.heightM);
  const volume = parseNum(input.volumeM3);
  const current = parseNum(input.currentPpm);
  const target = parseNum(input.targetPpm);
  const time = parseNum(input.timeMinutes);

  if (current.blank || target.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const hasDims =
    !width.blank && !length.blank && !height.blank;
  const hasVolume = !volume.blank;
  if (!hasDims && !hasVolume) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: Co2GrowRoomFieldErrors = {};
  const checkPos = (
    p: ReturnType<typeof parseNum>,
    key: keyof Co2GrowRoomInput,
    label: string,
  ) => {
    if (p.blank) return;
    if (p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
    }
  };
  checkPos(width, 'widthM', 'width');
  checkPos(length, 'lengthM', 'length');
  checkPos(height, 'heightM', 'height');
  checkPos(volume, 'volumeM3', 'volume');
  checkPos(time, 'timeMinutes', 'time');

  if (
    current.invalid ||
    current.value === null ||
    current.value < 0
  ) {
    errors.currentPpm = 'Enter a non-negative current CO₂ (ppm).';
  }
  if (target.invalid || target.value === null || target.value < 0) {
    errors.targetPpm = 'Enter a non-negative target CO₂ (ppm).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateCo2GrowRoom({
      widthM: width.blank ? null : width.value,
      lengthM: length.blank ? null : length.value,
      heightM: height.blank ? null : height.value,
      volumeM3: volume.blank ? null : volume.value,
      currentPpm: current.value!,
      targetPpm: target.value!,
      timeMinutes: time.blank ? null : time.value,
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
