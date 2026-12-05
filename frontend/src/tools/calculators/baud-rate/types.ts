/**
 * Baud Rate Calculator — symbols/s from bit rate, ASK/FSK models, or Baud→fs.
 *
 * FSK model (documented): BW ≈ Δf_sep + 2·B with Δf_sep = mark–space separation.
 * ASK model: ideal binary Nyquist B = BW/2.
 */

export const MODEL_NOTE =
  'Baud = symbols/s. Simple: B=Rb/k. ASK (ideal binary Nyquist): B=BW/2. FSK (educational): B=(BW−Δf)/2 with Δf=mark–space separation. Symbol frequency fs=B (not carrier).';

export const DISCLAIMER =
  'ASK/FSK results use the stated ideal models. Real occupied bandwidth depends on pulse shaping, filtering, and modulation index.';

export const GUIDANCE_NOTE =
  'Pick a method, enter the required fields with units, and read the result. Default simple: 9600 bps ÷ 1 bit/symbol → 9600 Bd.';

export const FSK_ASSUMPTION =
  'FSK model: BW ≈ Δf + 2·B where Δf is the full mark–space frequency separation. Then B = (BW − Δf) / 2. Not universal for every FSK scheme.';

export type BaudMethod = 'simple' | 'ask' | 'fsk' | 'frequency';

export type FreqUnit = 'Hz' | 'kHz' | 'MHz' | 'GHz';
export type BaudUnit = 'Bd' | 'kBd' | 'MBd' | 'GBd';

export const FREQ_UNITS: readonly FreqUnit[] = ['Hz', 'kHz', 'MHz', 'GHz'];
export const BAUD_UNITS: readonly BaudUnit[] = ['Bd', 'kBd', 'MBd', 'GBd'];
export const FSK_FREQ_UNITS: readonly FreqUnit[] = ['Hz', 'kHz', 'MHz'];

export interface BaudRateInput {
  method: BaudMethod;
  bitsPerSecond: string;
  bitsPerSymbol: string;
  askBandwidth: string;
  askUnit: FreqUnit;
  fskBandwidth: string;
  fskBwUnit: FreqUnit;
  frequencySeparation: string;
  fskSepUnit: FreqUnit;
  fskBitsPerSymbol: string;
  baudRate: string;
  baudUnit: BaudUnit;
}

export interface BaudRateResult {
  method: BaudMethod;
  primaryValue: number;
  primaryUnit: string;
  displayPrimary: string;
  formula: string;
  explanation: string;
  secondary?: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type BrFieldErrors = {
  form?: string;
  bitsPerSecond?: string;
  bitsPerSymbol?: string;
  askBandwidth?: string;
  fskBandwidth?: string;
  frequencySeparation?: string;
  fskBitsPerSymbol?: string;
  baudRate?: string;
};

export function createEmptyInput(): BaudRateInput {
  return {
    method: 'simple',
    bitsPerSecond: '9600',
    bitsPerSymbol: '1',
    askBandwidth: '9600',
    askUnit: 'Hz',
    fskBandwidth: '20000',
    fskBwUnit: 'Hz',
    frequencySeparation: '4000',
    fskSepUnit: 'Hz',
    fskBitsPerSymbol: '1',
    baudRate: '4800',
    baudUnit: 'Bd',
  };
}

export function createBlankInput(): BaudRateInput {
  return {
    method: 'simple',
    bitsPerSecond: '',
    bitsPerSymbol: '',
    askBandwidth: '',
    askUnit: 'Hz',
    fskBandwidth: '',
    fskBwUnit: 'Hz',
    frequencySeparation: '',
    fskSepUnit: 'Hz',
    fskBitsPerSymbol: '',
    baudRate: '',
    baudUnit: 'Bd',
  };
}
