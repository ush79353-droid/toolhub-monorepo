/**
 * Money Weight Calculator — US coins & banknotes (physical mass, No FX).
 */

import {
  QUANTITY_BILL_IDS,
  QUANTITY_COIN_IDS,
  type QuantityBillId,
  type QuantityCoinId,
} from './denominations';

export type CalcMode = 'fromDenominations' | 'fromAmount' | 'fromWeight';
export type PennyType = 'zinc' | 'copper';
export type AmountFitMode = 'exact' | 'maxWhole' | 'minMeet';
export type WeightUnit = 'mg' | 'g' | 'kg' | 'oz' | 'lb' | 't';

export const CALC_MODE_LABELS: Record<CalcMode, string> = {
  fromDenominations: 'Calculate weight from denominations',
  fromAmount: 'Calculate weight from an amount',
  fromWeight: 'Estimate money value from weight',
};

export const PENNY_TYPE_LABELS: Record<PennyType, string> = {
  zinc: 'Modern zinc (2.500 g)',
  copper: 'Older copper (3.110 g)',
};

export const AMOUNT_FIT_LABELS: Record<AmountFitMode, string> = {
  exact: 'Exact denomination only',
  maxWhole: 'Maximum whole pieces (≤ amount)',
  minMeet: 'Minimum pieces (≥ amount)',
};

export const WEIGHT_UNIT_LABELS: Record<WeightUnit, string> = {
  mg: 'Milligrams (mg)',
  g: 'Grams (g)',
  kg: 'Kilograms (kg)',
  oz: 'Ounces (oz)',
  lb: 'Pounds (lb)',
  t: 'Metric tonnes (t)',
};

export type QuantityMap = Record<
  QuantityCoinId | QuantityBillId,
  string
>;

export interface MoneyWeightInput {
  mode: CalcMode;
  pennyType: PennyType;
  quantities: QuantityMap;
  amountDollars: string;
  amountDenomId: string;
  amountFit: AmountFitMode;
  weightValue: string;
  weightUnit: WeightUnit;
  weightDenomId: string;
  displayUnit: WeightUnit;
  showCompare: boolean;
  compareAmountDollars: string;
}

export interface LineBreakdown {
  id: string;
  label: string;
  kind: 'coin' | 'banknote';
  quantity: number;
  valueCents: number;
  weightGrams: number;
  approximate: boolean;
}

export interface MoneyWeightResult {
  mode: CalcMode;
  totalValueCents: number;
  coinValueCents: number;
  banknoteValueCents: number;
  coinCount: number;
  banknoteCount: number;
  pieceCount: number;
  coinWeightGrams: number;
  banknoteWeightGrams: number;
  totalWeightGrams: number;
  lines: LineBreakdown[];
  banknoteWeightApproximate: boolean;
  /** Amount / weight mode extras */
  pieces: number | null;
  remainderCents: number | null;
  shortfallCents: number | null;
  excessCents: number | null;
  weightDiscrepancyGrams: number | null;
  exactFit: boolean | null;
  warning: string | null;
  compare: {
    amountCents: number;
    rows: {
      id: string;
      label: string;
      pieces: number | null;
      weightGrams: number | null;
      exact: boolean;
    }[];
    lightestId: string | null;
  } | null;
}

export type MoneyWeightFieldErrors = Partial<
  Record<string, string> & { form?: string }
>;

export function emptyQuantities(): QuantityMap {
  const q = {} as QuantityMap;
  for (const id of QUANTITY_COIN_IDS) q[id] = '0';
  for (const id of QUANTITY_BILL_IDS) q[id] = '0';
  return q;
}

export function createEmptyInput(): MoneyWeightInput {
  return {
    mode: 'fromDenominations',
    pennyType: 'zinc',
    quantities: emptyQuantities(),
    amountDollars: '1000',
    amountDenomId: 'bill-20',
    amountFit: 'exact',
    weightValue: '500',
    weightUnit: 'g',
    weightDenomId: 'penny-zinc',
    displayUnit: 'g',
    showCompare: false,
    compareAmountDollars: '10000',
  };
}

export function createBlankInput(): MoneyWeightInput {
  return {
    ...createEmptyInput(),
    quantities: emptyQuantities(),
    amountDollars: '',
    weightValue: '',
    showCompare: false,
  };
}
