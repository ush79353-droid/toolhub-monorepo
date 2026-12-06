import type { RivetApplication, RivetHead, RivetSizeResult } from './calculation';

export type { RivetApplication, RivetHead, RivetSizeResult };

export interface RivetSizeInput {
  head: RivetHead;
  application: RivetApplication;
  thickestMm: string;
  otherPlatesMm: string;
  clampingMm: string;
}

export type RivetSizeFieldErrors = Partial<
  Record<keyof RivetSizeInput | 'form', string>
>;

export function createDefaultInput(): RivetSizeInput {
  return {
    head: 'button',
    application: 'general',
    thickestMm: '',
    otherPlatesMm: '',
    clampingMm: '',
  };
}

export function createEmptyInput(): RivetSizeInput {
  return createDefaultInput();
}

export function inputsEqual(a: RivetSizeInput, b: RivetSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
