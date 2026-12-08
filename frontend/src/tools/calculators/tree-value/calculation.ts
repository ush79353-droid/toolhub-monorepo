import { TREE_VALUE_SPECIES, type TreeValueInput, type TreeValueResult } from './types';

export const CM_PER_IN = 2.54;
export const M_PER_FT = 0.3048;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePositive(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) {
    throw new Error(`${label} must be a positive number.`);
  }
  return n;
}

/**
 * Omni Tree value: value_$ = basicValue × circumference_in × height_ft
 * Inputs accepted in cm / m and converted.
 * https://www.omnicalculator.com/biology/tree-value
 */
export function calculateTreeValue(input: TreeValueInput): TreeValueResult {
  const species = TREE_VALUE_SPECIES.find((s) => s.id === input.speciesId);
  if (!species) throw new Error('Select a tree type.');

  const circCm = parsePositive(input.circumferenceCm, 'circumference');
  const heightM = parsePositive(input.heightM, 'height');
  const circumferenceIn = circCm / CM_PER_IN;
  const heightFt = heightM / M_PER_FT;
  const treeValueUsd =
    species.basicValue * circumferenceIn * heightFt;

  return {
    speciesName: species.name,
    basicValue: species.basicValue,
    circumferenceIn: round(circumferenceIn, 4),
    heightFt: round(heightFt, 4),
    treeValueUsd: round(treeValueUsd, 2),
    interpretation: `Estimated tree value ≈ $${round(treeValueUsd, 2)} (${species.name}).`,
    sourceNote:
      'Omni Tree value: $ = species basic value × circumference(in) × height(ft); cm/m converted.',
    disclaimer:
      'Rough educational estimate — not a professional timber or landscape appraisal.',
  };
}
