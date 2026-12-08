export interface RabbitType {
  id: string;
  label: string;
  gestationDays: number;
}

/** Omni biology/rabbit-gestation Type of Rabbit dataset. */
export const RABBIT_TYPES: readonly RabbitType[] = [
  {
    id: 'desert-ne',
    label: 'Desert Cottontail & New England Cottontail',
    gestationDays: 28,
  },
  {
    id: 'european',
    label: 'European Rabbit, Flemish Giant, Chinchilla',
    gestationDays: 28,
  },
  {
    id: 'nz-lop',
    label: 'New Zealand White, French Lop',
    gestationDays: 28,
  },
  { id: 'harlequin', label: 'Harlequin Rabbit', gestationDays: 29 },
  {
    id: 'california',
    label: 'California white, American Rabbit',
    gestationDays: 31,
  },
  {
    id: 'hotot-hare',
    label: 'Blanc de Hotot, Belgian Hare Rabbit',
    gestationDays: 30,
  },
  {
    id: 'mexican-dwarf',
    label: 'Mexican Cottontail & Dice, Dwarf Rabbits',
    gestationDays: 30,
  },
  { id: 'tapeti', label: 'Tapeti', gestationDays: 42 },
  {
    id: 'swamp-eastern',
    label: 'Swamp rabbit, Eastern Cottontail & Brush rabbits',
    gestationDays: 27,
  },
] as const;

export const PALPATE_OFFSET_DAYS = 12;
export const NEST_BOX_BEFORE_BIRTH_DAYS = 2;

export type RabbitGestationEdited =
  | 'conceptionDate'
  | 'birthDate'
  | 'palpateDate'
  | 'nestBoxDate';

export interface RabbitGestationInput {
  rabbitTypeId: string;
  conceptionDate: string;
  palpateDate: string;
  nestBoxDate: string;
  birthDate: string;
  lastEdited: RabbitGestationEdited;
}

export interface RabbitGestationResult {
  conceptionDateIso: string;
  palpateDateIso: string;
  nestBoxDateIso: string;
  birthDateIso: string;
  gestationDays: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RabbitGestationFieldErrors = Partial<
  Record<
    | keyof RabbitGestationInput
    | 'form',
    string
  >
>;

export function createDefaultInput(): RabbitGestationInput {
  return {
    rabbitTypeId: 'tapeti',
    conceptionDate: '',
    palpateDate: '',
    nestBoxDate: '',
    birthDate: '',
    lastEdited: 'conceptionDate',
  };
}

export function createEmptyInput(): RabbitGestationInput {
  return createDefaultInput();
}
