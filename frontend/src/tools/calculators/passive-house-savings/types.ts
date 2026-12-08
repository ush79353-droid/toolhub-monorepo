export interface PassiveHouseSavingsInput {
  sizeM2: string;
  gasPricePkrPerM3: string;
  /** kWh per m³ of gas (Omni default 10). */
  gasToKwh: string;
  /** Regular house construction cost PKR/m². */
  regularConstrPerM2: string;
  /** Regular house heating energy demand kWh/m²·year (Omni 110). */
  regularEnergyPerM2: string;
  /** Efficient house additional investment % (Omni 9). */
  efficientExtraPct: string;
  /** Efficient energy demand kWh/m²·year (Omni 22.5). */
  efficientEnergyPerM2: string;
  /** Passive additional investment % (Omni 15). */
  passiveExtraPct: string;
  /** Passive energy demand kWh/m²·year (Omni 15). */
  passiveEnergyPerM2: string;
}

export interface HouseScenarioResult {
  buildingCostPkr: number;
  heatingCostPkrPerYear: number;
  gasDemandM3PerYear: number;
  energyDemandKwhPerYear: number;
  /** Present for efficient/passive vs regular. */
  annualSavingsPkr?: number;
  breakEvenYears?: number | null;
}

export interface PassiveHouseSavingsResult {
  regular: HouseScenarioResult;
  efficient: HouseScenarioResult;
  passive: HouseScenarioResult;
  interpretation: string;
  disclaimer: string;
}

export type PassiveHouseSavingsFieldErrors = Partial<
  Record<keyof PassiveHouseSavingsInput | 'form', string>
>;

export function createDefaultInput(): PassiveHouseSavingsInput {
  return {
    sizeM2: '120',
    gasPricePkrPerM3: '',
    gasToKwh: '10',
    regularConstrPerM2: '',
    regularEnergyPerM2: '110',
    efficientExtraPct: '9',
    efficientEnergyPerM2: '22.5',
    passiveExtraPct: '15',
    passiveEnergyPerM2: '15',
  };
}

export function createEmptyInput(): PassiveHouseSavingsInput {
  return createDefaultInput();
}
