import { buildPowerSetResult, parseSet } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type PowerSetInput,
  type PowerSetResult,
  type PsFieldErrors,
} from './types';

export function evaluatePowerSet(input: PowerSetInput): {
  errors: PsFieldErrors;
  result: PowerSetResult | null;
  incomplete: boolean;
} {
  const raw = input.elements;
  if (!raw.trim()) {
    // Empty input → treat as empty set ∅ (valid, 1 subset)
    // But prompt §7: empty input, no fabricated answer until user acts.
    // Empty set is a valid intentional case; blank field = incomplete.
    return { errors: {}, result: null, incomplete: true };
  }

  // Explicit empty-set tokens
  const trimmed = raw.trim();
  if (
    trimmed === '{}' ||
    trimmed === '∅' ||
    trimmed === 'emptyset' ||
    trimmed.toLowerCase() === 'empty'
  ) {
    return {
      errors: {},
      result: buildPowerSetResult([]),
      incomplete: false,
    };
  }

  const parsed = parseSet(raw);
  if (parsed.error) {
    return {
      errors: { elements: parsed.error },
      result: null,
      incomplete: false,
    };
  }

  // All commas / whitespace only already handled; zero unique after parse
  // with only empties → incomplete already. If user enters only commas:
  if (parsed.elements.length === 0) {
    return {
      errors: {},
      result: buildPowerSetResult([]),
      incomplete: false,
    };
  }

  return {
    errors: {},
    result: buildPowerSetResult(parsed.elements),
    incomplete: false,
  };
}

export function resetPowerSetCalculator(): PowerSetInput {
  return createDefaultInput();
}

export function clearPowerSetCalculator(): PowerSetInput {
  return createBlankInput();
}
