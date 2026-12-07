import { calculateRetainingWall } from './calculation';
import type {
  RetainingWallFieldErrors,
  RetainingWallInput,
  RetainingWallResult,
} from './types';

export interface RetainingWallValidation {
  isValid: boolean;
  errors: RetainingWallFieldErrors;
  result: RetainingWallResult | null;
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

export function validateRetainingWallInput(
  input: RetainingWallInput,
): RetainingWallValidation {
  const h = parseNum(input.wallHeightM);
  const L = parseNum(input.wallLengthM);
  if (h.blank && L.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: RetainingWallFieldErrors = {};
  const requirePos = (
    key: keyof RetainingWallInput,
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

  const requireNonNeg = (
    key: keyof RetainingWallInput,
    parsed: ReturnType<typeof parseNum>,
    label: string,
  ) => {
    if (
      parsed.blank ||
      parsed.invalid ||
      parsed.value === null ||
      parsed.value < 0
    ) {
      errors[key] = `Enter a non-negative ${label}.`;
      return null;
    }
    return parsed.value;
  };

  const wallHeightM = requirePos('wallHeightM', h, 'wall height');
  const wallLengthM = requirePos('wallLengthM', L, 'wall length');
  const blockHeightCm = requirePos(
    'blockHeightCm',
    parseNum(input.blockHeightCm),
    'block height',
  );
  const blockLengthCm = requirePos(
    'blockLengthCm',
    parseNum(input.blockLengthCm),
    'block length',
  );
  const backfillThicknessCm = requirePos(
    'backfillThicknessCm',
    parseNum(input.backfillThicknessCm),
    'backfill thickness',
  );

  // Default backfill L/H to wall when blank.
  const bfLParsed = parseNum(input.backfillLengthM);
  const bfHParsed = parseNum(input.backfillHeightM);
  const backfillLengthM = bfLParsed.blank
    ? wallLengthM
    : requirePos('backfillLengthM', bfLParsed, 'backfill length');
  const backfillHeightM = bfHParsed.blank
    ? wallHeightM
    : requirePos('backfillHeightM', bfHParsed, 'backfill height');

  const priceOrZero = (
    key: keyof RetainingWallInput,
    raw: string,
    label: string,
  ) => {
    const parsed = parseNum(raw);
    if (parsed.blank) return 0;
    return requireNonNeg(key, parsed, label) ?? 0;
  };
  const wallBlockPricePkr = priceOrZero(
    'wallBlockPricePkr',
    input.wallBlockPricePkr,
    'wall block price',
  );
  const capBlockPricePkr =
    input.capRow === 'yes'
      ? priceOrZero('capBlockPricePkr', input.capBlockPricePkr, 'cap block price')
      : 0;
  const gravelPricePerKgPkr = priceOrZero(
    'gravelPricePerKgPkr',
    input.gravelPricePerKgPkr,
    'gravel price',
  );

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateRetainingWall({
      includeCap: input.capRow === 'yes',
      wallHeightM: wallHeightM!,
      wallLengthM: wallLengthM!,
      blockHeightM: blockHeightCm! / 100,
      blockLengthM: blockLengthCm! / 100,
      backfillThicknessM: backfillThicknessCm! / 100,
      backfillLengthM: backfillLengthM!,
      backfillHeightM: backfillHeightM!,
      wallBlockPricePkr: wallBlockPricePkr!,
      capBlockPricePkr,
      gravelPricePerKgPkr: gravelPricePerKgPkr!,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate retaining wall.',
      },
      result: null,
    };
  }
}
