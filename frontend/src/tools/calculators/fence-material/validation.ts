import { calculateFenceMaterial } from './calculation';
import type {
  FenceMaterialFieldErrors,
  FenceMaterialInput,
  FenceMaterialResult,
} from './types';

export interface FenceMaterialValidation {
  isValid: boolean;
  errors: FenceMaterialFieldErrors;
  result: FenceMaterialResult | null;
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

export function validateFenceMaterialInput(
  input: FenceMaterialInput,
): FenceMaterialValidation {
  if (parseNum(input.lengthM).blank && parseNum(input.heightM).blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FenceMaterialFieldErrors = {};
  const requirePos = (
    key: keyof FenceMaterialInput,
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

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFenceMaterial({
      lengthM: length!,
      postSpacingM: spacing!,
      heightM: height!,
      railsPerSection: railsPerSection!,
      picketWidthM: picketW! / 100,
      picketSpacingM: picketGap / 100,
      footingShape: input.footingShape,
      postWidthM: postWidth,
      postThicknessM: postThickness,
      postDiameterM: postDiameter,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate Fence Material.',
      },
      result: null,
    };
  }
}

