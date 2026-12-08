export interface BenzoapyreneInput {
  cityId: string;
  outdoorBapNgM3: string;
  timeOutdoorsHrs: string;
  totalAirM3Day: string;
  indoorsModifierPct: string;
}

export interface BenzoapyreneResult {
  bapInhaledNgYear: number;
  mainstreamNgPerCigarette: number;
  cigaretteEquivalencePerYear: number;
  indoorsBapNgM3: number;
  belowEu1: boolean;
  belowWho012: boolean;
  no2UgM3: number;
  pm10UgM3: number;
  pm25UgM3: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BenzoapyreneFieldErrors = Partial<
  Record<keyof BenzoapyreneInput | 'form', string>
>;

export function createDefaultInput(): BenzoapyreneInput {
  return {
    cityId: 'poland-cracow',
    outdoorBapNgM3: '5.4',
    timeOutdoorsHrs: '4',
    totalAirM3Day: '20',
    indoorsModifierPct: '10',
  };
}

export function createEmptyInput(): BenzoapyreneInput {
  return {
    cityId: 'poland-cracow',
    outdoorBapNgM3: '',
    timeOutdoorsHrs: '',
    totalAirM3Day: '',
    indoorsModifierPct: '',
  };
}
