import type { SupportedCurrency } from '@/tools/shared/currency';

export type GdpMagnitude =
  | 'units'
  | 'thousands'
  | 'millions'
  | 'billions'
  | 'trillions';

export const GDP_MAGNITUDE_OPTIONS: readonly {
  id: GdpMagnitude;
  label: string;
  factor: number;
}[] = [
  { id: 'units', label: 'Units', factor: 1 },
  { id: 'thousands', label: 'Thousand', factor: 1_000 },
  { id: 'millions', label: 'Million', factor: 1_000_000 },
  { id: 'billions', label: 'Billion', factor: 1_000_000_000 },
  { id: 'trillions', label: 'Trillion', factor: 1_000_000_000_000 },
] as const;

/** Denomination-only codes shown in the GDP form (ADR-021: no FX). */
export const GDP_CURRENCY_CODES = [
  'PKR',
  'USD',
  'EUR',
  'GBP',
  'INR',
  'AED',
  'SAR',
  'CAD',
  'AUD',
  'JPY',
  'CNY',
] as const satisfies readonly SupportedCurrency[];

export interface GdpInput {
  currency: SupportedCurrency;
  consumption: string;
  consumptionMag: GdpMagnitude;
  investment: string;
  investmentMag: GdpMagnitude;
  government: string;
  governmentMag: GdpMagnitude;
  exports: string;
  exportsMag: GdpMagnitude;
  imports: string;
  importsMag: GdpMagnitude;
}

export interface GdpResult {
  currency: SupportedCurrency;
  displayMagnitude: GdpMagnitude;
  cBase: number;
  iBase: number;
  gBase: number;
  xBase: number;
  mBase: number;
  nxBase: number;
  gdpBase: number;
  /** Values scaled to displayMagnitude for UI. */
  cDisplay: number;
  iDisplay: number;
  gDisplay: number;
  xDisplay: number;
  mDisplay: number;
  nxDisplay: number;
  gdpDisplay: number;
  formattedGdp: string;
  formattedNx: string;
  formulaBreakdown: string;
  tradeInterpretation: string;
  summaryText: string;
}

export type GdpFieldErrors = {
  form?: string;
  consumption?: string;
  investment?: string;
  government?: string;
  exports?: string;
  imports?: string;
};

export const MODEL_NOTE =
  'Expenditure approach: GDP = C + I + G + (X − M). Magnitudes normalize to currency units before summing. Currency labels the denomination only—amounts are not FX-converted.';

export const DISCLAIMER =
  'Educational national-accounts worksheet—not official statistics. Transfer payments are excluded from government purchases. This tool does not compute real GDP without base-year prices.';

export const GUIDANCE_NOTE =
  'This is the GDP calculator (Gross Domestic Product), which helps you to calculate the aggregate domestic output produced in a given country in a specific time period.';

export function createDefaultInput(): GdpInput {
  return {
    currency: 'PKR',
    consumption: '',
    consumptionMag: 'millions',
    investment: '',
    investmentMag: 'millions',
    government: '',
    governmentMag: 'millions',
    exports: '',
    exportsMag: 'millions',
    imports: '',
    importsMag: 'millions',
  };
}

export function createBlankInput(): GdpInput {
  return createDefaultInput();
}

export function createExampleInput(): GdpInput {
  return {
    currency: 'PKR',
    consumption: '500',
    consumptionMag: 'millions',
    investment: '200',
    investmentMag: 'millions',
    government: '150',
    governmentMag: 'millions',
    exports: '100',
    exportsMag: 'millions',
    imports: '80',
    importsMag: 'millions',
  };
}
