import { calculateFencePicket } from './calculation';
import type {
  FencePicketFieldErrors,
  FencePicketInput,
  FencePicketResult,
} from './types';

export interface FencePicketValidation {
  isValid: boolean;
  errors: FencePicketFieldErrors;
  result: FencePicketResult | null;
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

export function validateFencePicketInput(
  input: FencePicketInput,
): FencePicketValidation {
  if (
    parseNum(input.lengthM).blank &&
    parseNum(input.picketWidthCm).blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FencePicketFieldErrors = {};
  const requirePos = (
    key: keyof FencePicketInput,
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

  const length = requirePos('lengthM', parseNum(input.lengthM), 'fence length');
  const picketW = requirePos(
    'picketWidthCm',
    parseNum(input.picketWidthCm),
    'picket width',
  );
  const gap = parseNum(input.picketSpacingCm);
  let picketGap = 0;
  if (!gap.blank) {
    if (gap.invalid || gap.value === null || gap.value < 0) {
      errors.picketSpacingCm = 'Enter a non-negative picket spacing.';
    } else {
      picketGap = gap.value;
    }
  }

  let extras: Parameters<typeof calculateFencePicket>[0]['extras'] = null;
  if (input.showExtras) {
    const spacing = requirePos(
      'postSpacingM',
      parseNum(input.postSpacingM),
      'post spacing',
    );
    const height = requirePos('heightM', parseNum(input.heightM), 'fence height');
    const railsParsed = parseNum(input.railsPerSection);
    let railsPerSection: number | null = null;
    if (
      railsParsed.blank ||
      railsParsed.invalid ||
      railsParsed.value === null ||
      !(railsParsed.value > 0) ||
      !Number.isInteger(railsParsed.value)
    ) {
      errors.railsPerSection = 'Enter a positive whole number of rails.';
    } else {
      railsPerSection = railsParsed.value;
    }

    let postWidth = 0.15;
    let postThickness = 0.15;
    let postDiameter = 0.15;
    if (input.footingShape === 'cuboid') {
      const w = requirePos(
        'postWidthCm',
        parseNum(input.postWidthCm),
        'post width',
      );
      const t = requirePos(
        'postThicknessCm',
        parseNum(input.postThicknessCm),
        'post thickness',
      );
      if (w !== null) postWidth = w / 100;
      if (t !== null) postThickness = t / 100;
    } else {
      const d = requirePos(
        'postDiameterCm',
        parseNum(input.postDiameterCm),
        'post diameter',
      );
      if (d !== null) postDiameter = d / 100;
    }

    if (
      spacing !== null &&
      height !== null &&
      railsPerSection !== null &&
      Object.keys(errors).length === 0
    ) {
      extras = {
        postSpacingM: spacing,
        heightM: height,
        railsPerSection,
        footingShape: input.footingShape,
        postWidthM: postWidth,
        postThicknessM: postThickness,
        postDiameterM: postDiameter,
      };
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFencePicket({
      lengthM: length!,
      picketWidthM: picketW! / 100,
      picketSpacingM: picketGap / 100,
      extras,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate pickets.',
      },
      result: null,
    };
  }
}
