/**
 * Encounter Calculator 5e — DMG party thresholds + CR XP + monster-count multipliers.
 * Educational estimate for D&D 5th Edition encounter difficulty.
 */

export type CharacterLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20;

export type ChallengeRating =
  | '0'
  | '1/8'
  | '1/4'
  | '1/2'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | '11'
  | '12'
  | '13'
  | '14'
  | '15'
  | '16'
  | '17'
  | '18'
  | '19'
  | '20'
  | '21'
  | '22'
  | '23'
  | '24'
  | '25'
  | '26'
  | '27'
  | '28'
  | '29'
  | '30';

export type DifficultyBand =
  | 'trivial'
  | 'easy'
  | 'medium'
  | 'hard'
  | 'deadly';

export const CHARACTER_LEVELS: readonly CharacterLevel[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
];

export const CHALLENGE_RATINGS: readonly ChallengeRating[] = [
  '0',
  '1/8',
  '1/4',
  '1/2',
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
];

/** Per-character XP thresholds (DMG). */
export const XP_THRESHOLDS: Record<
  CharacterLevel,
  { easy: number; medium: number; hard: number; deadly: number }
> = {
  1: { easy: 25, medium: 50, hard: 75, deadly: 100 },
  2: { easy: 50, medium: 100, hard: 150, deadly: 200 },
  3: { easy: 75, medium: 150, hard: 225, deadly: 400 },
  4: { easy: 125, medium: 250, hard: 375, deadly: 500 },
  5: { easy: 250, medium: 500, hard: 750, deadly: 1100 },
  6: { easy: 300, medium: 600, hard: 900, deadly: 1400 },
  7: { easy: 350, medium: 750, hard: 1100, deadly: 1700 },
  8: { easy: 450, medium: 900, hard: 1400, deadly: 2100 },
  9: { easy: 550, medium: 1100, hard: 1600, deadly: 2400 },
  10: { easy: 600, medium: 1200, hard: 1900, deadly: 2800 },
  11: { easy: 800, medium: 1600, hard: 2400, deadly: 3600 },
  12: { easy: 1000, medium: 2000, hard: 3000, deadly: 4500 },
  13: { easy: 1100, medium: 2200, hard: 3400, deadly: 5100 },
  14: { easy: 1250, medium: 2500, hard: 3800, deadly: 5700 },
  15: { easy: 1400, medium: 2800, hard: 4300, deadly: 6400 },
  16: { easy: 1600, medium: 3200, hard: 4800, deadly: 7200 },
  17: { easy: 2000, medium: 3900, hard: 5900, deadly: 8800 },
  18: { easy: 2100, medium: 4200, hard: 6300, deadly: 9500 },
  19: { easy: 2400, medium: 4900, hard: 7300, deadly: 10900 },
  20: { easy: 2800, medium: 5700, hard: 8500, deadly: 12700 },
};

/** CR → XP (DMG). */
export const CR_XP: Record<ChallengeRating, number> = {
  '0': 10,
  '1/8': 25,
  '1/4': 50,
  '1/2': 100,
  '1': 200,
  '2': 450,
  '3': 700,
  '4': 1100,
  '5': 1800,
  '6': 2300,
  '7': 2900,
  '8': 3900,
  '9': 5000,
  '10': 5900,
  '11': 7200,
  '12': 8400,
  '13': 10000,
  '14': 11500,
  '15': 13000,
  '16': 15000,
  '17': 18000,
  '18': 20000,
  '19': 22000,
  '20': 25000,
  '21': 33000,
  '22': 41000,
  '23': 50000,
  '24': 62000,
  '25': 75000,
  '26': 90000,
  '27': 105000,
  '28': 120000,
  '29': 135000,
  '30': 155000,
};

export const MULTIPLIER_STEPS = [1, 1.5, 2, 2.5, 3, 4] as const;

export const DIFFICULTY_LABELS: Record<DifficultyBand, string> = {
  trivial: 'Below Easy',
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
  deadly: 'Deadly',
};

export const MODEL_NOTE =
  'Difficulty uses DMG party XP thresholds (summed per character level), CR XP, and monster-count multipliers with small/large party step adjustments. Adjusted XP estimates difficulty only—it does not change awarded XP.';

export const DISCLAIMER =
  'Educational D&D 5e encounter estimate based on the Dungeon Master’s Guide tables—not a guarantee of combat outcomes, and not affiliated with Wizards of the Coast.';

export const GUIDANCE_NOTE =
  'Add each player’s level and each monster’s challenge rating and count. Encounter difficulty updates automatically from adjusted XP vs party thresholds.';

export const MIN_PLAYERS = 1;
export const MAX_PLAYERS = 12;
export const MIN_MONSTER_GROUPS = 1;
export const MAX_MONSTER_GROUPS = 12;

export interface PartyMember {
  id: string;
  level: string;
}

export interface MonsterGroup {
  id: string;
  cr: string;
  quantity: string;
}

export interface EncounterInput {
  partyOpen: boolean;
  monstersOpen: boolean;
  difficultyOpen: boolean;
  players: PartyMember[];
  monsters: MonsterGroup[];
}

export interface PartyThresholds {
  easy: number;
  medium: number;
  hard: number;
  deadly: number;
}

export interface EncounterResult {
  partySize: number;
  monsterCount: number;
  baseMonsterXp: number;
  multiplier: number;
  adjustedXp: number;
  thresholds: PartyThresholds;
  difficulty: DifficultyBand;
  difficultyLabel: string;
  explanation: string;
  levels: CharacterLevel[];
  summaryLines: string[];
}

export type EncounterFieldErrors = {
  form?: string;
} & Record<string, string | undefined>;

let seq = 0;

export function createPlayer(level = '1'): PartyMember {
  seq += 1;
  return { id: `pc-${Date.now()}-${seq}`, level };
}

export function createMonster(cr = '1', quantity = '1'): MonsterGroup {
  seq += 1;
  return { id: `mon-${Date.now()}-${seq}`, cr, quantity };
}

export function createEmptyInput(): EncounterInput {
  return {
    partyOpen: true,
    monstersOpen: true,
    difficultyOpen: true,
    players: [createPlayer('3'), createPlayer('3'), createPlayer('3'), createPlayer('3')],
    monsters: [createMonster('1', '3')],
  };
}

export function createBlankInput(): EncounterInput {
  return {
    partyOpen: true,
    monstersOpen: true,
    difficultyOpen: true,
    players: [createPlayer('')],
    monsters: [createMonster('', '')],
  };
}
