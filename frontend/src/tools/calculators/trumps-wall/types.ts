export interface TrumpsWallInput {
  lengthMi: string;
  heightFt: string;
  showDetails: boolean;
  assemblyPerElementUsd: string;
  projectLifetimeYears: string;
  guardsPerMile: string;
  concretePricePerYd3: string;
  avgDistanceMi: string;
  freightPricePerMi: string;
  maintenanceRatePercent: string;
}

export type TrumpsWallFieldErrors = Partial<
  Record<
    | 'lengthMi'
    | 'heightFt'
    | 'assemblyPerElementUsd'
    | 'projectLifetimeYears'
    | 'guardsPerMile'
    | 'concretePricePerYd3'
    | 'avgDistanceMi'
    | 'freightPricePerMi'
    | 'maintenanceRatePercent'
    | 'form',
    string
  >
>;

export function createDefaultInput(): TrumpsWallInput {
  return {
    lengthMi: '1950',
    heightFt: '40',
    showDetails: false,
    assemblyPerElementUsd: '284.625',
    projectLifetimeYears: '10',
    guardsPerMile: '0',
    concretePricePerYd3: '350',
    avgDistanceMi: '150',
    freightPricePerMi: '4',
    maintenanceRatePercent: '15',
  };
}

export function createEmptyInput(): TrumpsWallInput {
  return {
    lengthMi: '',
    heightFt: '',
    showDetails: false,
    assemblyPerElementUsd: '',
    projectLifetimeYears: '',
    guardsPerMile: '',
    concretePricePerYd3: '',
    avgDistanceMi: '',
    freightPricePerMi: '',
    maintenanceRatePercent: '',
  };
}

export function inputsEqual(a: TrumpsWallInput, b: TrumpsWallInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
