import { calculateLivestockFenceCost } from './calculation';
import type {
  LivestockFenceCostFieldErrors,
  LivestockFenceCostInput,
  LivestockFenceCostResult,
} from './types';

export interface LivestockFenceCostValidation {
  isValid: boolean;
  errors: LivestockFenceCostFieldErrors;
  result: LivestockFenceCostResult | null;
}

function parseNum(
  raw: string,
): { value: number | null; blank: boolean; invalid: boolean } {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

function parsePrice(raw: string): number | null {
  const p = parseNum(raw);
  if (p.blank) return null;
  if (p.invalid || p.value === null || p.value < 0) return null;
  return p.value;
}

export function validateLivestockFenceCostInput(
  input: LivestockFenceCostInput,
): LivestockFenceCostValidation {
  const length = parseNum(input.lengthM);
  const height = parseNum(input.heightM);
  const spacing = parseNum(input.postSpacingM);

  if (length.blank && height.blank && spacing.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: LivestockFenceCostFieldErrors = {};
  if (
    length.blank ||
    length.invalid ||
    length.value === null ||
    !(length.value > 0)
  ) {
    errors.lengthM = 'Enter a positive fence length (m).';
  }
  if (
    height.blank ||
    height.invalid ||
    height.value === null ||
    !(height.value > 0)
  ) {
    errors.heightM = 'Enter a positive fence height (m).';
  }
  if (
    spacing.blank ||
    spacing.invalid ||
    spacing.value === null ||
    !(spacing.value > 0)
  ) {
    errors.postSpacingM = 'Enter a positive post spacing (m).';
  }

  const wovenRoll = parseNum(input.wovenRollLengthM);
  if (
    (input.fenceType === 'woven' || input.fenceType === 'custom') &&
    (wovenRoll.blank ||
      wovenRoll.invalid ||
      wovenRoll.value === null ||
      !(wovenRoll.value > 0))
  ) {
    errors.wovenRollLengthM = 'Enter woven wire length per roll (m).';
  }

  const barbedRoll = parseNum(input.barbedRollLengthM);
  if (
    (input.fenceType === 'barbed' ||
      ((input.fenceType === 'woven' || input.fenceType === 'custom') &&
        input.installAdditionalBarbed)) &&
    (barbedRoll.blank ||
      barbedRoll.invalid ||
      barbedRoll.value === null ||
      !(barbedRoll.value > 0))
  ) {
    errors.barbedRollLengthM = 'Enter barbed wire length per roll (m).';
  }

  if (input.includeLabor) {
    const hours = parseNum(input.laborHours);
    if (
      hours.blank ||
      hours.invalid ||
      hours.value === null ||
      !(hours.value >= 0)
    ) {
      errors.laborHours = 'Enter labor hours (≥ 0).';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const additionalRuns = parseNum(input.additionalBarbedRuns);
  const rods = parseNum(input.rodsRequired);
  const staysSp = parseNum(input.staysSpacingCm);
  const hingeLen = parseNum(input.hingeJointRollLengthM);

  try {
    const result = calculateLivestockFenceCost({
      fenceType: input.fenceType,
      lengthM: length.value!,
      heightM: height.value!,
      postSpacingM: spacing.value!,
      material: input.material,
      wovenRollLengthM: wovenRoll.value ?? 10,
      wovenUnitPrice: parsePrice(input.wovenUnitPrice),
      wood8UnitPrice: parsePrice(input.wood8UnitPrice),
      linePostUnitPrice: parsePrice(input.linePostUnitPrice),
      stapleSpacingIn: input.stapleSpacingIn,
      stapleUnitPrice: parsePrice(input.stapleUnitPrice),
      installAdditionalBarbed: input.installAdditionalBarbed,
      additionalBarbedRuns:
        additionalRuns.value && additionalRuns.value > 0
          ? additionalRuns.value
          : 1,
      barbedRollLengthM: barbedRoll.value ?? 10,
      barbedUnitPrice: parsePrice(input.barbedUnitPrice),
      barbedSpacingIn: input.barbedSpacingIn,
      htSpacingIn: input.htSpacingIn,
      htUnitPrice: parsePrice(input.htUnitPrice),
      springsUnitPrice: parsePrice(input.springsUnitPrice),
      strainerUnitPrice: parsePrice(input.strainerUnitPrice),
      polywireSpacingIn: input.polywireSpacingIn,
      polywireUnitPrice: parsePrice(input.polywireUnitPrice),
      fiberglassUnitPrice: parsePrice(input.fiberglassUnitPrice),
      energizerUnitPrice: parsePrice(input.energizerUnitPrice),
      rodsRequired: rods.value && rods.value > 0 ? rods.value : 1,
      rodsUnitPrice: parsePrice(input.rodsUnitPrice),
      switchUnitPrice: parsePrice(input.switchUnitPrice),
      includeLabor: input.includeLabor,
      laborHours: parseNum(input.laborHours).value ?? 0,
      laborHourlyRate: parsePrice(input.laborHourlyRate),
      useStays: input.useStays,
      staysSpacingCm: staysSp.value && staysSp.value > 0 ? staysSp.value : 45,
      staysUnitPrice: parsePrice(input.staysUnitPrice),
      useHingeJoint: input.useHingeJoint,
      hingeJointRollLengthM: hingeLen.value ?? 10,
      hingeJointUnitPrice: parsePrice(input.hingeJointUnitPrice),
      addConcrete: input.addConcrete,
      concreteUnitPrice: parsePrice(input.concreteUnitPrice),
    });
    return { isValid: true, errors: {}, result };
  } catch (err) {
    return {
      isValid: false,
      errors: {
        form: err instanceof Error ? err.message : 'Could not calculate.',
      },
      result: null,
    };
  }
}
