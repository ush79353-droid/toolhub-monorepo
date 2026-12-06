import { calculateInsulation } from './calculation';
import type {
  InsulationFieldErrors,
  InsulationInput,
  InsulationResult,
} from './types';

export interface InsulationValidation {
  isValid: boolean;
  errors: InsulationFieldErrors;
  result: InsulationResult | null;
}

function parsePos(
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

export function validateInsulationInput(
  input: InsulationInput,
): InsulationValidation {
  const t1 = parsePos(input.layer1Thickness);
  const t2 = parsePos(input.layer2Thickness);
  const has1 = Boolean(input.layer1Material) && !t1.blank;
  const has2 = Boolean(input.layer2Material) && !t2.blank;

  if (!has1 && !has2) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: InsulationFieldErrors = {};
  const layers: { materialId: string; thickness: number }[] = [];

  if (has1 || input.layer1Material || !t1.blank) {
    if (!input.layer1Material) {
      errors.layer1Material = 'Select a material.';
    }
    if (t1.blank || t1.invalid || t1.value === null || !(t1.value > 0)) {
      errors.layer1Thickness = 'Enter a positive thickness.';
    } else if (input.layer1Material) {
      layers.push({ materialId: input.layer1Material, thickness: t1.value });
    }
  }

  if (has2 || (input.layer2Material && input.layer2Material !== '') || !t2.blank) {
    if (!t2.blank || input.layer2Material) {
      if (!input.layer2Material) {
        errors.layer2Material = 'Select a material or clear thickness.';
      }
      if (
        t2.blank ||
        t2.invalid ||
        t2.value === null ||
        !(t2.value > 0)
      ) {
        if (input.layer2Material) {
          errors.layer2Thickness = 'Enter a positive thickness.';
        }
      } else if (input.layer2Material) {
        layers.push({ materialId: input.layer2Material, thickness: t2.value });
      }
    }
  }

  if (Object.keys(errors).length > 0 || layers.length === 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    return {
      isValid: true,
      errors: {},
      result: calculateInsulation({ system: input.system, layers }),
    };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form: e instanceof Error ? e.message : 'Could not calculate R-value.',
      },
      result: null,
    };
  }
}
