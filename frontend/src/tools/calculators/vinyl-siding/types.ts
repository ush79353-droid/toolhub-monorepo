export interface VinylSidingInput {
  wallHeightM: string;
  wallWidthM: string;
  doorCount: string;
  windowCount: string;
  setOpeningDims: boolean;
  doorWidthM: string;
  doorHeightM: string;
  windowWidthM: string;
  windowHeightM: string;
  panelLengthCm: string;
  panelHeightCm: string;
  pricePerM2Pkr: string;
  wastePct: string;
  jChannelPricePerM: string;
  undersillPricePerM: string;
  starterPricePerM: string;
}

export interface VinylSidingResult {
  grossAreaM2: number;
  openingsAreaM2: number;
  netAreaM2: number;
  areaWithWasteM2: number;
  panelAreaM2: number;
  pieces: number;
  vinylCost: number;
  jChannelLengthM: number;
  jChannelCost: number;
  undersillLengthM: number;
  undersillCost: number;
  starterLengthM: number;
  starterCost: number;
  totalCost: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type VinylSidingFieldErrors = Partial<
  Record<keyof VinylSidingInput | 'form', string>
>;

/** Omni defaults: 3×8 ft door, 5×3 ft window. */
export const DEFAULT_DOOR_W_M = 0.9144;
export const DEFAULT_DOOR_H_M = 2.4384;
export const DEFAULT_WINDOW_W_M = 1.524;
export const DEFAULT_WINDOW_H_M = 0.9144;

export function createDefaultInput(): VinylSidingInput {
  return {
    wallHeightM: '3',
    wallWidthM: '10',
    doorCount: '0',
    windowCount: '0',
    setOpeningDims: false,
    doorWidthM: String(DEFAULT_DOOR_W_M),
    doorHeightM: String(DEFAULT_DOOR_H_M),
    windowWidthM: String(DEFAULT_WINDOW_W_M),
    windowHeightM: String(DEFAULT_WINDOW_H_M),
    panelLengthCm: '365',
    panelHeightCm: '25',
    pricePerM2Pkr: '50',
    wastePct: '10',
    jChannelPricePerM: '1.5',
    undersillPricePerM: '2',
    starterPricePerM: '2',
  };
}

export function createEmptyInput(): VinylSidingInput {
  return {
    ...createDefaultInput(),
    wallHeightM: '',
    wallWidthM: '',
    doorCount: '',
    windowCount: '',
    panelLengthCm: '',
    panelHeightCm: '',
    pricePerM2Pkr: '',
    wastePct: '',
    jChannelPricePerM: '',
    undersillPricePerM: '',
    starterPricePerM: '',
  };
}

export function inputsEqual(a: VinylSidingInput, b: VinylSidingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
