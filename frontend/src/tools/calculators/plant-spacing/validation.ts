import { calculatePlantSpacing } from './calculation';
import type {
  PlantSpacingFieldErrors,
  PlantSpacingInput,
  PlantSpacingResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validatePlantSpacingInput(input: PlantSpacingInput): {
  errors: PlantSpacingFieldErrors;
  result: PlantSpacingResult | null;
} {
  const errors: PlantSpacingFieldErrors = {};

  if (input.plantingType === 'hedgerow') {
    if (parseNum(input.hedgeLengthM) === null) {
      errors.hedgeLengthM = 'Enter hedge length.';
    } else if ((parseNum(input.hedgeLengthM) ?? 0) <= 0) {
      errors.hedgeLengthM = 'Hedge length must be positive.';
    }

    if (input.hedgeQuestion === 'howMany') {
      if (parseNum(input.hedgeSpacingCm) === null) {
        errors.hedgeSpacingCm = 'Enter plant spacing.';
      } else if ((parseNum(input.hedgeSpacingCm) ?? 0) <= 0) {
        errors.hedgeSpacingCm = 'Spacing must be positive.';
      }
    } else if (parseNum(input.hedgePlantsPerRow) === null) {
      errors.hedgePlantsPerRow = 'Enter plants per row.';
    } else if ((parseNum(input.hedgePlantsPerRow) ?? 0) <= 0) {
      errors.hedgePlantsPerRow = 'Plants per row must be positive.';
    }
  } else {
    if (parseNum(input.lengthM) === null) errors.lengthM = 'Enter length.';
    else if ((parseNum(input.lengthM) ?? 0) <= 0)
      errors.lengthM = 'Length must be positive.';

    if (parseNum(input.widthM) === null) errors.widthM = 'Enter width.';
    else if ((parseNum(input.widthM) ?? 0) <= 0)
      errors.widthM = 'Width must be positive.';

    if (parseNum(input.borderCm) === null) errors.borderCm = 'Enter border.';
    else if ((parseNum(input.borderCm) ?? -1) < 0)
      errors.borderCm = 'Border cannot be negative.';

    if (parseNum(input.plantSpacingCm) === null)
      errors.plantSpacingCm = 'Enter plant spacing.';
    else if ((parseNum(input.plantSpacingCm) ?? 0) <= 0)
      errors.plantSpacingCm = 'Spacing must be positive.';

    if (input.gardenGrid === 'rectangular') {
      if (parseNum(input.rowSpacingCm) === null)
        errors.rowSpacingCm = 'Enter row spacing.';
      else if ((parseNum(input.rowSpacingCm) ?? 0) <= 0)
        errors.rowSpacingCm = 'Row spacing must be positive.';
    }
  }

  if (input.costPerPlant.trim()) {
    const c = parseNum(input.costPerPlant);
    if (c === null || c < 0) errors.costPerPlant = 'Cost must be ≥ 0.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return { errors: {}, result: calculatePlantSpacing(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
