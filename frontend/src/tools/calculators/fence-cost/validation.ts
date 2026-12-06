import { calculateFenceCost } from './calculation';
import type {
  FenceCostFieldErrors,
  FenceCostInput,
  FenceCostResult,
} from './types';

export interface FenceCostValidation {
  isValid: boolean;
  errors: FenceCostFieldErrors;
  result: FenceCostResult | null;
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

export function validateFenceCostInput(
  input: FenceCostInput,
): FenceCostValidation {
  if (parseNum(input.lengthM).blank && parseNum(input.heightM).blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: FenceCostFieldErrors = {};
  const requirePos = (
    key: keyof FenceCostInput,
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
    const w = requirePos('postWidthCm', parseNum(input.postWidthCm), 'post width');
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

  const parsePrice = (
    key: 'pricePost' | 'priceRail' | 'pricePicket' | 'priceConcrete',
  ) => {
    const p = parseNum(input[key]);
    if (p.blank) return null;
    if (p.invalid || p.value === null || p.value < 0) {
      errors[key] = 'Enter a non-negative price.';
      return undefined;
    }
    return p.value;
  };

  const pricePost = parsePrice('pricePost');
  const priceRail = parsePrice('priceRail');
  const pricePicket = parsePrice('pricePicket');
  const priceConcrete = parsePrice('priceConcrete');

  if (
    Object.keys(errors).length > 0 ||
    pricePost === undefined ||
    priceRail === undefined ||
    pricePicket === undefined ||
    priceConcrete === undefined
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateFenceCost({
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
      pricePost,
      priceRail,
      pricePicket,
      priceConcrete,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate fence cost.',
      },
      result: null,
    };
  }
}
