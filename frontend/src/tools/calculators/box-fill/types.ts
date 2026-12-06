/** Electrical box fill from 2020 NEC Table 314.16(B). */

export type AwgSize = '18' | '16' | '14' | '12' | '10' | '8' | '6';

export interface BoxFillInput {
  showBreakdown: boolean;
  conductorCount: string;
  largestConductorAwg: AwgSize;
  internalClamps: boolean;
  supportFittings: boolean;
  deviceCount: string;
  groundingCount: string;
  largestGroundAwg: AwgSize;
}

export interface BoxFillResult {
  allowanceConductors: number;
  allowanceClamps: number;
  allowanceSupports: number;
  allowanceDevices: number;
  allowanceGrounds: number;
  totalAllowance: number;
  volumeMm3: number;
  volumeIn3: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BoxFillFieldErrors = {
  form?: string;
  conductorCount?: string;
  deviceCount?: string;
  groundingCount?: string;
};

export function createDefaultInput(): BoxFillInput {
  return {
    showBreakdown: false,
    conductorCount: '',
    largestConductorAwg: '12',
    internalClamps: false,
    supportFittings: false,
    deviceCount: '',
    groundingCount: '',
    largestGroundAwg: '12',
  };
}

export function createEmptyInput(): BoxFillInput {
  return createDefaultInput();
}

export function inputsEqual(a: BoxFillInput, b: BoxFillInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
