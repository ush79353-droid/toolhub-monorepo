import {
  calculateMlvssIndustrial,
  calculateMlvssLaboratory,
} from './calculation';
import type { MlvssFieldErrors, MlvssInput, MlvssResult } from './types';

export interface MlvssValidation {
  isValid: boolean;
  errors: MlvssFieldErrors;
  result: MlvssResult | null;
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

function requirePositive(
  p: ReturnType<typeof parseNum>,
  key: keyof MlvssInput,
  label: string,
  errors: MlvssFieldErrors,
): number | null {
  if (p.blank || p.invalid || p.value === null || !(p.value > 0)) {
    errors[key] = `Enter a positive ${label}.`;
    return null;
  }
  return p.value;
}

function requireNonNeg(
  p: ReturnType<typeof parseNum>,
  key: keyof MlvssInput,
  label: string,
  errors: MlvssFieldErrors,
): number | null {
  if (p.blank || p.invalid || p.value === null || p.value < 0) {
    errors[key] = `Enter a non-negative ${label}.`;
    return null;
  }
  return p.value;
}

export function validateMlvssInput(input: MlvssInput): MlvssValidation {
  const errors: MlvssFieldErrors = {};

  if (input.method === 'laboratory') {
    const fields = [
      input.mlssSampleDm3,
      input.mlssFilterG,
      input.mlssFilterResidueG,
      input.fsSampleDm3,
      input.fsCrucibleG,
      input.fsCrucibleAshG,
    ];
    if (fields.every((f) => f.trim() === '')) {
      return { isValid: false, errors: {}, result: null };
    }

    const mlssSampleDm3 = requirePositive(
      parseNum(input.mlssSampleDm3),
      'mlssSampleDm3',
      'MLSS sample volume (dm³)',
      errors,
    );
    const mlssFilterG = requireNonNeg(
      parseNum(input.mlssFilterG),
      'mlssFilterG',
      'filter paper mass (g)',
      errors,
    );
    const mlssFilterResidueG = requireNonNeg(
      parseNum(input.mlssFilterResidueG),
      'mlssFilterResidueG',
      'filter + residue mass (g)',
      errors,
    );
    const fsSampleDm3 = requirePositive(
      parseNum(input.fsSampleDm3),
      'fsSampleDm3',
      'fixed-solids sample volume (dm³)',
      errors,
    );
    const fsCrucibleG = requireNonNeg(
      parseNum(input.fsCrucibleG),
      'fsCrucibleG',
      'crucible mass (g)',
      errors,
    );
    const fsCrucibleAshG = requireNonNeg(
      parseNum(input.fsCrucibleAshG),
      'fsCrucibleAshG',
      'crucible + ash mass (g)',
      errors,
    );

    if (Object.keys(errors).length > 0) {
      return { isValid: false, errors, result: null };
    }

    try {
      const result = calculateMlvssLaboratory({
        mlssSampleDm3: mlssSampleDm3!,
        mlssFilterG: mlssFilterG!,
        mlssFilterResidueG: mlssFilterResidueG!,
        fsSampleDm3: fsSampleDm3!,
        fsCrucibleG: fsCrucibleG!,
        fsCrucibleAshG: fsCrucibleAshG!,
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

  const industrialFields = [
    input.untreatedCodMgL,
    input.primaryTreatedCodMgL,
    input.flowMgd,
    input.fMRatio,
    input.lengthFt,
    input.widthFt,
    input.sideWallDepthFt,
    input.freeBoardFt,
  ];
  if (industrialFields.every((f) => f.trim() === '')) {
    return { isValid: false, errors: {}, result: null };
  }

  const untreatedCodMgL = requireNonNeg(
    parseNum(input.untreatedCodMgL),
    'untreatedCodMgL',
    'untreated influent COD',
    errors,
  );
  const primaryTreatedCodMgL = requireNonNeg(
    parseNum(input.primaryTreatedCodMgL),
    'primaryTreatedCodMgL',
    'primary treated COD',
    errors,
  );
  const flowMgd = requirePositive(
    parseNum(input.flowMgd),
    'flowMgd',
    'flow (MGD)',
    errors,
  );
  const fMRatio = requirePositive(
    parseNum(input.fMRatio),
    'fMRatio',
    'F/M ratio',
    errors,
  );
  const lengthFt = requirePositive(
    parseNum(input.lengthFt),
    'lengthFt',
    'length (ft)',
    errors,
  );
  const widthFt = requirePositive(
    parseNum(input.widthFt),
    'widthFt',
    'width (ft)',
    errors,
  );
  const sideWallDepthFt = requirePositive(
    parseNum(input.sideWallDepthFt),
    'sideWallDepthFt',
    'side wall depth (ft)',
    errors,
  );
  const freeBoardFt = requireNonNeg(
    parseNum(input.freeBoardFt),
    'freeBoardFt',
    'free board (ft)',
    errors,
  );

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateMlvssIndustrial({
      untreatedCodMgL: untreatedCodMgL!,
      primaryTreatedCodMgL: primaryTreatedCodMgL!,
      flowMgd: flowMgd!,
      fMRatio: fMRatio!,
      lengthFt: lengthFt!,
      widthFt: widthFt!,
      sideWallDepthFt: sideWallDepthFt!,
      freeBoardFt: freeBoardFt!,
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
