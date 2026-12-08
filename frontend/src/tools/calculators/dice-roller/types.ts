/**
 * Dice Roller — standard D6 + non-conventional custom-sided dice.
 */

export const STANDARD_SIDES = 6;
export const MIN_DICE = 1;
export const MAX_DICE = 100;
export const MIN_SIDES = 2;
export const MAX_SIDES = 1000;
export const MAX_HISTORY = 40;
/** Face frequency charts stay readable below this side count. */
export const MAX_CHART_SIDES = 20;

export const DISCLAIMER =
  'Virtual dice use cryptographic randomness in the browser when available. Results are for games and demonstrations—not certified randomness for gambling, security, or cryptographic key generation.';

export const MODEL_NOTE =
  'Each face is an independent fair integer from 1…N via rejection sampling on crypto.getRandomValues (Math.random only if crypto is unavailable). Totals and averages are sums of the rolled faces.';

export const GUIDANCE_NOTE =
  'Choose how many dice to roll, then Roll. Use Non-Conventional for D4–D20 and other face counts.';

export interface StandardDiceInput {
  count: string;
}

export interface CustomDiceInput {
  sides: string;
  count: string;
}

export interface DiceRollResult {
  sides: number;
  count: number;
  faces: number[];
  total: number;
  average: number;
  minPossible: number;
  maxPossible: number;
  rolledAt: number;
}

export interface DiceHistoryEntry {
  id: string;
  rollNumber: number;
  sides: number;
  count: number;
  faces: number[];
  total: number;
  rolledAt: number;
  source: 'standard' | 'custom';
}

export interface FaceFrequency {
  face: number;
  count: number;
}

export interface DiceStatistics {
  totalRolls: number;
  totalFaces: number;
  averageFace: number;
  frequencies: FaceFrequency[];
  mostFrequent: number | null;
  leastFrequent: number | null;
}

export interface StandardFieldErrors {
  form?: string;
  count?: string;
}

export interface CustomFieldErrors {
  form?: string;
  sides?: string;
  count?: string;
}

export function createDefaultStandardInput(): StandardDiceInput {
  return { count: '1' };
}

export function createBlankStandardInput(): StandardDiceInput {
  return { count: '' };
}

export function createDefaultCustomInput(): CustomDiceInput {
  return { sides: '8', count: '2' };
}

export function createBlankCustomInput(): CustomDiceInput {
  return { sides: '', count: '' };
}

export function emptyStatistics(): DiceStatistics {
  return {
    totalRolls: 0,
    totalFaces: 0,
    averageFace: 0,
    frequencies: [],
    mostFrequent: null,
    leastFrequent: null,
  };
}
