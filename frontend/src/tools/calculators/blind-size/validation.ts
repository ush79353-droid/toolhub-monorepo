import {
  calculateBlindOrderingSize,
  convertToInches,
  parseFractionalInches,
} from './calculation';
import type {
  BlindSizeFieldErrors,
  BlindSizeInput,
  BlindSizeResult,
} from './types';

export interface BlindSizeValidation {
  isValid: boolean;
  errors: BlindSizeFieldErrors;
  result: BlindSizeResult | null;
}

function parseField(
  raw: string,
  label: string,
): { value: number | null; blank: boolean; error?: string } {
  const cleaned = raw.trim();
  if (cleaned === '') return { value: null, blank: true };
  const value = parseFractionalInches(cleaned);
  if (value === null) {
    return {
      value: null,
      blank: false,
      error: `Enter a valid ${label} (e.g. 34 7/8 or 35.25).`,
    };
  }
  return { value, blank: false };
}

const MAX_IN = 600;

export function validateBlindMeasurements(
  input: BlindSizeInput,
): BlindSizeValidation {
  const errors: BlindSizeFieldErrors = {};
  const unit = input.unit;

  const toIn = (v: number) => convertToInches(v, unit);

  if (input.mountType === 'inside') {
    const fields = [
      ['topWidth', input.topWidth, 'top width'],
      ['middleWidth', input.middleWidth, 'middle width'],
      ['bottomWidth', input.bottomWidth, 'bottom width'],
      ['leftHeight', input.leftHeight, 'left height'],
      ['centerHeight', input.centerHeight, 'center height'],
      ['rightHeight', input.rightHeight, 'right height'],
    ] as const;

    const parsed: Record<string, number> = {};
    for (const [key, raw, label] of fields) {
      const p = parseField(raw, label);
      if (p.blank) errors[key] = `Enter ${label}.`;
      else if (p.error) errors[key] = p.error;
      else if (!(p.value! > 0)) errors[key] = `${label} must be positive.`;
      else if (toIn(p.value!) > MAX_IN)
        errors[key] = `${label} is unrealistically large.`;
      else parsed[key] = toIn(p.value!);
    }

    let manualDeductionIn: number | null = null;
    if (input.deductionMode === 'manual') {
      const d = parseField(input.manualWidthDeduction, 'width deduction');
      if (d.blank) errors.manualWidthDeduction = 'Enter a width deduction.';
      else if (d.error) errors.manualWidthDeduction = d.error;
      else if (d.value! < 0)
        errors.manualWidthDeduction = 'Deduction cannot be negative.';
      else {
        manualDeductionIn = toIn(d.value!);
        const minW = Math.min(
          parsed.topWidth ?? Infinity,
          parsed.middleWidth ?? Infinity,
          parsed.bottomWidth ?? Infinity,
        );
        if (
          Number.isFinite(minW) &&
          manualDeductionIn >= minW - 1e-9
        ) {
          errors.manualWidthDeduction =
            'Deduction must be smaller than the measured width.';
        }
      }
    }

    const advanced = parseAdvanced(input, errors, toIn);

    if (Object.keys(errors).length > 0) {
      return { isValid: false, errors, result: null };
    }

    const result = calculateBlindOrderingSize({
      mountType: 'inside',
      unit,
      blindType: input.blindType,
      sizingMethod: input.sizingMethod,
      topWidthIn: parsed.topWidth!,
      middleWidthIn: parsed.middleWidth!,
      bottomWidthIn: parsed.bottomWidth!,
      leftHeightIn: parsed.leftHeight!,
      centerHeightIn: parsed.centerHeight!,
      rightHeightIn: parsed.rightHeight!,
      openingWidthIn: 0,
      openingHeightIn: 0,
      overlapLeftIn: 0,
      overlapRightIn: 0,
      overlapTopIn: 0,
      overlapBottomIn: 0,
      deductionMode: input.deductionMode,
      manualDeductionIn,
      ...advanced,
    });

    if (!result) {
      errors.form = 'Unable to calculate blind size from these measurements.';
      return { isValid: false, errors, result: null };
    }
    return { isValid: true, errors: {}, result };
  }

  // outside
  const oFields = [
    ['openingWidth', input.openingWidth, 'opening width'],
    ['openingHeight', input.openingHeight, 'opening height'],
    ['overlapLeft', input.overlapLeft, 'left overlap'],
    ['overlapRight', input.overlapRight, 'right overlap'],
    ['overlapTop', input.overlapTop, 'top overlap'],
    ['overlapBottom', input.overlapBottom, 'bottom overlap'],
  ] as const;

  const op: Record<string, number> = {};
  for (const [key, raw, label] of oFields) {
    const p = parseField(raw, label);
    const allowZero = key.startsWith('overlap');
    if (p.blank) errors[key] = `Enter ${label}.`;
    else if (p.error) errors[key] = p.error;
    else if (allowZero ? p.value! < 0 : !(p.value! > 0))
      errors[key] = allowZero
        ? `${label} cannot be negative.`
        : `${label} must be positive.`;
    else if (toIn(p.value!) > MAX_IN)
      errors[key] = `${label} is unrealistically large.`;
    else op[key] = toIn(p.value!);
  }

  const advanced = parseAdvanced(input, errors, toIn);

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateBlindOrderingSize({
    mountType: 'outside',
    unit,
    blindType: input.blindType,
    sizingMethod: input.sizingMethod,
    topWidthIn: op.openingWidth!,
    middleWidthIn: op.openingWidth!,
    bottomWidthIn: op.openingWidth!,
    leftHeightIn: op.openingHeight!,
    centerHeightIn: op.openingHeight!,
    rightHeightIn: op.openingHeight!,
    openingWidthIn: op.openingWidth!,
    openingHeightIn: op.openingHeight!,
    overlapLeftIn: op.overlapLeft!,
    overlapRightIn: op.overlapRight!,
    overlapTopIn: op.overlapTop!,
    overlapBottomIn: op.overlapBottom!,
    deductionMode: 'manufacturer',
    manualDeductionIn: null,
    ...advanced,
  });

  if (!result) {
    errors.form = 'Unable to calculate blind size from these measurements.';
    return { isValid: false, errors, result: null };
  }
  return { isValid: true, errors: {}, result };
}

