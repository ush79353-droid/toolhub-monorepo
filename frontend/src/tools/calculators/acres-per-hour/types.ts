export type WidthUnit = 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type SpeedUnit = 'km/h' | 'mph' | 'm/s' | 'ft/s';
export type AreaRateUnit = 'ha/hr' | 'ac/hr' | 'm2/hr' | 'km2/hr';
export type PlotAreaUnit = 'ha' | 'ac' | 'm2' | 'are' | 'km2';
export type TimeUnit = 'hr' | 'min';

export const WIDTH_UNITS: readonly { id: WidthUnit; label: string }[] = [
  { id: 'mm', label: 'mm' },
  { id: 'cm', label: 'cm' },
  { id: 'm', label: 'm' },
  { id: 'in', label: 'in' },
  { id: 'ft', label: 'ft' },
];

export const SPEED_UNITS: readonly { id: SpeedUnit; label: string }[] = [
  { id: 'km/h', label: 'km/h' },
  { id: 'mph', label: 'mph' },
  { id: 'm/s', label: 'm/s' },
  { id: 'ft/s', label: 'ft/s' },
];

export const AREA_RATE_UNITS: readonly { id: AreaRateUnit; label: string }[] = [
  { id: 'ha/hr', label: 'ha/hr' },
  { id: 'ac/hr', label: 'ac/hr' },
  { id: 'm2/hr', label: 'm²/hr' },
  { id: 'km2/hr', label: 'km²/hr' },
];

export const PLOT_AREA_UNITS: readonly { id: PlotAreaUnit; label: string }[] = [
  { id: 'ha', label: 'ha' },
  { id: 'ac', label: 'ac' },
  { id: 'm2', label: 'm²' },
  { id: 'are', label: 'are' },
  { id: 'km2', label: 'km²' },
];

export const TIME_UNITS: readonly { id: TimeUnit; label: string }[] = [
  { id: 'hr', label: 'hours' },
  { id: 'min', label: 'minutes' },
];

export interface AcresPerHourInput {
  width: string;
  widthUnit: WidthUnit;
  speed: string;
  speedUnit: SpeedUnit;
  areaRateUnit: AreaRateUnit;
  plotArea: string;
  plotAreaUnit: PlotAreaUnit;
  timeUnit: TimeUnit;
  /** Overlap percent, e.g. "10" for 10%. */
  overlapPercent: string;
  mowingOpen: boolean;
  overlapOpen: boolean;
}

export interface AcresPerHourResult {
  areaPerSecondM2: number;
  areaPerHourM2: number;
  areaRateDisplay: number;
  areaRateUnit: AreaRateUnit;
  timeHours: number | null;
  timeDisplay: number | null;
  timeUnit: TimeUnit;
  overlapFraction: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type AcresPerHourFieldErrors = Partial<
  Record<keyof AcresPerHourInput | 'form', string>
>;

export function createDefaultInput(): AcresPerHourInput {
  return {
    width: '',
    widthUnit: 'cm',
    speed: '',
    speedUnit: 'km/h',
    areaRateUnit: 'ha/hr',
    plotArea: '',
    plotAreaUnit: 'ha',
    timeUnit: 'hr',
    overlapPercent: '10',
    mowingOpen: false,
    overlapOpen: false,
  };
}

export function createEmptyInput(): AcresPerHourInput {
  return {
    ...createDefaultInput(),
    overlapPercent: '',
  };
}

export function inputsEqual(a: AcresPerHourInput, b: AcresPerHourInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
