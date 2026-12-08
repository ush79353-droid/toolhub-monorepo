export type GrainMassUnit = 't' | 'kg' | 'lb';

export interface GrainConversionInput {
  commodityId: string;
  amount: string;
  amountUnit: GrainMassUnit;
  showPrice: boolean;
  pricePerBushel: string;
  showSecond: boolean;
  commodityId2: string;
  amount2: string;
  amountUnit2: GrainMassUnit;
  showPrice2: boolean;
  pricePerBushel2: string;
}

export interface GrainConversionLegResult {
  commodityName: string;
  kgPerBu: number;
  amountKg: number;
  bushels: number;
  priceTotal: number | null;
}

export interface GrainConversionResult {
  primary: GrainConversionLegResult;
  secondary: GrainConversionLegResult | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GrainConversionFieldErrors = Partial<
  Record<
    | 'form'
    | 'amount'
    | 'pricePerBushel'
    | 'amount2'
    | 'pricePerBushel2'
    | 'commodityId'
    | 'commodityId2',
    string
  >
>;

export function createDefaultInput(): GrainConversionInput {
  return {
    commodityId: 'HLuioBrpXSL3iTZADp3tl',
    amount: '1',
    amountUnit: 't',
    showPrice: false,
    pricePerBushel: '',
    showSecond: false,
    commodityId2: '8aAxBMDxIaop1eDINyGtI',
    amount2: '',
    amountUnit2: 't',
    showPrice2: false,
    pricePerBushel2: '',
  };
}

export function createEmptyInput(): GrainConversionInput {
  return {
    ...createDefaultInput(),
    amount: '',
    pricePerBushel: '',
    showPrice: false,
    showSecond: false,
    amount2: '',
    pricePerBushel2: '',
  };
}
