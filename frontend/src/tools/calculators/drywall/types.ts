export type CeilingOption = 'yes' | 'no';

/** Panel coverage in m²; empty string = Select (unset). */
export type DrywallPanelKey =
  | ''
  | '4x8'
  | '4x9'
  | '4x10'
  | '4x12'
  | '1200x600'
  | '1200x2000'
  | '1200x2600'
  | '1200x3000'
  | 'custom';

export const PANEL_OPTIONS: ReadonlyArray<{
  key: Exclude<DrywallPanelKey, '' | 'custom'>;
  label: string;
  areaM2: number;
}> = [
  { key: '4x8', label: '4′ × 8′ (1.219 × 2.438 m)', areaM2: 1.2192 * 2.4384 },
  { key: '4x9', label: '4′ × 9′', areaM2: 1.2192 * 2.7432 },
  { key: '4x10', label: '4′ × 10′', areaM2: 1.2192 * 3.048 },
  { key: '4x12', label: '4′ × 12′', areaM2: 1.2192 * 3.6576 },
  { key: '1200x600', label: '1200 × 600 mm', areaM2: 1.2 * 0.6 },
  { key: '1200x2000', label: '1200 × 2000 mm', areaM2: 1.2 * 2.0 },
  { key: '1200x2600', label: '1200 × 2600 mm', areaM2: 1.2 * 2.6 },
  { key: '1200x3000', label: '1200 × 3000 mm', areaM2: 1.2 * 3.0 },
];

export interface DrywallInput {
  lengthM: string;
  widthM: string;
  heightM: string;
  includeCeiling: CeilingOption;
  showSloped: boolean;
  slopeBaseM: string;
  slopeHeightM: string;
  slopeCount: string;
  showOpenings: boolean;
  doorCount: string;
  doorHeightCm: string;
  doorWidthCm: string;
  windowCount: string;
  windowHeightCm: string;
  windowWidthCm: string;
  panelKey: DrywallPanelKey;
  customPanelLengthM: string;
  customPanelWidthM: string;
  wastePercent: string;
  costPerPanel: string;
}

export interface DrywallResult {
  grossAreaM2: number;
  openingsAreaM2: number;
  netAreaM2: number;
  panelAreaM2: number;
  panels: number;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DrywallFieldErrors = Partial<
  Record<keyof DrywallInput | 'form', string>
>;

export function createDefaultInput(): DrywallInput {
  return {
    lengthM: '',
    widthM: '',
    heightM: '',
    includeCeiling: 'yes',
    showSloped: false,
    slopeBaseM: '',
    slopeHeightM: '',
    slopeCount: '1',
    showOpenings: false,
    doorCount: '',
    doorHeightCm: '200',
    doorWidthCm: '90',
    windowCount: '',
    windowHeightCm: '120',
    windowWidthCm: '90',
    panelKey: '',
    customPanelLengthM: '',
    customPanelWidthM: '',
    wastePercent: '10',
    costPerPanel: '',
  };
}

export function createEmptyInput(): DrywallInput {
  return {
    ...createDefaultInput(),
    includeCeiling: 'yes',
    doorHeightCm: '',
    doorWidthCm: '',
    windowHeightCm: '',
    windowWidthCm: '',
    slopeCount: '',
    wastePercent: '',
  };
}

export function inputsEqual(a: DrywallInput, b: DrywallInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
