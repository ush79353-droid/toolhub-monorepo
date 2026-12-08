export type MowingMode = 'cost' | 'efficiency';
export type ChargeType = 'perArea' | 'perHour';
export type AreaUnit = 'm2' | 'ha' | 'acre';

export interface LawnMowingCostInput {
  mode: MowingMode;
  chargeType: ChargeType;
  pricePerArea: string;
  areaValue: string;
  areaUnit: AreaUnit;
  priceUnit: AreaUnit;
  pricePerHour: string;
  hours: string;
  mowAreaValue: string;
  mowAreaUnit: AreaUnit;
  mowSpeedMps: string;
  mowWidthM: string;
  errorMarginPercent: string;
}

export interface LawnMowingCostResult {
  mode: MowingMode;
  totalCost: number | null;
  mowingEfficiencyM2s: number | null;
  mowingTimeHours: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type LawnMowingCostFieldErrors = Partial<
  Record<keyof LawnMowingCostInput | 'form', string>
>;

export function createDefaultInput(): LawnMowingCostInput {
  return {
    mode: 'cost',
    chargeType: 'perArea',
    pricePerArea: '',
    areaValue: '',
    areaUnit: 'ha',
    priceUnit: 'm2',
    pricePerHour: '',
    hours: '',
    mowAreaValue: '',
    mowAreaUnit: 'ha',
    mowSpeedMps: '',
    mowWidthM: '',
    errorMarginPercent: '80',
  };
}

export function createEmptyInput(): LawnMowingCostInput {
  return {
    ...createDefaultInput(),
    pricePerArea: '',
    areaValue: '',
    pricePerHour: '',
    hours: '',
    mowAreaValue: '',
    mowSpeedMps: '',
    mowWidthM: '',
    errorMarginPercent: '',
  };
}
