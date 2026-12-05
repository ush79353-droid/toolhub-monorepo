import type { KoreanAgeInput, KoreanAgeMethod, KoreanAgeResult } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export function calculateKoreanAgeFromBirthYear(
  currentYear: number,
  birthYear: number
): number {
  return currentYear - birthYear + 1;
}

export function calculateKoreanAgeFromCurrentAge(currentAge: number): number {
  return currentAge + 1;
}

export function calculateKoreanAge(input: {
  method: KoreanAgeMethod;
  currentYear: number;
  birthYear?: number;
  currentAge?: number;
}): {
  koreanAge: number;
  method: KoreanAgeMethod;
  currentYear: number;
} {
  if (input.method === 'birth-year') {
    const birthYear = input.birthYear ?? 0;
    return {
      koreanAge: calculateKoreanAgeFromBirthYear(input.currentYear, birthYear),
      method: input.method,
      currentYear: input.currentYear,
    };
  }
  const currentAge = input.currentAge ?? 0;
  return {
    koreanAge: calculateKoreanAgeFromCurrentAge(currentAge),
    method: input.method,
    currentYear: input.currentYear,
  };
}

export function buildResult(args: {
  method: KoreanAgeMethod;
  currentYear: number;
  birthYear: number | null;
  currentAge: number | null;
  koreanAge: number;
}): KoreanAgeResult {
  const formulaLine =
    args.method === 'birth-year' && args.birthYear != null
      ? `${args.currentYear} − ${args.birthYear} + 1 = ${args.koreanAge}`
      : args.currentAge != null
        ? `${args.currentAge} + 1 = ${args.koreanAge}`
        : '';

  return {
    koreanAge: args.koreanAge,
    method: args.method,
    currentYear: args.currentYear,
    birthYear: args.birthYear,
    currentAge: args.currentAge,
    primaryLabel: `${args.koreanAge} traditional Korean year${
      args.koreanAge === 1 ? '' : 's'
    }`,
    formulaLine,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: KoreanAgeResult,
  pageUrl: string
): string {
  const methodLabel =
    result.method === 'birth-year' ? 'Year of birth' : 'Current international age';
  const detail =
    result.method === 'birth-year'
      ? `Birth year: ${result.birthYear}`
      : `International age: ${result.currentAge}`;

  return [
    'Korean Age Calculator — Omega Calculators',
    '',
    `Method: ${methodLabel}`,
    `Current year: ${result.currentYear}`,
    detail,
    `Traditional Korean age: ${result.koreanAge}`,
    result.formulaLine ? `Formula: ${result.formulaLine}` : '',
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

/** Kept for callers that only need the method label from form state. */
export function methodLabel(method: KoreanAgeInput['method']): string {
  return method === 'birth-year' ? 'Your year of birth' : 'Your current age';
}
