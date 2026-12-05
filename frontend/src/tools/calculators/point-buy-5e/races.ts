import {
  emptyBonuses,
  type AbilityBonusMap,
  type AbilityId,
} from './abilities';

/**
 * Classic 2014 PHB racial ASIs (fixed). Flexible races (Variant Human, Half-Elf)
 * start with documented fixed parts; remaining +1s are left for Custom overrides
 * via editable bonus fields when race is Custom / Half-Elf / Variant Human.
 */

export type RaceId =
  | 'human'
  | 'variant-human'
  | 'hill-dwarf'
  | 'mountain-dwarf'
  | 'high-elf'
  | 'wood-elf'
  | 'drow'
  | 'lightfoot-halfling'
  | 'stout-halfling'
  | 'dragonborn'
  | 'forest-gnome'
  | 'rock-gnome'
  | 'half-elf'
  | 'half-orc'
  | 'tiefling'
  | 'custom'
  | 'none';

export interface RaceConfig {
  id: RaceId;
  label: string;
  /** True when player can edit all six bonus fields freely. */
  editableBonuses: boolean;
  bonuses: AbilityBonusMap;
  note: string;
}

function b(partial: Partial<AbilityBonusMap>): AbilityBonusMap {
  return { ...emptyBonuses(), ...partial };
}

export const RACE_OPTIONS: readonly RaceConfig[] = [
  {
    id: 'human',
    label: 'Human (2014)',
    editableBonuses: false,
    bonuses: b({ str: 1, dex: 1, con: 1, int: 1, wis: 1, cha: 1 }),
    note: 'Classic Human: +1 to every ability score.',
  },
  {
    id: 'variant-human',
    label: 'Variant Human (2014)',
    editableBonuses: true,
    bonuses: emptyBonuses(),
    note: 'Variant Human: +1 to two different abilities (set bonuses manually).',
  },
  {
    id: 'hill-dwarf',
    label: 'Hill Dwarf',
    editableBonuses: false,
    bonuses: b({ con: 2, wis: 1 }),
    note: '+2 Constitution, +1 Wisdom.',
  },
  {
    id: 'mountain-dwarf',
    label: 'Mountain Dwarf',
    editableBonuses: false,
    bonuses: b({ str: 2, con: 2 }),
    note: '+2 Strength, +2 Constitution.',
  },
  {
    id: 'high-elf',
    label: 'High Elf',
    editableBonuses: false,
    bonuses: b({ dex: 2, int: 1 }),
    note: '+2 Dexterity, +1 Intelligence.',
  },
  {
    id: 'wood-elf',
    label: 'Wood Elf',
    editableBonuses: false,
    bonuses: b({ dex: 2, wis: 1 }),
    note: '+2 Dexterity, +1 Wisdom.',
  },
  {
    id: 'drow',
    label: 'Dark Elf (Drow)',
    editableBonuses: false,
    bonuses: b({ dex: 2, cha: 1 }),
    note: '+2 Dexterity, +1 Charisma.',
  },
  {
    id: 'lightfoot-halfling',
    label: 'Lightfoot Halfling',
    editableBonuses: false,
    bonuses: b({ dex: 2, cha: 1 }),
    note: '+2 Dexterity, +1 Charisma.',
  },
  {
    id: 'stout-halfling',
    label: 'Stout Halfling',
    editableBonuses: false,
    bonuses: b({ dex: 2, con: 1 }),
    note: '+2 Dexterity, +1 Constitution.',
  },
  {
    id: 'dragonborn',
    label: 'Dragonborn',
    editableBonuses: false,
    bonuses: b({ str: 2, cha: 1 }),
    note: '+2 Strength, +1 Charisma.',
  },
  {
    id: 'forest-gnome',
    label: 'Forest Gnome',
    editableBonuses: false,
    bonuses: b({ int: 2, dex: 1 }),
    note: '+2 Intelligence, +1 Dexterity.',
  },
  {
    id: 'rock-gnome',
    label: 'Rock Gnome',
    editableBonuses: false,
    bonuses: b({ int: 2, con: 1 }),
    note: '+2 Intelligence, +1 Constitution.',
  },
  {
    id: 'half-elf',
    label: 'Half-Elf',
    editableBonuses: true,
    bonuses: b({ cha: 2 }),
    note: '+2 Charisma and +1 to two other abilities (edit the remaining +1s).',
  },
  {
    id: 'half-orc',
    label: 'Half-Orc',
    editableBonuses: false,
    bonuses: b({ str: 2, con: 1 }),
    note: '+2 Strength, +1 Constitution.',
  },
  {
    id: 'tiefling',
    label: 'Tiefling',
    editableBonuses: false,
    bonuses: b({ int: 1, cha: 2 }),
    note: '+1 Intelligence, +2 Charisma.',
  },
  {
    id: 'custom',
    label: 'Custom / 2024-style flexible',
    editableBonuses: true,
    bonuses: emptyBonuses(),
    note: 'Set bonuses manually (e.g. 2024 +2/+1 species assignments).',
  },
  {
    id: 'none',
    label: 'None (no racial bonus)',
    editableBonuses: false,
    bonuses: emptyBonuses(),
    note: 'Base scores only—no racial or species ASI.',
  },
] as const;

export const DEFAULT_RACE_ID: RaceId = 'human';

export function getRaceConfig(id: string): RaceConfig | undefined {
  return RACE_OPTIONS.find((r) => r.id === id);
}

export function isRaceId(id: string): id is RaceId {
  return RACE_OPTIONS.some((r) => r.id === id);
}

export function bonusesFromRace(id: RaceId): AbilityBonusMap {
  const race = getRaceConfig(id);
  return race ? { ...race.bonuses } : emptyBonuses();
}

export type { AbilityId };
