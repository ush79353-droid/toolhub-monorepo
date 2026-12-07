export interface Co2GrowRoomInput {
  widthM: string;
  lengthM: string;
  heightM: string;
  volumeM3: string;
  currentPpm: string;
  targetPpm: string;
  timeMinutes: string;
}

export interface Co2GrowRoomResult {
  areaM2: number | null;
  volumeM3: number;
  requiredCo2M3: number;
  flowRateM3PerHr: number | null;
  safetyNote: string | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type Co2GrowRoomFieldErrors = Partial<
  Record<keyof Co2GrowRoomInput | 'form', string>
>;

export function createDefaultInput(): Co2GrowRoomInput {
  return {
    widthM: '',
    lengthM: '',
    heightM: '',
    volumeM3: '',
    currentPpm: '',
    targetPpm: '',
    timeMinutes: '',
  };
}

export function createEmptyInput(): Co2GrowRoomInput {
  return createDefaultInput();
}
