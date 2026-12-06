import { calculateWallpaper } from './calculation';
import type {
  WallpaperFieldErrors,
  WallpaperInput,
  WallpaperResult,
} from './types';

export interface WallpaperValidation {
  isValid: boolean;
  errors: WallpaperFieldErrors;
  result: WallpaperResult | null;
  derived: Partial<WallpaperInput>;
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

function fmt(n: number, d = 4): string {
  return String(Math.round(n * 10 ** d) / 10 ** d);
}

export function validateWallpaperInput(
  input: WallpaperInput,
): WallpaperValidation {
  const length = parseNum(input.lengthM);
  const width = parseNum(input.widthM);
  const height = parseNum(input.heightM);
  const surface = parseNum(input.roomSurfaceAreaM2);

  const emptyRect =
    input.projectType === 'rectangular' &&
    length.blank &&
    width.blank &&
    height.blank;
  const emptyCustom =
    input.projectType === 'custom-area' &&
    surface.blank &&
    height.blank;
  if (emptyRect || emptyCustom) {
    return { isValid: false, errors: {}, result: null, derived: {} };
  }

  const errors: WallpaperFieldErrors = {};
  const derived: Partial<WallpaperInput> = {};

  const requirePos = (
    key: keyof WallpaperInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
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
  };

  const requireNonNegInt = (
    key: keyof WallpaperInput,
    parsed: ReturnType<typeof parseNum>,
  ) => {
    if (parsed.blank) return 0;
    if (
      parsed.invalid ||
      parsed.value === null ||
      parsed.value < 0 ||
      !Number.isInteger(parsed.value)
    ) {
      errors[key] = 'Enter a non-negative whole number.';
      return null;
    }
    return parsed.value;
  };

  const H = requirePos('heightM', height, 'room height');

  let L: number | null = null;
  let W: number | null = null;
  let areaOverride: number | null = null;

  if (input.projectType === 'rectangular') {
    L = requirePos('lengthM', length, 'length');
    W = requirePos('widthM', width, 'width');
    if (L !== null && W !== null && H !== null) {
      derived.roomSurfaceAreaM2 = fmt(2 * (L + W) * H);
    }
  } else {
    if (
      surface.blank ||
      surface.invalid ||
      surface.value === null ||
      surface.value < 0
    ) {
      errors.roomSurfaceAreaM2 = 'Enter a non-negative room surface area.';
    } else {
      areaOverride = surface.value;
    }
  }

  const doorH = requirePos(
    'doorHeightCm',
    parseNum(input.doorHeightCm),
    'door height',
  );
  const doorW = requirePos(
    'doorWidthCm',
    parseNum(input.doorWidthCm),
    'door width',
  );
  const doorN = requireNonNegInt('doorCount', parseNum(input.doorCount));
  const winH = requirePos(
    'windowHeightCm',
    parseNum(input.windowHeightCm),
    'window height',
  );
  const winW = requirePos(
    'windowWidthCm',
    parseNum(input.windowWidthCm),
    'window width',
  );
  const winN = requireNonNegInt('windowCount', parseNum(input.windowCount));

  // Prefer count×size (linked). Manual total area only when count is blank.
  let doorsOverride: number | null = null;
  const doorsArea = parseNum(input.totalDoorsAreaM2);
  if (doorH !== null && doorW !== null && doorN !== null) {
    derived.totalDoorsAreaM2 = fmt((doorH / 100) * (doorW / 100) * doorN);
  } else if (!doorsArea.blank) {
    if (
      doorsArea.invalid ||
      doorsArea.value === null ||
      doorsArea.value < 0
    ) {
      errors.totalDoorsAreaM2 = 'Enter a non-negative doors area.';
    } else {
      doorsOverride = doorsArea.value;
    }
  }

  let windowsOverride: number | null = null;
  const windowsArea = parseNum(input.totalWindowsAreaM2);
  if (winH !== null && winW !== null && winN !== null) {
    derived.totalWindowsAreaM2 = fmt((winH / 100) * (winW / 100) * winN);
  } else if (!windowsArea.blank) {
    if (
      windowsArea.invalid ||
      windowsArea.value === null ||
      windowsArea.value < 0
    ) {
      errors.totalWindowsAreaM2 = 'Enter a non-negative windows area.';
    } else {
      windowsOverride = windowsArea.value;
    }
  }

  const rollL = requirePos(
    'rollLengthM',
    parseNum(input.rollLengthM),
    'roll length',
  );
  const rollW = requirePos(
    'rollWidthM',
    parseNum(input.rollWidthM),
    'roll width',
  );
  const pattern = requirePos(
    'patternRepeatM',
    parseNum(input.patternRepeatM),
    'pattern repeat',
  );

  const cost = parseNum(input.costPerRoll);
  let costPerRoll: number | null = null;
  if (!cost.blank) {
    if (cost.invalid || cost.value === null || cost.value < 0) {
      errors.costPerRoll = 'Enter a non-negative cost.';
    } else {
      costPerRoll = cost.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null, derived };
  }

  try {
    const result = calculateWallpaper({
      projectType: input.projectType,
      lengthM: L,
      widthM: W,
      heightM: H!,
      roomSurfaceAreaM2: areaOverride,
      doorCount: doorN!,
      doorHeightCm: doorH!,
      doorWidthCm: doorW!,
      doorsAreaOverrideM2: doorsOverride,
      windowCount: winN!,
      windowHeightCm: winH!,
      windowWidthCm: winW!,
      windowsAreaOverrideM2: windowsOverride,
      rollLengthM: rollL!,
      rollWidthM: rollW!,
      patternRepeatM: pattern!,
      costPerRoll,
    });
    return { isValid: true, errors: {}, result, derived };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate wallpaper.',
      },
      result: null,
      derived,
    };
  }
}
