/**
 * US currency weight specs (central source of truth).
 * Coin masses: US Mint circulating specifications for designated modern issues.
 * Banknote mass: approximate ~1 g per Federal Reserve note (wear/moisture vary).
 */

export type CurrencyKind = 'coin' | 'banknote';

export interface CurrencyDenomination {
  id: string;
  label: string;
  shortLabel: string;
  valueCents: number;
  weightGrams: number;
  kind: CurrencyKind;
  /** Banknotes and some estimates are approximate. */
  approximate: boolean;
  notes?: string;
}

/** Spec revision label for documentation. */
export const MONEY_WEIGHT_SPEC_VERSION = 'us-mint-circulating-v1-approx-notes';

export const GRAMS_PER_KILOGRAM = 1000;
export const GRAMS_PER_POUND = 453.59237;
export const GRAMS_PER_OUNCE = 28.349523125;
export const GRAMS_PER_METRIC_TONNE = 1_000_000;
export const MG_PER_GRAM = 1000;

/** Modern zinc cent (post-1982) — US Mint: 2.500 g */
export const PENNY_ZINC: CurrencyDenomination = {
  id: 'penny-zinc',
  label: 'Penny (1¢), modern zinc',
  shortLabel: '1¢ zinc',
  valueCents: 1,
  weightGrams: 2.5,
  kind: 'coin',
  approximate: false,
  notes: 'US Mint zinc-core cent (1982–present designated composition).',
};

/** Pre-1982 copper cent — US Mint: 3.110 g */
export const PENNY_COPPER: CurrencyDenomination = {
  id: 'penny-copper',
  label: 'Penny (1¢), older copper',
  shortLabel: '1¢ copper',
  valueCents: 1,
  weightGrams: 3.11,
  kind: 'coin',
  approximate: false,
  notes: 'Pre-1982 copper alloy cent (3.110 g). Not mixed with zinc in totals unless selected.',
};

export const NICKEL: CurrencyDenomination = {
  id: 'nickel',
  label: 'Nickel (5¢)',
  shortLabel: '5¢',
  valueCents: 5,
  weightGrams: 5.0,
  kind: 'coin',
  approximate: false,
};

export const DIME: CurrencyDenomination = {
  id: 'dime',
  label: 'Dime (10¢)',
  shortLabel: '10¢',
  valueCents: 10,
  weightGrams: 2.268,
  kind: 'coin',
  approximate: false,
};

export const QUARTER: CurrencyDenomination = {
  id: 'quarter',
  label: 'Quarter (25¢)',
  shortLabel: '25¢',
  valueCents: 25,
  weightGrams: 5.67,
  kind: 'coin',
  approximate: false,
};

export const HALF_DOLLAR: CurrencyDenomination = {
  id: 'half-dollar',
  label: 'Half dollar (50¢)',
  shortLabel: '50¢',
  valueCents: 50,
  weightGrams: 11.34,
  kind: 'coin',
  approximate: false,
};

/** Sacagawea / Presidential / Native American dollar — 8.100 g */
export const DOLLAR_COIN: CurrencyDenomination = {
  id: 'dollar-coin',
  label: 'Dollar coin (modern)',
  shortLabel: '$1 coin',
  valueCents: 100,
  weightGrams: 8.1,
  kind: 'coin',
  approximate: false,
  notes: 'Modern circulating dollar coin (e.g. Sacagawea/Presidential), 8.100 g.',
};

function bill(
  id: string,
  dollars: number,
  label: string
): CurrencyDenomination {
  return {
    id,
    label,
    shortLabel: `$${dollars}`,
    valueCents: dollars * 100,
    weightGrams: 1,
    kind: 'banknote',
    approximate: true,
    notes: 'Approximate ~1 g per modern Federal Reserve note.',
  };
}

export const BILL_1 = bill('bill-1', 1, '$1 bill');
export const BILL_2 = bill('bill-2', 2, '$2 bill');
export const BILL_5 = bill('bill-5', 5, '$5 bill');
export const BILL_10 = bill('bill-10', 10, '$10 bill');
export const BILL_20 = bill('bill-20', 20, '$20 bill');
export const BILL_50 = bill('bill-50', 50, '$50 bill');
export const BILL_100 = bill('bill-100', 100, '$100 bill');

/** Quantity-mode rows (one penny type at a time via pennyType). */
export const QUANTITY_COIN_IDS = [
  'penny',
  'nickel',
  'dime',
  'quarter',
  'half-dollar',
  'dollar-coin',
] as const;

export const QUANTITY_BILL_IDS = [
  'bill-1',
  'bill-2',
  'bill-5',
  'bill-10',
  'bill-20',
  'bill-50',
  'bill-100',
] as const;

export type QuantityCoinId = (typeof QUANTITY_COIN_IDS)[number];
export type QuantityBillId = (typeof QUANTITY_BILL_IDS)[number];

export const ALL_DENOMINATIONS: readonly CurrencyDenomination[] = [
  PENNY_ZINC,
  PENNY_COPPER,
  NICKEL,
  DIME,
  QUARTER,
  HALF_DOLLAR,
  DOLLAR_COIN,
  BILL_1,
  BILL_2,
  BILL_5,
  BILL_10,
  BILL_20,
  BILL_50,
  BILL_100,
];

const BY_ID = new Map(ALL_DENOMINATIONS.map((d) => [d.id, d]));

export function getDenomination(id: string): CurrencyDenomination | undefined {
  return BY_ID.get(id);
}

export function requireDenomination(id: string): CurrencyDenomination {
  const d = BY_ID.get(id);
  if (!d) throw new Error(`Unknown denomination: ${id}`);
  return d;
}

export function resolvePenny(pennyType: 'zinc' | 'copper'): CurrencyDenomination {
  return pennyType === 'copper' ? PENNY_COPPER : PENNY_ZINC;
}

export function denominationForQuantityKey(
  key: QuantityCoinId | QuantityBillId,
  pennyType: 'zinc' | 'copper'
): CurrencyDenomination {
  if (key === 'penny') return resolvePenny(pennyType);
  return requireDenomination(key);
}

export const QUANTITY_FIELD_LABELS: Record<
  QuantityCoinId | QuantityBillId,
  string
> = {
  penny: '1¢ coins',
  nickel: '5¢ coins (nickels)',
  dime: '10¢ coins (dimes)',
  quarter: '25¢ coins (quarters)',
  'half-dollar': '50¢ coins (half dollars)',
  'dollar-coin': '$1 coins',
  'bill-1': '$1 bills',
  'bill-2': '$2 bills',
  'bill-5': '$5 bills',
  'bill-10': '$10 bills',
  'bill-20': '$20 bills',
  'bill-50': '$50 bills',
  'bill-100': '$100 bills',
};
