import { generateHpResult, parseMulticlassRows } from './calculation';
import {
  CLASSES,
  CON_MODIFIERS,
  LEVELS,
  type CharacterClassId,
  type Hp5eFieldErrors,
  type Hp5eInput,
  type Hp5eResult,
  type HpMethod,
} from './types';

function parseIntField(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value: n, blank: false, invalid: false };
}

export function evaluateHp5e(input: Hp5eInput): {
  errors: Hp5eFieldErrors;
  result: Hp5eResult | null;
} {
  const errors: Hp5eFieldErrors = {};

  if (!CLASSES.some((c) => c.id === input.classId)) {
    errors.classId = 'Please select a valid class.';
  }

  const levelParsed = parseIntField(input.level);
  if (
    levelParsed.blank ||
    levelParsed.invalid ||
    levelParsed.value == null ||
    !(LEVELS as readonly number[]).includes(levelParsed.value)
  ) {
    errors.level = 'Level must be an integer from 1 to 20.';
  }

  const conParsed = parseIntField(input.conMod);
  if (
    conParsed.blank ||
    conParsed.invalid ||
    conParsed.value == null ||
    !(CON_MODIFIERS as readonly number[]).includes(conParsed.value)
  ) {
    errors.conMod = 'Constitution modifier must be an integer from −5 to +10.';
  }

  const addParsed = parseIntField(
    input.additionalHp.trim() === '' ? '0' : input.additionalHp
  );
  if (addParsed.invalid || addParsed.value == null) {
    errors.additionalHp = 'Additional HP must be a whole number.';
  } else if (Math.abs(addParsed.value) > 10_000) {
    errors.additionalHp = 'Additional HP adjustment is too large.';
  }

  if (input.method !== 'average' && input.method !== 'manual') {
    errors.form = 'Please select a valid HP progression method.';
  }

  const level = levelParsed.value;
  if (input.multiclass && level != null && !errors.level) {
    const slices = parseMulticlassRows(input.multiclassRows);
    const sum = slices.reduce((a, r) => a + r.levels, 0);
    if (sum !== level) {
      errors.multiclass = `Class levels must total ${level} (currently ${sum}).`;
    } else if (slices.length === 0 || slices[0]!.levels < 1) {
      errors.multiclass =
        'The first listed class must have at least 1 level (starting class).';
    }
    for (const row of input.multiclassRows) {
      if (!CLASSES.some((c) => c.id === row.classId)) {
        errors.multiclass = 'Please select valid classes for multiclassing.';
        break;
      }
    }
  }

  if (input.method === 'manual' && level != null && !errors.level) {
    const needed = level - 1;
    if (input.manualRolls.length !== needed) {
      errors.manualRolls = `Enter exactly ${needed} roll(s) for levels after 1st.`;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const manualRolls = input.manualRolls.map((r) => Number(r.trim()));
  if (input.method === 'manual') {
    for (const n of manualRolls) {
      if (!Number.isFinite(n) || !Number.isInteger(n)) {
        return {
          errors: { manualRolls: 'Each roll must be a whole number.' },
          result: null,
        };
      }
    }
  }

  try {
    return {
      errors,
      result: generateHpResult({
        multiclass: input.multiclass,
        classId: input.classId as CharacterClassId,
        level: level!,
        multiclassRows: input.multiclassRows,
        conMod: conParsed.value!,
        hillDwarf: input.hillDwarf,
        tough: input.tough,
        additionalHp: addParsed.value!,
        method: input.method as HpMethod,
        manualRolls,
      }),
    };
  } catch (e) {
    const message =
      e instanceof Error ? e.message : 'Unable to calculate maximum HP.';
    return { errors: { form: message }, result: null };
  }
}

/** Keep manual roll slots aligned with level − 1. */
export function syncManualRollSlots(input: Hp5eInput): Hp5eInput {
  const level = Number(input.level);
  const needed =
    Number.isInteger(level) && level >= 1 && level <= 20 ? level - 1 : 0;
  const rolls = [...input.manualRolls];
  while (rolls.length < needed) rolls.push('');
  while (rolls.length > needed) rolls.pop();
  return { ...input, manualRolls: rolls };
}
