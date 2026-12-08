export type ReducePlasticItemId =
  | 'petBottles'
  | 'bags'
  | 'yogurt'
  | 'foodWrappers'
  | 'cottonSwabs'
  | 'detergent'
  | 'bathBottles'
  | 'refill'
  | 'toothbrush'
  | 'toothpaste'
  | 'takeAwayBox'
  | 'takeAwayCup'
  | 'straws'
  | 'cutlery'
  | 'plates'
  | 'other';

export interface ReducePlasticItemState {
  enabled: boolean;
  current: string;
  goal: string;
}

export type ReduceYourPlasticInput = Record<
  ReducePlasticItemId,
  ReducePlasticItemState
>;

export interface ReduceYourPlasticResult {
  beforeKgPerYear: number;
  afterKgPerYear: number;
  savedKgPerYear: number;
  savedLifetimeKg: number;
  interpretation: string;
  disclaimer: string;
}

export type ReduceYourPlasticFieldErrors = Partial<
  Record<string, string>
>;

function item(enabled = false): ReducePlasticItemState {
  return { enabled, current: '0', goal: '0' };
}

export function createDefaultInput(): ReduceYourPlasticInput {
  return {
    petBottles: item(),
    bags: item(),
    yogurt: item(),
    foodWrappers: item(),
    cottonSwabs: item(),
    detergent: item(),
    bathBottles: item(),
    refill: item(),
    toothbrush: item(),
    toothpaste: item(),
    takeAwayBox: item(),
    takeAwayCup: item(),
    straws: item(),
    cutlery: item(),
    plates: item(),
    other: item(),
  };
}

export function createEmptyInput(): ReduceYourPlasticInput {
  return createDefaultInput();
}
