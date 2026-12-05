/** Standard pallet footprints (length × width in mm). */

export type PalletPresetId =
  | 'na-1200-1000'
  | 'euro-1200-800'
  | 'square-1200-1200'
  | 'au-1165-1165'
  | 'asia-1100-1100'
  | 'custom';

export interface PalletPreset {
  id: PalletPresetId;
  label: string;
  lengthMm: number | null;
  widthMm: number | null;
  region: string;
}

export const PALLET_PRESETS: readonly PalletPreset[] = [
  {
    id: 'na-1200-1000',
    label: '1200 × 1000 mm (48 × 40 in) — North America / industrial',
    lengthMm: 1200,
    widthMm: 1000,
    region: 'North America / industrial',
  },
  {
    id: 'euro-1200-800',
    label: '1200 × 800 mm — Euro pallet',
    lengthMm: 1200,
    widthMm: 800,
    region: 'Europe',
  },
  {
    id: 'square-1200-1200',
    label: '1200 × 1200 mm — Square pallet',
    lengthMm: 1200,
    widthMm: 1200,
    region: 'Industrial applications',
  },
  {
    id: 'au-1165-1165',
    label: '1165 × 1165 mm — Australian pallet',
    lengthMm: 1165,
    widthMm: 1165,
    region: 'Australia',
  },
  {
    id: 'asia-1100-1100',
    label: '1100 × 1100 mm — Asian pallet',
    lengthMm: 1100,
    widthMm: 1100,
    region: 'Asia',
  },
  {
    id: 'custom',
    label: 'Custom dimensions',
    lengthMm: null,
    widthMm: null,
    region: 'Custom',
  },
];

export function presetById(id: PalletPresetId): PalletPreset {
  return PALLET_PRESETS.find((p) => p.id === id) ?? PALLET_PRESETS[0]!;
}
