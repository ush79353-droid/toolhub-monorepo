export type CornKernelSize = 'small' | 'medium' | 'large';

export interface CornYieldInput {
  kernelsPerEar: string;
  earsInSample: string;
  fieldAcres: string;
  kernelSize: CornKernelSize;
  pricePerBushel: string;
}

export interface CornYieldResult {
  yieldPerAcreBu: number;
  totalYieldBu: number;
  profit: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CornYieldFieldErrors = Partial<
  Record<keyof CornYieldInput | 'form', string>
>;

export function createDefaultInput(): CornYieldInput {
  return {
    kernelsPerEar: '800',
    earsInSample: '',
    fieldAcres: '',
    kernelSize: 'medium',
    pricePerBushel: '',
  };
}

export function createEmptyInput(): CornYieldInput {
  return createDefaultInput();
}
