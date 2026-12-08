import { rollDice } from './calculation';
import {
  MAX_DICE,
  MAX_SIDES,
  MIN_DICE,
  MIN_SIDES,
  STANDARD_SIDES,
  createBlankCustomInput,
  createBlankStandardInput,
  createDefaultCustomInput,
  createDefaultStandardInput,
  type CustomDiceInput,
  type CustomFieldErrors,
  type DiceRollResult,
  type StandardDiceInput,
  type StandardFieldErrors,
} from './types';

export function parsePositiveInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isInteger(n) && n > 0 ? n : null;
}

export function validateStandardInput(
  input: StandardDiceInput,
): StandardFieldErrors {
  const errors: StandardFieldErrors = {};
  const count = parsePositiveInt(input.count);
  if (count == null) {
    errors.count = 'Enter a whole number of dice.';
  } else if (count < MIN_DICE || count > MAX_DICE) {
    errors.count = `Use between ${MIN_DICE} and ${MAX_DICE} dice.`;
  }
  return errors;
}

export function validateCustomInput(
  input: CustomDiceInput,
): CustomFieldErrors {
  const errors: CustomFieldErrors = {};
  const sides = parsePositiveInt(input.sides);
  const count = parsePositiveInt(input.count);
  if (sides == null) {
    errors.sides = 'Enter a whole number of sides.';
  } else if (sides < MIN_SIDES || sides > MAX_SIDES) {
    errors.sides = `Sides must be between ${MIN_SIDES} and ${MAX_SIDES}.`;
  }
  if (count == null) {
    errors.count = 'Enter a whole number of dice.';
  } else if (count < MIN_DICE || count > MAX_DICE) {
    errors.count = `Use between ${MIN_DICE} and ${MAX_DICE} dice.`;
  }
  return errors;
}

export function evaluateStandardRoll(
  input: StandardDiceInput,
): { errors: StandardFieldErrors; result: DiceRollResult | null } {
  const errors = validateStandardInput(input);
  if (Object.keys(errors).length > 0) return { errors, result: null };
  const count = parsePositiveInt(input.count)!;
  return { errors: {}, result: rollDice(count, STANDARD_SIDES) };
}

export function evaluateCustomRoll(
  input: CustomDiceInput,
): { errors: CustomFieldErrors; result: DiceRollResult | null } {
  const errors = validateCustomInput(input);
  if (Object.keys(errors).length > 0) return { errors, result: null };
  const sides = parsePositiveInt(input.sides)!;
  const count = parsePositiveInt(input.count)!;
  return { errors: {}, result: rollDice(count, sides) };
}

export function resetStandard(): StandardDiceInput {
  return createDefaultStandardInput();
}

export function resetCustom(): CustomDiceInput {
  return createDefaultCustomInput();
}

export function clearStandard(): StandardDiceInput {
  return createBlankStandardInput();
}

export function clearCustom(): CustomDiceInput {
  return createBlankCustomInput();
}
