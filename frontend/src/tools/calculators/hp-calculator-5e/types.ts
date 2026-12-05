/**
 * HP Calculator 5e — D&D 5th Edition maximum hit points (PHB / Tasha’s Artificer).
 */

export type CharacterClassId =
  | 'artificer'
  | 'barbarian'
  | 'bard'
  | 'cleric'
  | 'druid'
  | 'fighter'
  | 'monk'
  | 'paladin'
  | 'ranger'
  | 'rogue'
  | 'sorcerer'
  | 'warlock'
  | 'wizard';

export type HitDieSides = 6 | 8 | 10 | 12;

export type HpMethod = 'average' | 'manual';

export interface ClassDef {
  id: CharacterClassId;
  name: string;
  hitDie: HitDieSides;
}

export const CLASSES: readonly ClassDef[] = [
  { id: 'artificer', name: 'Artificer', hitDie: 8 },
  { id: 'barbarian', name: 'Barbarian', hitDie: 12 },
  { id: 'bard', name: 'Bard', hitDie: 8 },
  { id: 'cleric', name: 'Cleric', hitDie: 8 },
  { id: 'druid', name: 'Druid', hitDie: 8 },
  { id: 'fighter', name: 'Fighter', hitDie: 10 },
  { id: 'monk', name: 'Monk', hitDie: 8 },
  { id: 'paladin', name: 'Paladin', hitDie: 10 },
  { id: 'ranger', name: 'Ranger', hitDie: 10 },
  { id: 'rogue', name: 'Rogue', hitDie: 8 },
  { id: 'sorcerer', name: 'Sorcerer', hitDie: 6 },
  { id: 'warlock', name: 'Warlock', hitDie: 8 },
  { id: 'wizard', name: 'Wizard', hitDie: 6 },
] as const;

export const LEVELS = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
] as const;

export const CON_MODIFIERS = [
  -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
] as const;

export interface MulticlassRow {
  classId: CharacterClassId;
  levels: string;
}

export interface Hp5eInput {
  classOpen: boolean;
  detailsOpen: boolean;
  multiclass: boolean;
  classId: CharacterClassId;
  level: string;
  multiclassRows: MulticlassRow[];
  conMod: string;
  hillDwarf: boolean;
  tough: boolean;
  additionalHp: string;
  method: HpMethod;
  /** Rolls for levels 2..L (length L-1 when manual). */
  manualRolls: string[];
}

export interface HitDicePoolEntry {
  className: string;
  hitDie: HitDieSides;
  count: number;
}

export interface HpBreakdown {
  firstLevelHp: number;
  subsequentHp: number;
  constitutionTotal: number;
  hillDwarfTotal: number;
  toughTotal: number;
  additionalTotal: number;
}

export interface Hp5eResult {
  maxHp: number;
  level: number;
  conMod: number;
  method: HpMethod;
  breakdown: HpBreakdown;
  hitDicePool: HitDicePoolEntry[];
  hitDiceSummary: string;
  formulaNote: string;
  modelNote: string;
  disclaimer: string;
}

export type Hp5eFieldErrors = {
  form?: string;
  level?: string;
  classId?: string;
  multiclass?: string;
  conMod?: string;
  additionalHp?: string;
  manualRolls?: string;
};

export const MODEL_NOTE =
  'Uses D&D 5e character creation HP rules: 1st level = Hit Die maximum + Constitution modifier; later levels = fixed average (⌈HD/2⌉+1) or entered rolls + Constitution each level; Hill Dwarf +1/level; Tough +2/level. Educational SRD-style math—not a substitute for your table’s house rules.';

export const DISCLAIMER =
  'Fan tool for educational play planning. Not affiliated with or endorsed by Wizards of the Coast.';

export const GUIDANCE_NOTE =
  'Pick class and level (or distribute multiclass levels—first row is your starting class). Constitution applies every level. Toggle Hill Dwarf / Tough as needed. Default progression uses fixed averages; switch to manual to enter each later-level roll.';

export function classById(id: CharacterClassId): ClassDef {
  return CLASSES.find((c) => c.id === id) ?? CLASSES[0]!;
}

export function createEmptyInput(): Hp5eInput {
  return {
    classOpen: true,
    detailsOpen: true,
    multiclass: false,
    classId: 'artificer',
    level: '1',
    multiclassRows: [
      { classId: 'artificer', levels: '1' },
      { classId: 'fighter', levels: '0' },
    ],
    conMod: '0',
    hillDwarf: false,
    tough: false,
    additionalHp: '0',
    method: 'average',
    manualRolls: [],
  };
}

export function createBlankInput(): Hp5eInput {
  return createEmptyInput();
}
