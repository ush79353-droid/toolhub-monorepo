/**
 * Love Calculator — entertainment name compatibility (deterministic 0–100).
 */

export const DISCLAIMER =
  'This calculator is intended for entertainment purposes only. Its results are not a scientific measurement of love, attraction, or relationship compatibility. Real relationships depend on communication, trust, respect, and understanding.';

export const MODEL_NOTE =
  'Score is a deterministic hash of the two normalized names (order-independent). Same pair always returns the same percentage. Names are processed in the browser for this calculation.';

export const GUIDANCE_NOTE =
  'Enter two names and click Calculate Love % for a playful compatibility score.';

export interface LoveInput {
  name1: string;
  name2: string;
}

export interface LoveResult {
  name1: string;
  name2: string;
  score: number;
  band: 'perfect' | 'strong' | 'promising' | 'unique' | 'unexpected';
  headline: string;
  message: string;
  summaryText: string;
}

export interface LoveFieldErrors {
  form?: string;
  name1?: string;
  name2?: string;
}

export const EXAMPLE_SCORES = [
  { names: 'Alex & Jordan (example)', score: 96 },
  { names: 'Sam & Riley (example)', score: 12 },
  { names: 'Casey & Morgan (example)', score: 4 },
  { names: 'Taylor & Quinn (example)', score: 90 },
  { names: 'Jamie & Avery (example)', score: 22 },
  { names: 'Blake & Cameron (example)', score: 96 },
] as const;

export function createDefaultInput(): LoveInput {
  return { name1: '', name2: '' };
}

export function createBlankInput(): LoveInput {
  return createDefaultInput();
}

export function createEmptyInput(): LoveInput {
  return createDefaultInput();
}
