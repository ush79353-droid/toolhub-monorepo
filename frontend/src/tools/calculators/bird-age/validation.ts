import { DEFAULT_HUMAN_LIFESPAN, calculateBirdAge } from './calculation';
import type {
  BirdAgeFieldErrors,
  BirdAgeInput,
  BirdAgeResult,
} from './types';

export interface BirdAgeValidation {
  isValid: boolean;
  errors: BirdAgeFieldErrors;
  result: BirdAgeResult | null;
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

export function validateBirdAgeInput(input: BirdAgeInput): BirdAgeValidation {
  const bird = parseNum(input.birdAgeYears);
  const human = parseNum(input.humanAgeYears);
  const humanLs = parseNum(input.humanLifespanYears);

  if (bird.blank && human.blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BirdAgeFieldErrors = {};
  if (!bird.blank && (bird.invalid || bird.value === null || bird.value < 0)) {
    errors.birdAgeYears = 'Enter a non-negative bird age in years.';
  }
  if (
    !human.blank &&
    (human.invalid || human.value === null || human.value < 0)
  ) {
    errors.humanAgeYears = 'Enter a non-negative human age in years.';
  }

  let humanLifespanYears = DEFAULT_HUMAN_LIFESPAN;
  if (input.showLifespans) {
    if (
      humanLs.blank ||
      humanLs.invalid ||
      humanLs.value === null ||
      !(humanLs.value > 0)
    ) {
      errors.humanLifespanYears = 'Enter a positive human lifespan.';
    } else {
      humanLifespanYears = humanLs.value;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    // Drive from whichever field the user filled; if both filled prefer bird.
    const result = calculateBirdAge({
      species: input.species,
      birdAgeYears: bird.blank ? null : bird.value,
      humanAgeYears: bird.blank ? human.value : null,
      humanLifespanYears,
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
