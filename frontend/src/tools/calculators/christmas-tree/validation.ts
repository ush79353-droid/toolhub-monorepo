import {
  generateChristmasTreeResult,
  rotationsFromSpacing,
  toMeters,
} from './calculation';
import type {
  ChristmasTreeFieldErrors,
  ChristmasTreeInput,
  ChristmasTreeResult,
} from './types';

function parseNum(raw: string): {
  value: number | null;
  blank: boolean;
  incomplete: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') {
    return { value: null, blank: true, incomplete: false, invalid: false };
  }
  if (
    cleaned === '.' ||
    cleaned === '-' ||
    cleaned === '-.' ||
    cleaned.endsWith('.') ||
    /e[+-]?$/i.test(cleaned)
  ) {
    return { value: null, blank: false, incomplete: true, invalid: false };
  }
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, incomplete: false, invalid: true };
  }
  if (/[^\d.eE+-]/.test(cleaned)) {
    return { value: null, blank: false, incomplete: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) {
    return { value: null, blank: false, incomplete: false, invalid: true };
  }
  return { value: n, blank: false, incomplete: false, invalid: false };
}

function requirePositive(
  parsed: ReturnType<typeof parseNum>,
  emptyMsg: string,
  invalidMsg: string,
  nonPositiveMsg: string
): { value: number | null; error?: string; incomplete?: boolean } {
  if (parsed.blank) return { value: null, error: emptyMsg };
  if (parsed.incomplete) return { value: null, incomplete: true };
  if (parsed.invalid || parsed.value == null) {
    return { value: null, error: invalidMsg };
  }
  if (!(parsed.value > 0)) return { value: null, error: nonPositiveMsg };
  return { value: parsed.value };
}

export function evaluateChristmasTree(input: ChristmasTreeInput): {
  errors: ChristmasTreeFieldErrors;
  result: ChristmasTreeResult | null;
} {
  const errors: ChristmasTreeFieldErrors = {};

  const height = requirePositive(
    parseNum(input.height),
    'Please enter the foliage height.',
    'Please enter a valid height.',
    'Height must be greater than zero.'
  );
  if (height.error) errors.height = height.error;

  const diameter = requirePositive(
    parseNum(input.diameter),
    'Please enter the bottom foliage diameter.',
    'Please enter a valid diameter.',
    'Diameter must be greater than zero.'
  );
  if (diameter.error) errors.diameter = diameter.error;

  let rotations: number | null = null;
  let strandIncomplete = false;
  if (input.strandMode === 'rotations') {
    const r = requirePositive(
      parseNum(input.rotations),
      'Please enter the number of rotations.',
      'Please enter a valid rotation count.',
      'Rotations must be greater than zero.'
    );
    if (r.error) errors.rotations = r.error;
    if (r.incomplete) strandIncomplete = true;
    rotations = r.value;
  } else {
    const s = requirePositive(
      parseNum(input.strandSpacing),
      'Please enter strand spacing.',
      'Please enter a valid spacing.',
      'Spacing must be greater than zero.'
    );
    if (s.error) errors.strandSpacing = s.error;
    if (s.incomplete) strandIncomplete = true;
    if (s.value != null && height.value != null) {
      try {
        rotations = rotationsFromSpacing(
          toMeters(height.value, input.lengthUnit),
          toMeters(s.value, input.spacingUnit)
        );
      } catch {
        errors.strandSpacing = 'Unable to derive rotations from spacing.';
      }
    }
  }

  const baubleD = requirePositive(
    parseNum(input.baubleDiameter),
    'Please enter bauble diameter.',
    'Please enter a valid bauble diameter.',
    'Bauble diameter must be greater than zero.'
  );
  if (baubleD.error) errors.baubleDiameter = baubleD.error;

  let customCount: number | null = null;
  let customIncomplete = false;
  if (input.baubleDensity === 'custom') {
    const c = parseNum(input.customBaubleCount);
    if (c.blank) {
      errors.customBaubleCount = 'Please enter the number of baubles.';
    } else if (c.incomplete) {
      customIncomplete = true;
    } else if (c.invalid || c.value == null) {
      errors.customBaubleCount = 'Please enter a valid bauble count.';
    } else if (c.value < 0) {
      errors.customBaubleCount = 'Bauble count cannot be negative.';
    } else {
      customCount = c.value;
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    height.value == null ||
    diameter.value == null ||
    rotations == null ||
    baubleD.value == null ||
    height.incomplete ||
    diameter.incomplete ||
    baubleD.incomplete ||
    strandIncomplete ||
    customIncomplete ||
    (input.baubleDensity === 'custom' && customCount == null)
  ) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateChristmasTreeResult({
        heightM: toMeters(height.value, input.lengthUnit),
        diameterM: toMeters(diameter.value, input.lengthUnit),
        lengthUnit: input.lengthUnit,
        rotations,
        baubleDiameterM: toMeters(baubleD.value, input.baubleDiameterUnit),
        baubleDensity: input.baubleDensity,
        customBaubleCount: customCount,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to estimate Christmas tree decorations.' },
      result: null,
    };
  }
}
