import { calculateShiplap } from './calculation';
import type {
  ShiplapFieldErrors,
  ShiplapInput,
  ShiplapResult,
} from './types';

export interface ShiplapValidation {
  isValid: boolean;
  errors: ShiplapFieldErrors;
  result: ShiplapResult | null;
  derived: Partial<ShiplapInput>;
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

export function validateShiplapInput(input: ShiplapInput): ShiplapValidation {
  const height = parseNum(input.heightM);
  const length = parseNum(input.lengthM);
  const areaIn = parseNum(input.areaM2);
  const boardW = parseNum(input.boardWidthCm);
  const boardL = parseNum(input.boardLengthCm);

  if (
    height.blank &&
    length.blank &&
    areaIn.blank &&
    boardW.blank &&
    boardL.blank
  ) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: ShiplapFieldErrors = {};
  const derived: Partial<ShiplapInput> = {};

  let wallArea: number | null = null;
  if (
    !height.blank &&
    !length.blank &&
    height.value !== null &&
    length.value !== null &&
    height.value > 0 &&
    length.value > 0
  ) {
    wallArea = height.value * length.value;
  } else if (!areaIn.blank && areaIn.value !== null && areaIn.value > 0) {
    wallArea = areaIn.value;
  } else {
    errors.heightM = 'Enter wall height & length, or project area.';
  }

  let openings = 0;
  if (input.surface === 'openings' && wallArea !== null) {
    const doors = parseNum(input.doorCount);
    const dW = parseNum(input.doorWidthM);
    const dH = parseNum(input.doorHeightM);
    const windows = parseNum(input.windowCount);
    const wW = parseNum(input.windowWidthM);
    const wH = parseNum(input.windowHeightM);

    const doorN =
      doors.blank || doors.value === null || doors.value === 0
        ? 0
        : doors.value;
    const windowN =
      windows.blank || windows.value === null || windows.value === 0
        ? 0
        : windows.value;

    if (doorN < 0 || !Number.isInteger(doorN)) {
      errors.doorCount = 'Enter a non-negative whole number of doors.';
    } else if (doorN > 0) {
      if (
        dW.blank ||
        dH.blank ||
        dW.value === null ||
        dH.value === null ||
        !(dW.value > 0) ||
        !(dH.value > 0)
      ) {
        errors.doorWidthM = 'Enter positive door width and height.';
      } else {
        openings += doorN * dW.value * dH.value;
      }
    }

    if (windowN < 0 || !Number.isInteger(windowN)) {
      errors.windowCount = 'Enter a non-negative whole number of windows.';
    } else if (windowN > 0) {
      if (
        wW.blank ||
        wH.blank ||
        wW.value === null ||
        wH.value === null ||
        !(wW.value > 0) ||
        !(wH.value > 0)
      ) {
        errors.windowWidthM = 'Enter positive window width and height.';
      } else {
        openings += windowN * wW.value * wH.value;
      }
    }
  }

  let projectAreaM2: number | null = null;
  if (wallArea !== null) {
    projectAreaM2 = wallArea - openings;
    if (!(projectAreaM2 > 0)) {
      errors.areaM2 = 'Openings leave no positive wall area.';
      projectAreaM2 = null;
    } else {
      derived.areaM2 = String(Math.round(projectAreaM2 * 1e6) / 1e6);
    }
  }

  if (
    boardW.blank ||
    boardW.invalid ||
    boardW.value === null ||
    !(boardW.value > 0)
  ) {
    errors.boardWidthCm = 'Enter a positive board width.';
  }
  if (
    boardL.blank ||
    boardL.invalid ||
    boardL.value === null ||
    !(boardL.value > 0)
  ) {
    errors.boardLengthCm = 'Enter a positive board length.';
  }

  let wastePercent = 5;
  if (input.takeWaste) {
    const waste = parseNum(input.wastePercent);
    if (
      waste.blank ||
      waste.invalid ||
      waste.value === null ||
      waste.value < 0
    ) {
      errors.wastePercent = 'Enter a non-negative waste percent.';
    } else {
      wastePercent = waste.value;
    }
  }

  let pricePerBoard: number | null = null;
  let installPricePerM2: number | null = null;
  if (input.showCosts) {
    const pb = parseNum(input.pricePerBoard);
    const ip = parseNum(input.installPricePerM2);
    if (!pb.blank) {
      if (pb.invalid || pb.value === null || pb.value < 0) {
        errors.pricePerBoard = 'Enter a non-negative price.';
      } else {
        pricePerBoard = pb.value;
      }
    }
    if (!ip.blank) {
      if (ip.invalid || ip.value === null || ip.value < 0) {
        errors.installPricePerM2 = 'Enter a non-negative install price.';
      } else {
        installPricePerM2 = ip.value;
      }
    }
  }

  if (Object.keys(errors).length > 0 || projectAreaM2 === null) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const result = calculateShiplap({
      projectAreaM2,
      boardWidthCm: boardW.value!,
      boardLengthCm: boardL.value!,
      takeWaste: input.takeWaste,
      wastePercent,
      pricePerBoard: input.showCosts ? pricePerBoard : null,
      installPricePerM2: input.showCosts ? installPricePerM2 : null,
    });
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate.',
      },
      result: null,
      derived,
    };
  }
}
