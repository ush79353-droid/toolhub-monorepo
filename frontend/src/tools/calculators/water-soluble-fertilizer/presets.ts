export interface FertilizerPreset {
  id: string;
  name: string;
  labelN: number | null;
  labelP: number | null;
  labelK: number | null;
  ca: number | null;
  mg: number | null;
  fe: number | null;
  s: number | null;
  mn: number | null;
  zn: number | null;
  cu: number | null;
  mo: number | null;
  b: number | null;
  custom?: boolean;
}

/** Omni fertilizer_presets (NPK labels are oxide form for P/K). */
export const FERTILIZER_PRESETS: readonly FertilizerPreset[] = [
  {
    id: '20-20-20',
    name: '20-20-20',
    labelN: 20,
    labelP: 20,
    labelK: 20,
    ca: null,
    mg: null,
    fe: null,
    s: null,
    mn: null,
    zn: null,
    cu: null,
    mo: null,
    b: null,
  },
  {
    id: 'ammonium-nitrate',
    name: 'Ammonium nitrate (34-0-0)',
    labelN: 34,
    labelP: 0,
    labelK: 0,
    ca: null,
    mg: null,
    fe: null,
    s: null,
    mn: null,
    zn: null,
    cu: null,
    mo: null,
    b: null,
  },
  {
    id: 'calcium-nitrate',
    name: 'Calcium nitrate (15.5-0-0-19Ca)',
    labelN: 15.5,
    labelP: 0,
    labelK: 0,
    ca: 19,
    mg: null,
    fe: null,
    s: null,
    mn: null,
    zn: null,
    cu: null,
    mo: null,
    b: null,
  },
  {
    id: 'magnesium-sulfate',
    name: 'Magnesium sulfate (0-0-0-10Mg-13S)',
    labelN: 0,
    labelP: 0,
    labelK: 0,
    ca: null,
    mg: 10,
    fe: null,
    s: 13,
    mn: null,
    zn: null,
    cu: null,
    mo: null,
    b: null,
  },
  {
    id: 'potassium-nitrate',
    name: 'Potassium nitrate (13-0-44)',
    labelN: 13,
    labelP: 0,
    labelK: 44,
    ca: null,
    mg: null,
    fe: null,
    s: null,
    mn: null,
    zn: null,
    cu: null,
    mo: null,
    b: null,
  },
  {
    id: 'potassium-chloride',
    name: 'Potassium chloride (0-0-60)',
    labelN: 0,
    labelP: 0,
    labelK: 60,
    ca: null,
    mg: null,
    fe: null,
    s: null,
    mn: null,
    zn: null,
    cu: null,
    mo: null,
    b: null,
  },
  {
    id: 'mkp',
    name: 'Monopotassium phosphate (0-52-34)',
    labelN: 0,
    labelP: 52,
    labelK: 34,
    ca: null,
    mg: null,
    fe: null,
    s: null,
    mn: null,
    zn: null,
    cu: null,
    mo: null,
    b: null,
  },
  {
    id: 'custom',
    name: 'Custom',
    labelN: null,
    labelP: null,
    labelK: null,
    ca: null,
    mg: null,
    fe: null,
    s: null,
    mn: null,
    zn: null,
    cu: null,
    mo: null,
    b: null,
    custom: true,
  },
];

export function findPreset(id: string): FertilizerPreset | undefined {
  return FERTILIZER_PRESETS.find((p) => p.id === id);
}

/** Omni: label_P (P₂O₅) = elemental_P × 2.29133490476819 */
export const P2O5_PER_P = 2.29133490476819;
/** Omni: label_K (K₂O) = elemental_K × 1.2045996884775 */
export const K2O_PER_K = 1.2045996884775;

export type DesiredElement =
  | ''
  | 'N'
  | 'P'
  | 'K'
  | 'Ca'
  | 'Mg'
  | 'Fe'
  | 'S'
  | 'Mn'
  | 'Zn'
  | 'Cu'
  | 'Mo'
  | 'B';

export const DESIRED_ELEMENTS: { id: DesiredElement; label: string }[] = [
  { id: '', label: 'Select' },
  { id: 'N', label: 'Nitrogen (N)' },
  { id: 'P', label: 'Phosphorus (P)' },
  { id: 'K', label: 'Potassium (K)' },
  { id: 'Ca', label: 'Calcium (Ca)' },
  { id: 'Mg', label: 'Magnesium (Mg)' },
  { id: 'Fe', label: 'Iron (Fe)' },
  { id: 'S', label: 'Sulphur (S)' },
  { id: 'Mn', label: 'Manganese (Mn)' },
  { id: 'Zn', label: 'Zinc (Zn)' },
  { id: 'Cu', label: 'Copper (Cu)' },
  { id: 'Mo', label: 'Molybdenum (Mo)' },
  { id: 'B', label: 'Boron (B)' },
];
