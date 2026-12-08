export type CleanupMode = 'once' | 'regular';

export interface CigaretteButtsInput {
  mode: CleanupMode;
  participants: string;
  timeMinutes: string;
  frequencyPerWeek: string;
  areaId: string;
  vesselId: string;
  customVesselL: string;
}

export interface CigaretteButtsResult {
  buttsCollected: number;
  containersFilled: number;
  waterSavedL: number;
  plasticPreventedKg: number;
  childrenHospitalizationProxy: number;
  dogsFatalProxy: number;
  periodLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CigaretteButtsFieldErrors = Partial<
  Record<keyof CigaretteButtsInput | 'form', string>
>;

export const AREA_RATES = [
  {
    id: 'dramatic',
    name: 'Dramatically polluted (beach, nightlife district)',
    buttsPerHour: 500,
  },
  {
    id: 'heavy',
    name: 'Heavily polluted (city park, bus stop)',
    buttsPerHour: 375,
  },
  {
    id: 'bad',
    name: 'Badly polluted (urban area)',
    buttsPerHour: 145,
  },
  {
    id: 'moderate',
    name: 'Moderately polluted (low-density urban area)',
    buttsPerHour: 40,
  },
] as const;

export const VESSELS = [
  { id: '1l', name: '1L bottles/jars', liters: 1 },
  { id: '1_5l', name: '1.5L bottles', liters: 1.5 },
  { id: '2l', name: '2L bottles', liters: 2 },
  { id: '5l', name: '5L jars', liters: 5 },
  { id: '30l', name: '30L trash bags', liters: 30 },
  { id: '50l', name: '50L trash bags', liters: 50 },
  { id: '12gal', name: '12 gallon trash bags', liters: 45 },
  { id: 'custom', name: 'Custom', liters: null },
] as const;

/** Omni: ~170 butts per liter of vessel. */
export const BUTTS_PER_LITER = 170;
export const WEEKS_PER_YEAR = 52.1785714286;

export function createDefaultInput(): CigaretteButtsInput {
  return {
    mode: 'regular',
    participants: '1',
    timeMinutes: '20',
    frequencyPerWeek: '1',
    areaId: 'heavy',
    vesselId: '1l',
    customVesselL: '',
  };
}

export function createEmptyInput(): CigaretteButtsInput {
  return createDefaultInput();
}
