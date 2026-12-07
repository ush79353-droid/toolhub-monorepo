import { calculateConcreteBlock } from './calculation';
import {
  PRESET_BLOCKS,
  type ConcreteBlockFieldErrors,
  type ConcreteBlockInput,
  type ConcreteBlockResult,
} from './types';

export interface ConcreteBlockValidation {
  isValid: boolean;
  errors: ConcreteBlockFieldErrors;
  result: ConcreteBlockResult | null;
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

export function validateConcreteBlockInput(
  input: ConcreteBlockInput,
): ConcreteBlockValidation {
  if (
    [input.wallHeightM, input.wallWidthM, input.wallAreaM2].every(
      (f) => f.trim() === '',
    )
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: ConcreteBlockFieldErrors = {};
  const parseOptPos = (
    key: keyof ConcreteBlockInput,
    raw: string,
    label: string,
  ): number | undefined => {
    const p = parseNum(raw);
    if (p.blank) return undefined;
    if (p.invalid || p.value === null || !(p.value > 0)) {
      errors[key] = `Enter a positive ${label}.`;
      return undefined;
    }
    return p.value;
  };

  const wallHeightM = parseOptPos('wallHeightM', input.wallHeightM, 'height');
  const wallWidthM = parseOptPos('wallWidthM', input.wallWidthM, 'width');
  const wallAreaM2 = parseOptPos('wallAreaM2', input.wallAreaM2, 'area');

  let blockHeightM: number | null = null;
  let blockWidthM: number | null = null;
  if (input.sizeMode === 'preset') {
    const preset = PRESET_BLOCKS[input.presetId];
    blockHeightM = preset.heightCm / 100;
    blockWidthM = preset.widthCm / 100;
  } else {
    const bh = parseOptPos(
      'blockHeightCm',
      input.blockHeightCm,
      'block height',
    );
    const bw = parseOptPos('blockWidthCm', input.blockWidthCm, 'block width');
    if (bh !== undefined) blockHeightM = bh / 100;
    if (bw !== undefined) blockWidthM = bw / 100;
    if (blockHeightM === null) {
      errors.blockHeightCm = 'Enter a positive block height.';
    }
    if (blockWidthM === null) {
      errors.blockWidthCm = 'Enter a positive block width.';
    }
  }

  let pricePerBlockPkr: number | undefined;
  const priceParsed = parseNum(input.pricePerBlockPkr);
  if (!priceParsed.blank) {
    if (
      priceParsed.invalid ||
      priceParsed.value === null ||
      priceParsed.value < 0
    ) {
      errors.pricePerBlockPkr = 'Enter a non-negative block price.';
    } else {
      pricePerBlockPkr = priceParsed.value;
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    blockHeightM === null ||
    blockWidthM === null
  ) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateConcreteBlock({
      wallHeightM,
      wallWidthM,
      wallAreaM2,
      blockHeightM,
      blockWidthM,
      pricePerBlockPkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error
            ? e.message
            : 'Could not calculate concrete blocks.',
      },
      result: null,
    };
  }
}
