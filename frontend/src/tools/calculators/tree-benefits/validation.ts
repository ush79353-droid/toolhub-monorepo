import { CIRCUMFERENCE_PRESETS } from './presets';
import { calculateTreeBenefits } from './calculation';
import type {
  TreeBenefitsFieldErrors,
  TreeBenefitsInput,
  TreeBenefitsResult,
} from './types';

export function validateTreeBenefitsInput(input: TreeBenefitsInput): {
  errors: TreeBenefitsFieldErrors;
  result: TreeBenefitsResult | null;
} {
  const errors: TreeBenefitsFieldErrors = {};

  const treeNumber = Number(input.treeNumber.trim());
  if (input.treeNumber.trim() === '' || !Number.isFinite(treeNumber) || treeNumber <= 0) {
    errors.treeNumber = 'Enter a positive number of trees.';
  }

  const timeYears = Number(input.timeYears.trim());
  if (input.timeYears.trim() === '' || !Number.isFinite(timeYears) || timeYears <= 0) {
    errors.timeYears = 'Enter a positive period in years.';
  }

  let circumferenceCm: number | null = null;
  const preset = CIRCUMFERENCE_PRESETS.find(
    (p) => p.id === input.circumferencePresetId,
  );
  if (!preset) {
    errors.circumferencePresetId = 'Select a circumference.';
  } else if (preset.cm != null) {
    circumferenceCm = preset.cm;
  } else {
    const c = Number(input.customCircumferenceCm.trim());
    if (
      input.customCircumferenceCm.trim() === '' ||
      !Number.isFinite(c) ||
      c <= 0
    ) {
      errors.customCircumferenceCm = 'Enter circumference in cm.';
    } else {
      circumferenceCm = c;
    }
  }

  const treeType = Number(input.treeTypeId);
  if (!Number.isFinite(treeType) || treeType < 1 || treeType > 8) {
    errors.treeTypeId = 'Select a tree type.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateTreeBenefits({
      treeType,
      circumferenceCm: circumferenceCm!,
      treeNumber,
      timeYears,
    }),
  };
}
