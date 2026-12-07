export type SonotubeMixMode = 'premixed' | 'mixOwn';

/** Common Sonotube diameters in inches (prompt default 12). */
export const SONOTUBE_DIAMETER_IN = [
  6, 8, 10, 12, 14, 16, 18, 20, 24, 30, 36,
] as const;

export interface SonotubeInput {
  diameterIn: string;
  heightM: string;
  quantity: string;
  mixMode: SonotubeMixMode;
  densityKgM3: string;
  bagKg: string;
  wastePct: string;
  pricePerBagPkr: string;
}

export interface SonotubeResult {
  diameterM: number;
  volumeM3: number;
  volumeWithWasteM3: number;
  weightKg: number | null;
  bags: number | null;
  cementM3: number | null;
  sandM3: number | null;
  gravelM3: number | null;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type SonotubeFieldErrors = Partial<
  Record<keyof SonotubeInput | 'form', string>
>;

export function createDefaultInput(): SonotubeInput {
  return {
    diameterIn: '12',
    heightM: '',
    quantity: '1',
    mixMode: 'premixed',
    densityKgM3: '2400',
    bagKg: '25',
    wastePct: '5',
    pricePerBagPkr: '',
  };
}

export function createEmptyInput(): SonotubeInput {
  return {
    ...createDefaultInput(),
    diameterIn: '',
    quantity: '',
    densityKgM3: '',
    bagKg: '',
    wastePct: '',
  };
}

export function inputsEqual(a: SonotubeInput, b: SonotubeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
