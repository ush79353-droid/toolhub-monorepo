/**
 * Sofa Size — input validation (pure).
 */

import { calculateSofaSize, toMeters } from './calculation';
import {
  COMFORT_CM,
  type SofaSizeFieldErrors,
  type SofaSizeInput,
  type SofaSizeResult,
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

function requirePositive(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n <= 0) return `${label} must be greater than zero.`;
  return undefined;
}

function requireNonNeg(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  return undefined;
}

export function validateSofaSizeInputs(input: SofaSizeInput): {
  ok: boolean;
  errors: SofaSizeFieldErrors;
} {
  const errors: SofaSizeFieldErrors = {};

  const w = requirePositive(input.overallWidth, 'Overall width');
  if (w) errors.overallWidth = w;
  const d = requirePositive(input.overallDepth, 'Overall depth');
  if (d) errors.overallDepth = d;
  const h = requirePositive(input.overallHeight, 'Overall height');
  if (h) errors.overallHeight = h;

  const sh = requirePositive(input.seatHeight, 'Seat height');
  if (sh) errors.seatHeight = sh;
  const sd = requirePositive(input.seatDepth, 'Seat depth');
  if (sd) errors.seatDepth = sd;

  const al = requireNonNeg(input.armLeft, 'Left armrest');
  if (al) errors.armLeft = al;
  const ar = requireNonNeg(input.armRight, 'Right armrest');
  if (ar) errors.armRight = ar;

  const seats = requirePositive(input.seats, 'Seating positions');
  if (seats) errors.seats = seats;
  else {
    const n = parseNumber(input.seats);
    if (n !== null && (!Number.isInteger(n) || n < 1)) {
      errors.seats = 'Seating positions must be a positive whole number.';
    }
  }

  if (!input.useComfortPreset) {
    const pw = requirePositive(input.personWidth, 'Width per person');
    if (pw) errors.personWidth = pw;
  }

  const ow = parseNumber(input.overallWidth);
  const left = parseNumber(input.armLeft);
  const right = parseNumber(input.armRight);
  if (
    ow !== null &&
    left !== null &&
    right !== null &&
    !errors.overallWidth &&
    !errors.armLeft &&
    !errors.armRight
  ) {
    if (left + right > ow) {
      errors.form =
        'The combined armrest width cannot exceed the overall sofa width.';
    }
  }

  const oh = parseNumber(input.overallHeight);
  const seatH = parseNumber(input.seatHeight);
  if (
    oh !== null &&
    seatH !== null &&
    !errors.overallHeight &&
    !errors.seatHeight &&
    seatH > oh
  ) {
    errors.seatHeight = 'Seat height cannot exceed overall height.';
  }

  const isL =
    input.config === 'l_shaped' ||
    input.config === 'corner' ||
    input.sofaType === 'l_shaped' ||
    input.sofaType === 'sectional';

  if (isL) {
    const a = requirePositive(input.moduleAWidth, 'Module A width');
    if (a) errors.moduleAWidth = a;
    const b = requirePositive(input.moduleBWidth, 'Module B width');
    if (b) errors.moduleBWidth = b;
  }

  if (input.showRoom) {
    const rl = requirePositive(input.roomLength, 'Room length');
    if (rl) errors.roomLength = rl;
    const rw = requirePositive(input.roomWidth, 'Room width');
    if (rw) errors.roomWidth = rw;
    const wc = requireNonNeg(input.wallClearance, 'Wall clearance');
    if (wc) errors.wallClearance = wc;
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateSofaSize(input: SofaSizeInput): {
  errors: SofaSizeFieldErrors;
  result: SofaSizeResult | null;
} {
  const { ok, errors } = validateSofaSizeInputs(input);
  if (!ok) return { errors, result: null };

  const num = (raw: string, fallback = 0) => {
    const n = parseNumber(raw);
    return n === null ? fallback : n;
  };
  const u = input.unit;
  const m = (raw: string) => toMeters(num(raw), u);

  const personWidthM = toMeters(
    input.useComfortPreset
      ? COMFORT_CM[input.comfort]
      : num(input.personWidth, COMFORT_CM.standard),
    // comfort presets stored as cm regardless of display unit
    input.useComfortPreset ? 'cm' : u
  );

  const isL =
    input.config === 'l_shaped' ||
    input.config === 'corner' ||
    input.sofaType === 'l_shaped';

  const room = input.showRoom
    ? {
        lengthM: m(input.roomLength),
        widthM: m(input.roomWidth),
        heightM: m(input.roomHeight),
        wallClearanceM: m(input.wallClearance),
        otherFurnitureM2: (() => {
          // other furniture entered as m² always for simplicity when unit is not area
          const v = num(input.otherFurnitureArea);
          return v >= 0 ? v : 0;
        })(),
      }
    : null;

  const delivery = input.showDelivery
    ? {
        doorW: m(input.doorWidth),
        doorH: m(input.doorHeight),
        frame: m(input.doorFrameClearance),
        packW: trim(input.packWidth) ? m(input.packWidth) : 0,
        packD: trim(input.packDepth) ? m(input.packDepth) : 0,
        packH: trim(input.packHeight) ? m(input.packHeight) : 0,
        hallW: m(input.hallWidth),
        hallH: m(input.hallHeight),
        stairW: m(input.stairWidth),
        stairH: m(input.stairHeight),
        landingD: m(input.landingDepth),
        landingW: m(input.landingWidth),
        elevCabinW: m(input.elevCabinW),
        elevCabinD: m(input.elevCabinD),
        elevCabinH: m(input.elevCabinH),
        elevDoorW: m(input.elevDoorW),
        elevDoorH: m(input.elevDoorH),
      }
    : null;

  // Removable parts: reduce height slightly for doorway screen when enabled
  let overallHeightM = m(input.overallHeight);
  if (input.showDelivery && input.removableParts) {
    overallHeightM = Math.max(0.1, overallHeightM - toMeters(10, 'cm'));
  }

  const sofaWM = m(input.overallWidth);
  const sofaDM = m(input.overallDepth);

  const result = calculateSofaSize({
    unit: u,
    sofaType: input.sofaType,
    config: input.config,
    overallWidthM: sofaWM,
    overallDepthM: sofaDM,
    overallHeightM,
    seatHeightM: m(input.seatHeight),
    seatDepthM: m(input.seatDepth),
    armLeftM: m(input.armLeft),
    armRightM: m(input.armRight),
    seats: num(input.seats, 1),
    personWidthM,
    isLShape: isL,
    moduleAM: { w: m(input.moduleAWidth), d: m(input.moduleADepth) },
    moduleBM: { w: m(input.moduleBWidth), d: m(input.moduleBDepth) },
    overlapM: { w: m(input.overlapWidth), d: m(input.overlapDepth) },
    room,
    delivery,
  });

  if (
    !Number.isFinite(result.breakdown.usableSeatWidthM) ||
    !Number.isFinite(result.breakdown.footprintM2)
  ) {
    return {
      errors: { form: 'Could not compute a finite result.' },
      result: null,
    };
  }

  return { errors: {}, result };
}
