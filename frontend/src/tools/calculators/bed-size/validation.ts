import { calculateBedRecommendation, convertLengthToCm } from './calculation';
import type {
  BedSize,
  BedSizeFieldErrors,
  BedSizeInput,
  BedSizeResult,
} from './types';
import {
  DEFAULT_FRAME_EXTRA_CM,
  DEFAULT_WALKING_CLEARANCE_CM,
  LEGROOM_CM,
} from './types';

export interface BedSizeValidation {
  isValid: boolean;
  errors: BedSizeFieldErrors;
  result: BedSizeResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

const MAX_HEIGHT_CM = 300;
const MAX_ROOM_CM = 5000;

export function validateBedInputs(input: BedSizeInput): BedSizeValidation {
  const errors: BedSizeFieldErrors = {};
  const hu = input.heightUnit;

  const h1 = parseNumber(input.sleeperHeight);
  if (h1.blank) errors.sleeperHeight = 'Enter sleeper height.';
  else if (h1.invalid || h1.value === null)
    errors.sleeperHeight = 'Enter a valid height.';
  else if (!(h1.value > 0)) errors.sleeperHeight = 'Height must be positive.';
  else if (convertLengthToCm(h1.value, hu) > MAX_HEIGHT_CM)
    errors.sleeperHeight = 'Height is unrealistically large.';

  let secondCm: number | null = null;
  if (input.sleeperCount === 2) {
    const h2 = parseNumber(input.secondSleeperHeight);
    if (h2.blank) {
      // Optional: use primary height alone if blank
      secondCm = null;
    } else if (h2.invalid || h2.value === null)
      errors.secondSleeperHeight = 'Enter a valid second height.';
    else if (!(h2.value > 0))
      errors.secondSleeperHeight = 'Height must be positive.';
    else if (convertLengthToCm(h2.value, hu) > MAX_HEIGHT_CM)
      errors.secondSleeperHeight = 'Height is unrealistically large.';
    else secondCm = convertLengthToCm(h2.value, hu);
  }

  let legroomCm = LEGROOM_CM.standard;
  if (input.legroomPreset === 'custom') {
    const c = parseNumber(input.customLegroomCm);
    if (c.blank) errors.customLegroomCm = 'Enter custom legroom in cm.';
    else if (c.invalid || c.value === null)
      errors.customLegroomCm = 'Enter a valid legroom.';
    else if (c.value < 0)
      errors.customLegroomCm = 'Legroom cannot be negative.';
    else if (c.value > 80)
      errors.customLegroomCm = 'Legroom seems excessively large.';
    else legroomCm = c.value;
  } else {
    legroomCm = LEGROOM_CM[input.legroomPreset];
  }

  let customBed: BedSize | null = null;
  if (input.region === 'custom') {
    const cw = parseNumber(input.customWidth);
    const cl = parseNumber(input.customLength);
    if (cw.blank) errors.customWidth = 'Enter custom mattress width (cm).';
    else if (cw.invalid || cw.value === null || !(cw.value > 0))
      errors.customWidth = 'Enter a valid width in cm.';
    if (cl.blank) errors.customLength = 'Enter custom mattress length (cm).';
    else if (cl.invalid || cl.value === null || !(cl.value > 0))
      errors.customLength = 'Enter a valid length in cm.';
    if (
      !errors.customWidth &&
      !errors.customLength &&
      cw.value != null &&
      cl.value != null
    ) {
      customBed = {
        id: 'custom',
        name: input.customName.trim() || 'Custom mattress',
        region: 'custom',
        widthCm: cw.value,
        lengthCm: cl.value,
        suitableForAdults: true,
      };
    }
  }

  let room: {
    roomWidthCm: number;
    roomLengthCm: number;
    frameExtraWidthCm: number;
    frameExtraLengthCm: number;
    walkingClearanceCm: number;
    rotate: boolean;
  } | null = null;

  if (input.showRoomFit) {
    const ru = input.roomUnit;
    const rw = parseNumber(input.roomWidth);
    const rl = parseNumber(input.roomLength);
    if (rw.blank) errors.roomWidth = 'Enter room width.';
    else if (rw.invalid || rw.value === null || !(rw.value > 0))
      errors.roomWidth = 'Enter a valid room width.';
    else if (convertLengthToCm(rw.value, ru) > MAX_ROOM_CM)
      errors.roomWidth = 'Room width is unrealistically large.';

    if (rl.blank) errors.roomLength = 'Enter room length.';
    else if (rl.invalid || rl.value === null || !(rl.value > 0))
      errors.roomLength = 'Enter a valid room length.';
    else if (convertLengthToCm(rl.value, ru) > MAX_ROOM_CM)
      errors.roomLength = 'Room length is unrealistically large.';

    const few = parseNumber(input.frameExtraWidth);
    const fel = parseNumber(input.frameExtraLength);
    const wc = parseNumber(input.walkingClearance);

    let frameW = DEFAULT_FRAME_EXTRA_CM;
    let frameL = DEFAULT_FRAME_EXTRA_CM;
    let walk = DEFAULT_WALKING_CLEARANCE_CM;

    if (!few.blank) {
      if (few.invalid || few.value === null || few.value < 0)
        errors.frameExtraWidth = 'Frame extra width cannot be negative.';
      else frameW = convertLengthToCm(few.value, ru);
    }
    if (!fel.blank) {
      if (fel.invalid || fel.value === null || fel.value < 0)
        errors.frameExtraLength = 'Frame extra length cannot be negative.';
      else frameL = convertLengthToCm(fel.value, ru);
    }
    if (!wc.blank) {
      if (wc.invalid || wc.value === null || wc.value < 0)
        errors.walkingClearance = 'Walking clearance cannot be negative.';
      else walk = convertLengthToCm(wc.value, ru);
    }

    if (
      !errors.roomWidth &&
      !errors.roomLength &&
      !errors.frameExtraWidth &&
      !errors.frameExtraLength &&
      !errors.walkingClearance &&
      rw.value != null &&
      rl.value != null
    ) {
      room = {
        roomWidthCm: convertLengthToCm(rw.value, ru),
        roomLengthCm: convertLengthToCm(rl.value, ru),
        frameExtraWidthCm: frameW,
        frameExtraLengthCm: frameL,
        walkingClearanceCm: walk,
        rotate: input.rotateBed,
      };
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateBedRecommendation({
    region: input.region,
    heightUnit: hu,
    sleeperHeightCm: convertLengthToCm(h1.value!, hu),
    secondSleeperHeightCm: secondCm,
    sleeperCount: input.sleeperCount,
    extraLegroomCm: legroomCm,
    widthPreference: input.widthPreference,
    customBed,
    room,
    compareBedId:
      input.showCompare && input.compareBedId ? input.compareBedId : null,
  });

  if (!result) {
    errors.form = 'Unable to calculate a bed recommendation from these inputs.';
    return { isValid: false, errors, result: null };
  }

  return { isValid: true, errors: {}, result };
}
