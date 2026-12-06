import type { WainscotingResult, WainscotingType } from './calculation';

export type { WainscotingResult, WainscotingType };

export interface WainscotingInput {
  type: WainscotingType;
  wallLengthM: string;
  panels: string;
  spacingCm: string;
  panelWidthCm: string;
  endMarginCm: string;
  chairRailHeightCm: string;
  capDepthCm: string;
  topMarginCm: string;
  bottomMarginCm: string;
  baseboardCm: string;
  panelHeightCm: string;
}

export type WainscotingFieldErrors = Partial<
  Record<keyof WainscotingInput | 'form', string>
>;

export function createDefaultInput(): WainscotingInput {
  return {
    type: 'shadow-box',
    wallLengthM: '',
    panels: '',
    spacingCm: '',
    panelWidthCm: '',
    endMarginCm: '0',
    chairRailHeightCm: '',
    capDepthCm: '',
    topMarginCm: '',
    bottomMarginCm: '',
    baseboardCm: '',
    panelHeightCm: '',
  };
}

export function createEmptyInput(): WainscotingInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: WainscotingInput,
  b: WainscotingInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
