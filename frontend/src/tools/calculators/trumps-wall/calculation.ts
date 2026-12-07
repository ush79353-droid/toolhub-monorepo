/**
 * Trump's Wall cost model (Omni construction/trump — historical illustrative).
 * T-panel volume (ft): L×(H+3)×1 + L×16×0.552083…; mfg $350/yd³;
 * transport freights = weight/(20 ton) at 150 mi × $4/mi; density 4200 lb/yd³;
 * maintenance 15%/yr of construction; guards $149,369/guard/yr.
 * Source: https://www.omnicalculator.com/construction/trump
 */

export const SOURCE_NOTE =
  'Omni Trump’s Wall (historical illustrative): precast T-panels @ $350/yd³, 150 mi×$4/mi freights, 15%/yr maintenance.';

export const DISCLAIMER =
  'Historical illustrative estimate from Omni’s research model — not current verified project pricing.';

/** Panel geometry defaults (feet) calibrated to Omni total concrete for 1950 mi × 40 ft. */
export const PANEL_LENGTH_FT = 5;
export const BURIED_DEPTH_FT = 3;
export const PANEL_WIDTH_FT = 1;
export const FOUNDATION_WIDTH_FT = 16;
/** Footing thickness (ft) so panel volume matches Omni 9.598765… yd³ at H=40. */
export const FOUNDATION_THICKNESS_FT = 44.1666666667 / (PANEL_LENGTH_FT * FOUNDATION_WIDTH_FT);

export const CONCRETE_PRICE_PER_YD3 = 350;
export const DENSITY_LB_PER_YD3 = 4200;
export const FREIGHT_CAPACITY_LB = 40_000; // 20 US ton
export const AVG_DISTANCE_MI = 150;
export const FREIGHT_PRICE_PER_MI = 4;
export const DEFAULT_ASSEMBLY_PER_ELEMENT = 285;
export const GUARD_ANNUAL_USD = 149_369;
export const MAINTENANCE_RATE = 0.15;

/** USD per comparison unit (from Omni article counts ÷ default total ≈ $21.873B). */
export const ALT_UNIT_USD = {
  mealsHomeless: 3.124773578,
  schoolsAngola: 164_462.5184,
  cleanWaterPerson: 50.0535818,
  hivPatients: 364_556.91745,
  kidsAfricaSchool: 662.830759,
  collegeTuition: 87_493.660188,
  kidsRaisedUs: 169_561.35695,
  peopleInsuredUs: 4_653.917031,
  treesPlanted: 106.181626,
  chromebooks: 280.428398,
  hospitalBedsUs: 1_508_511.3826,
  hospitalBedsIndia: 29_963.582257,
  summerOlympics: 5_208_194_058.8,
  veteransCared: 7_811.933945,
  waffleIrons: 75.16637473,
  marsRovers: 2_430_379_449.7,
  legoBricks: 0.0036385,
} as const;

