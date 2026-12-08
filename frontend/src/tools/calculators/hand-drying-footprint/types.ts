export type NeedMode = 'office' | 'individual';

export type DryerSystemId =
  | 'paper_virgin'
  | 'paper_recycled'
  | 'cotton'
  | 'conventional'
  | 'airblade'
  | 'xlerator'
  | 'pants';

export interface HandDryingFootprintInput {
  needMode: NeedMode;
  systemId: DryerSystemId;
  officeStaff: string;
  staffTimes: string;
  customers: string;
  customerTimes: string;
  workdays: string;
  towelsPerDry: string;
  individualWashes: string;
}

export interface HandDryingFootprintResult {
  systemName: string;
  towelsPerDay: number | null;
  towelsPerYear: number | null;
  carbonKgPerYear: number;
  treesToAbsorb: number;
  treesCutPerYear: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HandDryingFootprintFieldErrors = Partial<
  Record<keyof HandDryingFootprintInput | 'form', string>
>;

export const SYSTEMS: {
  id: DryerSystemId;
  name: string;
  /** Omni option / option_office factor (g CO₂e scaling). */
  factor: number;
  kind: 'paper' | 'cotton' | 'dryer' | 'none';
  dryerSeconds?: number;
}[] = [
  { id: 'paper_virgin', name: 'Paper towels (virgin)', factor: 7.3, kind: 'paper' },
  {
    id: 'paper_recycled',
    name: 'Paper towels (recycled)',
    factor: 7.4,
    kind: 'paper',
  },
  { id: 'cotton', name: 'Cotton roll towels', factor: 10.2, kind: 'cotton' },
  {
    id: 'conventional',
    name: 'Conventional heated dryer',
    factor: 17.2,
    kind: 'dryer',
    dryerSeconds: 31,
  },
  {
    id: 'airblade',
    name: 'High-speed hands-in dryer (e.g. airblade)',
    factor: 4.4,
    kind: 'dryer',
    dryerSeconds: 12,
  },
  {
    id: 'xlerator',
    name: 'High-speed hands-under dryer (e.g. XLERATOR)',
    factor: 7.85,
    kind: 'dryer',
    dryerSeconds: 20,
  },
  { id: 'pants', name: 'Drip dry / wiping on pants', factor: 0, kind: 'none' },
];

/** Omni: towels per tree for production impact. */
export const TOWELS_PER_TREE = 25_000;

/** Omni: g CO₂e absorbed per tree-year equivalent. */
export const G_CO2_PER_TREE = 21772.43;

export function createDefaultInput(): HandDryingFootprintInput {
  return {
    needMode: 'office',
    systemId: 'paper_virgin',
    officeStaff: '20',
    staffTimes: '3',
    customers: '50',
    customerTimes: '1',
    workdays: '250',
    towelsPerDry: '2',
    individualWashes: '1000',
  };
}

export function createEmptyInput(): HandDryingFootprintInput {
  return createDefaultInput();
}