function parseAdvanced(
  input: BlindSizeInput,
  errors: BlindSizeFieldErrors,
  toIn: (v: number) => number,
): {
  recessDepthIn: number | null;
  requiredRecessDepthIn: number | null;
  diagonal1In: number | null;
  diagonal2In: number | null;
  manufacturerToleranceIn: number | null;
} {
  let recessDepthIn: number | null = null;
  let requiredRecessDepthIn: number | null = null;
  let diagonal1In: number | null = null;
  let diagonal2In: number | null = null;
  let manufacturerToleranceIn: number | null = null;

  if (!input.showAdvanced) {
    return {
      recessDepthIn,
      requiredRecessDepthIn,
      diagonal1In,
      diagonal2In,
      manufacturerToleranceIn,
    };
  }

  const optPos = (
    raw: string,
    key: keyof BlindSizeFieldErrors,
    label: string,
    allowZero = false,
  ): number | null => {
    const p = parseField(raw, label);
    if (p.blank) return null;
    if (p.error) {
      errors[key] = p.error;
      return null;
    }
    if (allowZero ? p.value! < 0 : !(p.value! > 0)) {
      errors[key] = allowZero
        ? `${label} cannot be negative.`
        : `${label} must be positive.`;
      return null;
    }
    return toIn(p.value!);
  };

  recessDepthIn = optPos(input.recessDepth, 'recessDepth', 'recess depth');
  requiredRecessDepthIn = optPos(
    input.requiredRecessDepth,
    'requiredRecessDepth',
    'required recess depth',
  );
  diagonal1In = optPos(input.diagonal1, 'diagonal1', 'diagonal 1');
  diagonal2In = optPos(input.diagonal2, 'diagonal2', 'diagonal 2');
  if (
    (diagonal1In != null && diagonal2In == null && input.diagonal2.trim()) ||
    (diagonal2In != null && diagonal1In == null && !input.diagonal1.trim())
  ) {
    // one blank one filled handled by optPos blank→null; require both if either set
  }
  if (
    (input.diagonal1.trim() && !input.diagonal2.trim()) ||
    (!input.diagonal1.trim() && input.diagonal2.trim())
  ) {
    errors.diagonal2 = 'Enter both diagonals, or leave both blank.';
  }
  manufacturerToleranceIn = optPos(
    input.manufacturerTolerance,
    'manufacturerTolerance',
    'manufacturer tolerance',
    true,
  );

  return {
    recessDepthIn,
    requiredRecessDepthIn,
    diagonal1In:
      input.diagonal1.trim() && input.diagonal2.trim() ? diagonal1In : null,
    diagonal2In:
      input.diagonal1.trim() && input.diagonal2.trim() ? diagonal2In : null,
    manufacturerToleranceIn,
  };
}
