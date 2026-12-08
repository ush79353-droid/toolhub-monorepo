export type LengthUnit = 'm' | 'cm';

export interface SoilMixPreset {
  id: string;
  label: string;
  topsoil: number;
  compost: number;
  others: number;
}

export const SOIL_MIX_PRESETS: readonly SoilMixPreset[] = [
  {
    id: '60-30-10',
    label: '60% topsoil - 30% compost - 10% aeration',
    topsoil: 0.6,
    compost: 0.3,
    others: 0.1,
  },
  {
    id: '40-40-20',
    label: '40% topsoil - 40% compost - 20% aeration',
    topsoil: 0.4,
    compost: 0.4,
    others: 0.2,
  },
  {
    id: '33-33-33',
    label: '33% compost - 33% peat/coir - 33% aeration',
    topsoil: 0.3333,
    compost: 0.3333,
    others: 0.3333,
  },
  {
    id: 'custom',
    label: 'Custom mix',
    topsoil: 0,
    compost: 0,
    others: 0,
  },
] as const;

export interface RaisedBedSoilInput {
  length: string;
  width: string;
  lengthUnit: LengthUnit;
  widthUnit: LengthUnit;
  depthCm: string;
  quantity: string;
  mixId: string;
  topsoilPct: string;
  compostPct: string;
  othersPct: string;
}

export interface RaisedBedSoilResult {
  volumeM3: number;
  topsoilM3: number | null;
  compostM3: number | null;
  othersM3: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RaisedBedSoilFieldErrors = Partial<
  Record<keyof RaisedBedSoilInput | 'form', string>
>;

export function createDefaultInput(): RaisedBedSoilInput {
  return {
    length: '2',
    width: '1',
    lengthUnit: 'm',
    widthUnit: 'm',
    depthCm: '30',
    quantity: '1',
    mixId: '',
    topsoilPct: '',
    compostPct: '',
    othersPct: '',
  };
}

export function createEmptyInput(): RaisedBedSoilInput {
  return {
    length: '',
    width: '',
    lengthUnit: 'm',
    widthUnit: 'm',
    depthCm: '',
    quantity: '1',
    mixId: '',
    topsoilPct: '',
    compostPct: '',
    othersPct: '',
  };
}
