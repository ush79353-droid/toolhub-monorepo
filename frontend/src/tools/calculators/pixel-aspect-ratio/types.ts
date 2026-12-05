/**
 * Pixel Aspect Ratio Calculator — frame (display) aspect ratio from pixel W×H.
 * Labels clarify DAR vs PAR (square-pixel PAR = 1:1 for typical digital images).
 */

export type EditedDimension = 'width' | 'height';

export type AspectPresetId =
  | '16-9'
  | '4-3'
  | '1-1'
  | '3-2'
  | '5-4'
  | '21-9'
  | '9-16'
  | '4-5'
  | '2-3'
  | 'custom';

export interface AspectPreset {
  id: AspectPresetId;
  label: string;
  ratioWidth: number;
  ratioHeight: number;
}

/** Preset order matches the product brief (16:9 default). */
export const ASPECT_PRESETS: readonly AspectPreset[] = [
  { id: '16-9', label: '16:9 — Widescreen / HD / FHD', ratioWidth: 16, ratioHeight: 9 },
  { id: '4-3', label: '4:3 — Standard', ratioWidth: 4, ratioHeight: 3 },
  { id: '1-1', label: '1:1 — Square', ratioWidth: 1, ratioHeight: 1 },
  { id: '3-2', label: '3:2 — Photography', ratioWidth: 3, ratioHeight: 2 },
  { id: '5-4', label: '5:4 — Standard display', ratioWidth: 5, ratioHeight: 4 },
  { id: '21-9', label: '21:9 — Ultrawide', ratioWidth: 21, ratioHeight: 9 },
  { id: '9-16', label: '9:16 — Vertical video', ratioWidth: 9, ratioHeight: 16 },
  { id: '4-5', label: '4:5 — Portrait social media', ratioWidth: 4, ratioHeight: 5 },
  { id: '2-3', label: '2:3 — Portrait photography', ratioWidth: 2, ratioHeight: 3 },
  { id: 'custom', label: 'Custom', ratioWidth: 16, ratioHeight: 9 },
];

export const MODEL_NOTE =
  'Frame (display) aspect ratio = pixel width ÷ pixel height (for square pixels / PAR 1:1). Missing side = round(known × ratio component). After rounding, the simplified W:H from integer pixels is shown so slight ratio drift is visible. This is DAR from frame pixels—not a non-square pixel PAR unless noted.';

export const DISCLAIMER =
  'Educational layout helper. Pixel counts are whole numbers; rounded results may differ slightly from the ideal ratio. Not a video encode or display-calibration tool.';

export interface PixelAspectRatioInput {
  presetId: AspectPresetId;
  customRatioWidth: string;
  customRatioHeight: string;
  width: string;
  height: string;
  lastEdited: EditedDimension;
}

export interface PixelAspectRatioResult {
  presetId: AspectPresetId;
  ratioWidth: number;
  ratioHeight: number;
  ratioLabel: string;
  /** Ideal preset/custom label before pixel rounding. */
  selectedRatioLabel: string;
  simplifiedRatioLabel: string;
  decimalRatio: number;
  widthPx: number;
  heightPx: number;
  matchesSelected: boolean;
  wasRounded: boolean;
  formatLabel: string;
  statusLabel: string;
  primaryLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type PixelAspectRatioFieldErrors = {
  form?: string;
  width?: string;
  height?: string;
  customRatioWidth?: string;
  customRatioHeight?: string;
};

export function createEmptyInput(): PixelAspectRatioInput {
  return {
    presetId: '16-9',
    customRatioWidth: '16',
    customRatioHeight: '9',
    width: '',
    height: '',
    lastEdited: 'width',
  };
}

export function createBlankInput(): PixelAspectRatioInput {
  return createEmptyInput();
}

export function getPreset(id: AspectPresetId): AspectPreset {
  return ASPECT_PRESETS.find((p) => p.id === id) ?? ASPECT_PRESETS[0]!;
}
