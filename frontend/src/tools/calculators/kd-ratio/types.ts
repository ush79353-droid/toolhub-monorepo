/**
 * KD Calculator — Kill/Death and Kill/Death/Assist ratios.
 */

export type RatioKind = 'number' | 'infinity' | 'na';

export const MODEL_NOTE =
  'KD = kills ÷ deaths. KDA = (kills + assists) ÷ deaths. Assists count only in KDA. With deaths = 0 and kills > 0, ∞ is the conventional gaming display (division by zero is undefined). With all zeros, N/A.';

export const DISCLAIMER =
  'Combat stats only—does not measure objectives, teamwork, or game-specific scoring. “Good” KD varies by game and mode. Some titles define KDA differently.';

export const GUIDANCE_NOTE =
  'Enter kills, deaths, and assists to see KD and KDA. Optionally set a target KD to estimate additional kills needed if deaths stay the same.';

export interface KdInput {
  kills: string;
  deaths: string;
  assists: string;
  targetKd: string;
}

export interface RatioValue {
  kind: RatioKind;
  /** Finite numeric value when kind === 'number'. */
  value: number | null;
  display: string;
}

export interface KdResult {
  kills: number;
  deaths: number;
  assists: number;
  kd: RatioValue;
  kda: RatioValue;
  killDeathDifference: number;
  totalContributions: number;
  kdBand: 'below-one' | 'equal-one' | 'above-one' | 'undefined';
  kdBandLabel: string;
  targetKd: number | null;
  additionalKillsNeeded: number | null;
  interpretation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type KdFieldErrors = {
  form?: string;
  kills?: string;
  deaths?: string;
  assists?: string;
  targetKd?: string;
};

/** Defaults: 25/10/15 → KD 2.50, KDA 4.00. */
export function createEmptyInput(): KdInput {
  return {
    kills: '25',
    deaths: '10',
    assists: '15',
    targetKd: '',
  };
}

export function createBlankInput(): KdInput {
  return {
    kills: '',
    deaths: '',
    assists: '',
    targetKd: '',
  };
}