export interface TrumpsWallResult {
  lengthMi: number;
  heightFt: number;
  panelVolumeYd3: number;
  panelCount: number;
  totalConcreteYd3: number;
  manufacturingCostUsd: number;
  freights: number;
  transportationCostUsd: number;
  assemblyPerElementUsd: number;
  totalAssemblyCostUsd: number;
  constructionCostUsd: number;
  guards: number;
  totalGuardsCostUsd: number;
  totalMaintenanceCostUsd: number;
  totalProjectCostUsd: number;
  alternatives: Record<keyof typeof ALT_UNIT_USD, number>;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function panelVolumeYd3(heightFt: number): number {
  const ft3 =
    PANEL_LENGTH_FT * (heightFt + BURIED_DEPTH_FT) * PANEL_WIDTH_FT +
    PANEL_LENGTH_FT * FOUNDATION_WIDTH_FT * FOUNDATION_THICKNESS_FT;
  return ft3 / 27;
}

export function calculateTrumpsWall(input: {
  lengthMi: number;
  heightFt: number;
  assemblyPerElementUsd?: number;
  projectLifetimeYears: number;
  guardsPerMile: number;
  concretePricePerYd3?: number;
  avgDistanceMi?: number;
  freightPricePerMi?: number;
  maintenanceRate?: number;
}): TrumpsWallResult {
  const {
    lengthMi,
    heightFt,
    projectLifetimeYears,
    guardsPerMile,
  } = input;
  if (!(lengthMi > 0)) throw new Error('Length must be positive.');
  if (!(heightFt > 0)) throw new Error('Height must be positive.');
  if (!(projectLifetimeYears > 0)) throw new Error('Lifetime must be positive.');
  if (guardsPerMile < 0) throw new Error('Guards placement cannot be negative.');

  const assemblyPerElementUsd =
    input.assemblyPerElementUsd ?? DEFAULT_ASSEMBLY_PER_ELEMENT;
  const concretePrice = input.concretePricePerYd3 ?? CONCRETE_PRICE_PER_YD3;
  const avgDistance = input.avgDistanceMi ?? AVG_DISTANCE_MI;
  const freightPrice = input.freightPricePerMi ?? FREIGHT_PRICE_PER_MI;
  const maintRate = input.maintenanceRate ?? MAINTENANCE_RATE;

  if (!(assemblyPerElementUsd >= 0)) throw new Error('Assembly cost invalid.');
  if (!(concretePrice > 0)) throw new Error('Concrete price must be positive.');

  const lengthFt = lengthMi * 5280;
  const panelCount = lengthFt / PANEL_LENGTH_FT;
  const volPanel = panelVolumeYd3(heightFt);
  const totalConcreteYd3 = volPanel * panelCount;
  const manufacturingCostUsd = totalConcreteYd3 * concretePrice;

  const totalWeightLb = totalConcreteYd3 * DENSITY_LB_PER_YD3;
  const freights = totalWeightLb / FREIGHT_CAPACITY_LB;
  const transportationCostUsd = freights * avgDistance * freightPrice;

  const totalAssemblyCostUsd = panelCount * assemblyPerElementUsd;
  const constructionCostUsd =
    manufacturingCostUsd + transportationCostUsd + totalAssemblyCostUsd;

  const guards = guardsPerMile * lengthMi;
  const totalGuardsCostUsd = guards * GUARD_ANNUAL_USD * projectLifetimeYears;
  const totalMaintenanceCostUsd =
    constructionCostUsd * maintRate * projectLifetimeYears;

  const totalProjectCostUsd =
    constructionCostUsd + totalGuardsCostUsd + totalMaintenanceCostUsd;

  const alternatives = {} as Record<keyof typeof ALT_UNIT_USD, number>;
  for (const key of Object.keys(ALT_UNIT_USD) as (keyof typeof ALT_UNIT_USD)[]) {
    alternatives[key] = totalProjectCostUsd / ALT_UNIT_USD[key];
  }

  return {
    lengthMi: round(lengthMi, 6),
    heightFt: round(heightFt, 6),
    panelVolumeYd3: round(volPanel, 6),
    panelCount: round(panelCount, 6),
    totalConcreteYd3: round(totalConcreteYd3, 0),
    manufacturingCostUsd: round(manufacturingCostUsd, 0),
    freights: round(freights, 0),
    transportationCostUsd: round(transportationCostUsd, 0),
    assemblyPerElementUsd: round(assemblyPerElementUsd, 2),
    totalAssemblyCostUsd: round(totalAssemblyCostUsd, 0),
    constructionCostUsd: round(constructionCostUsd, 0),
    guards: round(guards, 4),
    totalGuardsCostUsd: round(totalGuardsCostUsd, 0),
    totalMaintenanceCostUsd: round(totalMaintenanceCostUsd, 0),
    totalProjectCostUsd: round(totalProjectCostUsd, 0),
    alternatives,
    interpretation: `≈ $${round(totalProjectCostUsd, 0).toLocaleString('en-US')} total (illustrative).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
