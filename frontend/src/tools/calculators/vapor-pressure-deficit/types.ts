export type VpdHumidityMode = 'rh' | 'dewPoint' | 'wetBulb';

export interface VaporPressureDeficitInput {
  knowCanopy: boolean;
  humidityMode: VpdHumidityMode;
  airTempC: string;
  relativeHumidityPercent: string;
  dewPointC: string;
  wetBulbC: string;
  dryBulbC: string;
  pressureKPa: string;
  leafTempC: string;
}

export interface VaporPressureDeficitResult {
  vpdKPa: number;
  label: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type VaporPressureDeficitFieldErrors = Partial<
  Record<keyof VaporPressureDeficitInput | 'form', string>
>;

export function createDefaultInput(): VaporPressureDeficitInput {
  return {
    knowCanopy: false,
    humidityMode: 'rh',
    airTempC: '',
    relativeHumidityPercent: '',
    dewPointC: '',
    wetBulbC: '',
    dryBulbC: '',
    pressureKPa: '101.325',
    leafTempC: '',
  };
}

export function createEmptyInput(): VaporPressureDeficitInput {
  return createDefaultInput();
}
