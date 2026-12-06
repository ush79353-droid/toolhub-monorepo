export type TempUnit = 'C' | 'F';

export type EstimationMethod = 'cloud-cover' | 'solar-radiation';

export type CarColor = 'light' | 'dark';

export type WindowState = 'closed' | 'partly-open';

export type CloudPreset =
  | 'clear'
  | 'few'
  | 'scattered'
  | 'broken'
  | 'overcast'
  | 'custom';

export interface HotCarInput {
  outsideTemp: string;
  tempUnit: TempUnit;
  method: EstimationMethod;
  cloudPreset: CloudPreset;
  cloudCoverPercent: string;
  solarMonth: string;
  solarDay: string;
  latitude: string;
  carColor: CarColor;
  windowState: WindowState;
  elapsedMinutes: string;
}

export interface HotCarTimePoint {
  minutes: number;
  cabinTempC: number;
  childCoreTempC: number;
}

export interface HotCarResult {
  ambientTempC: number;
  cabinTempC: number;
  childCoreTempC: number;
  elapsedMinutes: number;
  cabinRiseC: number;
  childRiseC: number;
  formattedCabinTemp: string;
  formattedChildTemp: string;
  formattedAmbientTemp: string;
  cabinTempF: number;
  childCoreTempF: number;
  riskLabel: string;
  childRiskLabel: string;
  timeSeries: HotCarTimePoint[];
  accessibleChartSummary: string;
  modelNote: string;
  disclaimer: string;
  outsideRangeWarning: string | null;
}

export type HotCarFieldErrors = {
  form?: string;
  outsideTemp?: string;
  cloudCoverPercent?: string;
  solarMonth?: string;
  solarDay?: string;
  latitude?: string;
  elapsedMinutes?: string;
};

export function createDefaultInput(): HotCarInput {
  return {
    outsideTemp: '77',
    tempUnit: 'F',
    method: 'cloud-cover',
    cloudPreset: 'few',
    cloudCoverPercent: '20',
    solarMonth: '7',
    solarDay: '15',
    latitude: '33.95',
    carColor: 'light',
    windowState: 'closed',
    elapsedMinutes: '30',
  };
}

export function createEmptyInput(): HotCarInput {
  return {
    outsideTemp: '',
    tempUnit: 'F',
    method: 'cloud-cover',
    cloudPreset: 'few',
    cloudCoverPercent: '',
    solarMonth: '',
    solarDay: '',
    latitude: '',
    carColor: 'light',
    windowState: 'closed',
    elapsedMinutes: '',
  };
}

export function inputsEqual(a: HotCarInput, b: HotCarInput): boolean {
  return (
    a.outsideTemp === b.outsideTemp &&
    a.tempUnit === b.tempUnit &&
    a.method === b.method &&
    a.cloudPreset === b.cloudPreset &&
    a.cloudCoverPercent === b.cloudCoverPercent &&
    a.solarMonth === b.solarMonth &&
    a.solarDay === b.solarDay &&
    a.latitude === b.latitude &&
    a.carColor === b.carColor &&
    a.windowState === b.windowState &&
    a.elapsedMinutes === b.elapsedMinutes
  );
}