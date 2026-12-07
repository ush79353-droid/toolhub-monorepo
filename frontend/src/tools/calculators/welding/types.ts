export type WeldType =
  | 'transverse_single'
  | 'transverse_double'
  | 'longitudinal_double'
  | 'butt_single'
  | 'butt_double';

export const WELD_TYPE_OPTIONS: readonly {
  value: WeldType;
  label: string;
}[] = [
  { value: 'transverse_single', label: 'Transverse weld (single)' },
  { value: 'transverse_double', label: 'Transverse weld (double)' },
  { value: 'longitudinal_double', label: 'Longitudinal weld (double)' },
  { value: 'butt_single', label: 'Butt weld (single)' },
  { value: 'butt_double', label: 'Butt weld (double)' },
];

export type WeldingField = 'lengthMm' | 'sizeMm' | 'tensileMpa' | 'strengthN';

export interface WeldingInput {
  weldType: WeldType;
  lengthMm: string;
  sizeMm: string;
  /** Second throat for double butt (defaults to size). */
  size2Mm: string;
  tensileMpa: string;
  shearMpa: string;
  strengthN: string;
  lastEdited: WeldingField;
}

export type WeldingFieldErrors = Partial<
  Record<WeldingField | 'shearMpa' | 'size2Mm' | 'form', string>
>;

export function createDefaultInput(): WeldingInput {
  return {
    weldType: 'transverse_single',
    lengthMm: '',
    sizeMm: '',
    size2Mm: '',
    tensileMpa: '',
    shearMpa: '',
    strengthN: '',
    lastEdited: 'lengthMm',
  };
}

export function createEmptyInput(): WeldingInput {
  return createDefaultInput();
}

export function inputsEqual(a: WeldingInput, b: WeldingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
