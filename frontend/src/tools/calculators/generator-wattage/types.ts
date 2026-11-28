/**
 * Generator Wattage Calculator — sizing from appliance running & surge watts.
 * No currency / FX.
 */

export type PowerUnit = 'W' | 'kW';

export type StartingBehavior =
  | 'none'
  | 'motor'
  | 'manufacturer'
  | 'custom';

export type StartupMode = 'staggered' | 'group';

export const POWER_UNIT_LABELS: Record<PowerUnit, string> = {
  W: 'W',
  kW: 'kW',
};

export const STARTING_BEHAVIOR_LABELS: Record<StartingBehavior, string> = {
  none: 'No significant starting surge',
  motor: 'Momentary motor starting surge',
  manufacturer: 'Manufacturer-specified surge',
  custom: 'Custom starting multiplier',
};

export const MARGIN_OPTIONS = [0, 10, 15, 20, 25, 30] as const;

export const MAX_APPLIANCES = 20;

export interface AppliancePreset {
  name: string;
  runningWatts: number;
  startingWatts: number;
  startingBehavior: StartingBehavior;
}

export const APPLIANCE_PRESETS: readonly AppliancePreset[] = [
  { name: 'Refrigerator', runningWatts: 700, startingWatts: 1200, startingBehavior: 'motor' },
  { name: 'LED TV', runningWatts: 100, startingWatts: 100, startingBehavior: 'none' },
  { name: 'Electric Fan', runningWatts: 80, startingWatts: 120, startingBehavior: 'motor' },
  { name: 'Microwave', runningWatts: 1200, startingWatts: 1200, startingBehavior: 'none' },
  { name: 'Lighting', runningWatts: 100, startingWatts: 100, startingBehavior: 'none' },
  { name: 'Laptop', runningWatts: 65, startingWatts: 65, startingBehavior: 'none' },
  { name: 'Water Pump', runningWatts: 1000, startingWatts: 2500, startingBehavior: 'motor' },
  { name: 'Air Conditioner', runningWatts: 1500, startingWatts: 3500, startingBehavior: 'motor' },
  { name: 'Washing Machine', runningWatts: 500, startingWatts: 1500, startingBehavior: 'motor' },
  { name: 'Circular Saw', runningWatts: 1200, startingWatts: 2400, startingBehavior: 'motor' },
];

export interface GeneratorApplianceInput {
  id: string;
  name: string;
  runningPower: string;
  runningUnit: PowerUnit;
  startingPower: string;
  startingUnit: PowerUnit;
  quantity: string;
  startingBehavior: StartingBehavior;
  /** Custom multiplier when startingBehavior === 'custom' (start = run × mult). */
  customMultiplier: string;
  enabled: boolean;
  startupGroup: string;
}

export interface GeneratorWattageInput {
  appliances: GeneratorApplianceInput[];
  startupMode: StartupMode;
  runningMarginPercent: string;
  surgeMarginPercent: string;
  powerFactor: string;
  showAdvanced: boolean;
  showCompatibility: boolean;
  showEnergy: boolean;
  generatorRunning: string;
  generatorSurge: string;
  generatorVoltage: string;
  generatorRunningUnit: PowerUnit;
  generatorSurgeUnit: PowerUnit;
  hoursPerDay: string;
  daysPerMonth: string;
  dutyCyclePercent: string;
}

export interface ApplianceLoadLine {
  id: string;
  name: string;
  quantity: number;
  runningWatts: number;
  startingWatts: number;
  additionalSurgeWatts: number;
  enabled: boolean;
  startupGroup: string;
  contributionRunningWatts: number;
  contributionAdditionalSurgeWatts: number;
}

export interface GeneratorCompatibilityResult {
  runningCapacityPass: boolean;
  surgeCapacityPass: boolean;
  runningHeadroomWatts: number;
  surgeHeadroomWatts: number;
  compatible: boolean;
  message: string;
}

export interface GeneratorEnergyEstimate {
  averageWatts: number;
  dailyKWh: number;
  monthlyKWh: number;
}

export interface GeneratorSizingResult {
  lines: ApplianceLoadLine[];
  totalRunningWatts: number;
  maximumAdditionalSurgeWatts: number;
  estimatedPeakStartingWatts: number;
  recommendedRunningWatts: number;
  recommendedSurgeWatts: number;
  recommendedRunningKW: number;
  recommendedSurgeKW: number;
  recommendedKVA: number | null;
  powerFactor: number;
  runningMarginPercent: number;
  surgeMarginPercent: number;
  startupMode: StartupMode;
  peakScenarioLabel: string;
  compatibility: GeneratorCompatibilityResult | null;
  energy: GeneratorEnergyEstimate | null;
  chartPoints: { label: string; value: number }[];
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type GeneratorFieldErrors = {
  form?: string;
  runningMarginPercent?: string;
  surgeMarginPercent?: string;
  powerFactor?: string;
  generatorRunning?: string;
  generatorSurge?: string;
  generatorVoltage?: string;
  hoursPerDay?: string;
  daysPerMonth?: string;
  dutyCyclePercent?: string;
  appliances?: Record<
    string,
    Partial<
      Record<
        | 'name'
        | 'runningPower'
        | 'startingPower'
        | 'quantity'
        | 'customMultiplier'
        | 'startupGroup',
        string
      >
    >
  >;
};

let applianceSeq = 0;

export function createAppliance(
  partial?: Partial<GeneratorApplianceInput>,
): GeneratorApplianceInput {
  applianceSeq += 1;
  return {
    id: `gen-ap-${Date.now()}-${applianceSeq}`,
    name: `Appliance ${applianceSeq}`,
    runningPower: '700',
    runningUnit: 'W',
    startingPower: '1200',
    startingUnit: 'W',
    quantity: '1',
    startingBehavior: 'motor',
    customMultiplier: '2',
    enabled: true,
    startupGroup: 'A',
    ...partial,
  };
}

export function createEmptyInput(): GeneratorWattageInput {
  applianceSeq = 0;
  return {
    appliances: [
      createAppliance({
        name: 'Refrigerator',
        runningPower: '700',
        startingPower: '1200',
        startingBehavior: 'motor',
      }),
      createAppliance({
        name: 'LED TV',
        runningPower: '100',
        startingPower: '100',
        startingBehavior: 'none',
      }),
    ],
    startupMode: 'staggered',
    runningMarginPercent: '20',
    surgeMarginPercent: '20',
    powerFactor: '0.8',
    showAdvanced: false,
    showCompatibility: false,
    showEnergy: false,
    generatorRunning: '',
    generatorSurge: '',
    generatorVoltage: '120',
    generatorRunningUnit: 'W',
    generatorSurgeUnit: 'W',
    hoursPerDay: '4',
    daysPerMonth: '30',
    dutyCyclePercent: '100',
  };
}

export function createBlankInput(): GeneratorWattageInput {
  return {
    ...createEmptyInput(),
    appliances: [],
    runningMarginPercent: '',
    surgeMarginPercent: '',
    powerFactor: '',
    generatorRunning: '',
    generatorSurge: '',
    generatorVoltage: '',
    hoursPerDay: '',
    daysPerMonth: '',
    dutyCyclePercent: '',
  };
}
