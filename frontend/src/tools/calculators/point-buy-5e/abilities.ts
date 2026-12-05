export type AbilityId =
  | 'str'
  | 'dex'
  | 'con'
  | 'int'
  | 'wis'
  | 'cha';

export const ABILITIES: readonly {
  id: AbilityId;
  label: string;
}[] = [
  { id: 'str', label: 'Strength' },
  { id: 'dex', label: 'Dexterity' },
  { id: 'con', label: 'Constitution' },
  { id: 'int', label: 'Intelligence' },
  { id: 'wis', label: 'Wisdom' },
  { id: 'cha', label: 'Charisma' },
] as const;

/** Official 5e PHB point-buy purchase costs (scores 8–15 only). */
export const POINT_BUY_COST_TABLE: Readonly<Record<number, number>> = {
  8: 0,
  9: 1,
  10: 2,
  11: 3,
  12: 4,
  13: 5,
  14: 7,
  15: 9,
};

export type AbilityScores = Record<AbilityId, number>;
export type AbilityBonusMap = Record<AbilityId, number>;

export function emptyBonuses(): AbilityBonusMap {
  return { str: 0, dex: 0, con: 0, int: 0, wis: 0, cha: 0 };
}

export function defaultBaseScores(): AbilityScores {
  return { str: 8, dex: 8, con: 8, int: 8, wis: 8, cha: 8 };
}

export function getAbilityScoreCost(score: number): number | null {
  if (!Number.isInteger(score)) return null;
  const cost = POINT_BUY_COST_TABLE[score];
  return cost === undefined ? null : cost;
}

export function calculateAbilityModifier(finalScore: number): number {
  return Math.floor((finalScore - 10) / 2);
}

export function formatModifier(mod: number): string {
  if (mod > 0) return `+${mod}`;
  return String(mod);
}
