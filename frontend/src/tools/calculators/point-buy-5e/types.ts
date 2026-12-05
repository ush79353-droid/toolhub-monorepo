import {
  ABILITIES,
  defaultBaseScores,
  emptyBonuses,
  type AbilityBonusMap,
  type AbilityId,
  type AbilityScores,
} from './abilities';
import {
  DEFAULT_RACE_ID,
  bonusesFromRace,
  type RaceId,
} from './races';

export type { AbilityId, AbilityScores, AbilityBonusMap, RaceId };

export const MODEL_NOTE =
  'Standard 5e PHB point buy: purchase scores 8–15 from a 27-point budget using the official cost table, then add racial/species ASIs. Educational SRD-style math—not a substitute for your table’s house rules.';

export const DISCLAIMER =
  'Unofficial fan tool for learning D&D 5e character creation. Not affiliated with Wizards of the Coast.';

export const GUIDANCE_NOTE =
  'Set budget and score limits, buy six ability scores (costs update live), pick a race for ASIs, then read final scores and modifiers. Over-budget states warn without silently changing your picks.';

export interface PointBuyInput {
  settingsOpen: boolean;
  scoresOpen: boolean;
  racialOpen: boolean;
  resultsOpen: boolean;
  budget: string;
  minScore: string;
  maxScore: string;
  scores: Record<AbilityId, string>;
  raceId: RaceId;
  bonuses: Record<AbilityId, string>;
}

export interface AbilityRowResult {
  id: AbilityId;
  label: string;
  base: number;
  cost: number;
  bonus: number;
  total: number;
  modifier: number;
  modifierLabel: string;
}

export interface PointBuyResult {
  budget: number;
  minScore: number;
  maxScore: number;
  pointsSpent: number;
  remaining: number;
  overBudget: boolean;
  raceId: RaceId;
  raceLabel: string;
  raceNote: string;
  rows: AbilityRowResult[];
  modelNote: string;
  disclaimer: string;
}

export type PointBuyFieldErrors = {
  form?: string;
  budget?: string;
  minScore?: string;
  maxScore?: string;
} & Partial<Record<AbilityId, string>> & {
    bonusStr?: string;
    bonusDex?: string;
    bonusCon?: string;
    bonusInt?: string;
    bonusWis?: string;
    bonusCha?: string;
  };

function scoreStrings(scores: AbilityScores): Record<AbilityId, string> {
  const out = {} as Record<AbilityId, string>;
  for (const a of ABILITIES) out[a.id] = String(scores[a.id]);
  return out;
}

function bonusStrings(bonuses: AbilityBonusMap): Record<AbilityId, string> {
  const out = {} as Record<AbilityId, string>;
  for (const a of ABILITIES) out[a.id] = String(bonuses[a.id]);
  return out;
}

export function createEmptyInput(): PointBuyInput {
  return {
    settingsOpen: true,
    scoresOpen: true,
    racialOpen: true,
    resultsOpen: true,
    budget: '27',
    minScore: '8',
    maxScore: '15',
    scores: scoreStrings({
      str: 15,
      dex: 14,
      con: 13,
      int: 10,
      wis: 10,
      cha: 8,
    }),
    raceId: DEFAULT_RACE_ID,
    bonuses: bonusStrings(bonusesFromRace(DEFAULT_RACE_ID)),
  };
}

export function createBlankInput(): PointBuyInput {
  return {
    settingsOpen: true,
    scoresOpen: true,
    racialOpen: true,
    resultsOpen: true,
    budget: '27',
    minScore: '8',
    maxScore: '15',
    scores: scoreStrings(defaultBaseScores()),
    raceId: DEFAULT_RACE_ID,
    bonuses: bonusStrings(bonusesFromRace(DEFAULT_RACE_ID)),
  };
}

export { emptyBonuses, ABILITIES };
