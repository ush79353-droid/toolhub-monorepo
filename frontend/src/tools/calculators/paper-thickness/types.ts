/**
 * Paper Thickness Calculator — stack / sheet / caliper (physical length; No FX).
 */

export type CalcMode =
  | 'sheetThickness'
  | 'stackThickness'
  | 'sheetCount'
  | 'caliperConvert';

export type StackUnit = 'µm' | 'mm' | 'cm' | 'm' | 'in' | 'ft';
export type SheetUnit = 'µm' | 'mm' | 'cm' | 'in' | 'mil';
export type CaliperUnit = 'pt' | 'mil' | 'mm' | 'µm';

export type PaperPresetId =
  | 'custom'
  | 'office'
  | 'copy'
  | 'printer'
  | 'cardstock'
  | 'business-card'
  | 'photo'
  | 'newsprint'
  | 'coated'
  | 'uncoated';

export const MODE_LABELS: Record<CalcMode, string> = {
  sheetThickness: 'Calculate paper thickness',
  stackThickness: 'Calculate stack thickness',
  sheetCount: 'Calculate number of sheets',
  caliperConvert: 'Convert paper caliper',
};

export const STACK_UNIT_LABELS: Record<StackUnit, string> = {
  µm: 'Micrometers (µm)',
  mm: 'Millimeters (mm)',
  cm: 'Centimeters (cm)',
  m: 'Meters (m)',
  in: 'Inches (in)',
  ft: 'Feet (ft)',
};

export const SHEET_UNIT_LABELS: Record<SheetUnit, string> = {
  µm: 'Micrometers (µm)',
  mm: 'Millimeters (mm)',
  cm: 'Centimeters (cm)',
  in: 'Inches (in)',
  mil: 'Mils',
};

export const CALIPER_UNIT_LABELS: Record<CaliperUnit, string> = {
  pt: 'Points (pt)',
  mil: 'Mils',
  mm: 'Millimeters (mm)',
  µm: 'Micrometers (µm)',
};

/** Approximate sheet thickness in mm for educational presets (override freely). */
export const PAPER_PRESETS: Record<
  Exclude<PaperPresetId, 'custom'>,
  { label: string; thicknessMm: number; note: string }
> = {
  office: {
    label: 'Standard office paper',
    thicknessMm: 0.1,
    note: '~80–90 GSM office grades often near 0.1 mm; varies by mill.',
  },
  copy: {
    label: 'Copy paper',
    thicknessMm: 0.1,
    note: 'Typical mid-range copy stock; not a guaranteed spec.',
  },
  printer: {
    label: 'Printer paper',
    thicknessMm: 0.105,
    note: 'Common multipurpose printer paper estimate.',
  },
  cardstock: {
    label: 'Cardstock',
    thicknessMm: 0.3,
    note: 'Heavy cover stock ballpark; grades differ widely.',
  },
  'business-card': {
    label: 'Business card stock',
    thicknessMm: 0.35,
    note: 'Often ~12–16 pt class; confirm with caliper.',
  },
  photo: {
    label: 'Photo paper',
    thicknessMm: 0.25,
    note: 'Coated photo papers vary by finish and weight.',
  },
  newsprint: {
    label: 'Newsprint',
    thicknessMm: 0.07,
    note: 'Lightweight newsprint estimate.',
  },
  coated: {
    label: 'Coated paper',
    thicknessMm: 0.12,
    note: 'Coating adds bulk; density differs from uncoated.',
  },
  uncoated: {
    label: 'Uncoated paper',
    thicknessMm: 0.11,
    note: 'Uncoated text stock estimate.',
  },
};

export interface PaperThicknessInput {
  mode: CalcMode;
  stackValue: string;
  stackUnit: StackUnit;
  sheets: string;
  sheetValue: string;
  sheetUnit: SheetUnit;
  caliperValue: string;
  caliperUnit: CaliperUnit;
  preset: PaperPresetId;
  showGsm: boolean;
  gsm: string;
  density: string;
  showReam: boolean;
  reams: string;
  sheetsPerReam: string;
  reamSheetMm: string;
}

export interface PaperThicknessResult {
  mode: CalcMode;
  stackMm: number | null;
  sheets: number | null;
  sheetMm: number | null;
  caliperPt: number | null;
  sheetCountExact: number | null;
  sheetCountWhole: number | null;
  sheetCountIsEstimate: boolean;
  equivalents: {
    µm: number;
    mm: number;
    cm: number;
    in: number;
    mil: number;
    pt: number;
  } | null;
  stackEquivalents: {
    mm: number;
    cm: number;
    in: number;
    ft: number;
  } | null;
  gsmEstimateMm: number | null;
  ream: {
    totalSheets: number;
    stackMm: number;
  } | null;
  consistencyOk: boolean | null;
  consistencyMessage: string | null;
  explanation: string;
}

export type PaperThicknessFieldErrors = Partial<
  Record<string, string> & { form?: string }
>;

export function createEmptyInput(): PaperThicknessInput {
  return {
    mode: 'sheetThickness',
    stackValue: '5',
    stackUnit: 'cm',
    sheets: '500',
    sheetValue: '0.1',
    sheetUnit: 'mm',
    caliperValue: '4',
    caliperUnit: 'pt',
    preset: 'custom',
    showGsm: false,
    gsm: '80',
    density: '0.8',
    showReam: false,
    reams: '2',
    sheetsPerReam: '500',
    reamSheetMm: '0.1',
  };
}

export function createBlankInput(): PaperThicknessInput {
  return {
    ...createEmptyInput(),
    stackValue: '',
    sheets: '',
    sheetValue: '',
    caliperValue: '',
    showGsm: false,
    showReam: false,
  };
}

export const EXAMPLE_PRESETS = [
  {
    id: 'ex1',
    label: '500 sheets · 5 cm',
    patch: {
      mode: 'sheetThickness' as const,
      stackValue: '5',
      stackUnit: 'cm' as const,
      sheets: '500',
    },
  },
  {
    id: 'ex2',
    label: '250 × 0.12 mm',
    patch: {
      mode: 'stackThickness' as const,
      sheets: '250',
      sheetValue: '0.12',
      sheetUnit: 'mm' as const,
    },
  },
  {
    id: 'ex3',
    label: '1000 × 0.08 mm',
    patch: {
      mode: 'stackThickness' as const,
      sheets: '1000',
      sheetValue: '0.08',
      sheetUnit: 'mm' as const,
    },
  },
  {
    id: 'ex4',
    label: '4 pt caliper',
    patch: {
      mode: 'caliperConvert' as const,
      caliperValue: '4',
      caliperUnit: 'pt' as const,
    },
  },
  {
    id: 'ex5',
    label: '80 GSM @ 0.8',
    patch: {
      mode: 'sheetThickness' as const,
      showGsm: true,
      gsm: '80',
      density: '0.8',
    },
  },
] as const;
