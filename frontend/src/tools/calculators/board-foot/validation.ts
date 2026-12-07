import { calculateBoardFoot } from './calculation';
import type {
  BoardFootFieldErrors,
  BoardFootInput,
  BoardFootResult,
} from './types';

export interface BoardFootValidation {
  isValid: boolean;
  errors: BoardFootFieldErrors;
  result: BoardFootResult | null;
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

export function validateBoardFootInput(
  input: BoardFootInput,
): BoardFootValidation {
  if (
    [input.thicknessIn, input.widthIn, input.length].every(
      (f) => f.trim() === '',
    )
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BoardFootFieldErrors = {};
  const countParsed = parseNum(input.boardCount);
  let boardCount: number | null = null;
  if (
    countParsed.blank ||
    countParsed.invalid ||
    countParsed.value === null ||
    !(countParsed.value > 0) ||
    !Number.isInteger(countParsed.value)
  ) {
    errors.boardCount = 'Enter a positive whole number of boards.';
  } else {
    boardCount = countParsed.value;
  }

  const requirePos = (key: 'thicknessIn' | 'widthIn' | 'length', raw: string, label: string) => {
    const parsed = parseNum(raw);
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

  const thicknessIn = requirePos('thicknessIn', input.thicknessIn, 'thickness');
  const widthIn = requirePos('widthIn', input.widthIn, 'width');
  const lengthVal = requirePos('length', input.length, 'length');

  let pricePerBfPkr: number | undefined;
  const priceParsed = parseNum(input.pricePerBfPkr);
  if (!priceParsed.blank) {
    if (
      priceParsed.invalid ||
      priceParsed.value === null ||
      priceParsed.value < 0
    ) {
      errors.pricePerBfPkr = 'Enter a non-negative price per board foot.';
    } else {
      pricePerBfPkr = priceParsed.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const lengthIn =
    input.lengthUnit === 'ft' ? lengthVal! * 12 : lengthVal!;

  try {
    const result = calculateBoardFoot({
      boardCount: boardCount!,
      thicknessIn: thicknessIn!,
      widthIn: widthIn!,
      lengthIn,
      pricePerBfPkr,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate board feet.',
      },
      result: null,
    };
  }
}
