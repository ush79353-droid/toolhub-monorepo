/**
 * Image Ratio Calculator — proportional resize + percentage change.
 */

export type RatioPresetId =
  | '1-1'
  | '4-3'
  | '3-2'
  | '16-9'
  | '9-16'
  | '16-10'
  | '21-9'
  | '2-3'
  | 'custom';

/** Which field last drove the W2/H2/A relationship. */
export type DriveField = 'w2' | 'h2' | 'pct';

export const RATIO_PRESETS: readonly {
  id: RatioPresetId;
  label: string;
  width: number;
  height: number;
}[] = [
  { id: '1-1', label: '1:1 — Square', width: 1, height: 1 },
  { id: '4-3', label: '4:3 — Standard', width: 4, height: 3 },
  { id: '3-2', label: '3:2 — Photography', width: 3, height: 2 },
  { id: '16-9', label: '16:9 — Widescreen', width: 16, height: 9 },
  { id: '9-16', label: '9:16 — Vertical video', width: 9, height: 16 },
  { id: '16-10', label: '16:10 — Display', width: 16, height: 10 },
  { id: '21-9', label: '21:9 — Ultrawide', width: 21, height: 9 },
  { id: '2-3', label: '2:3 — Portrait', width: 2, height: 3 },
  { id: 'custom', label: 'Custom ratio', width: 16, height: 9 },
];

export const MODEL_NOTE =
  'Proportional resize keeps W/H constant: H2 = H1·(W2/W1), W2 = W1·(H2/H1). Percentage A scales both sides: W2 = W1·(1+A/100), H2 = H1·(1+A/100). Ratios simplify via GCD.';

export const DISCLAIMER =
  'Educational sizing aid using pixel dimensions only. Cropping, letterboxing, and format constraints are not applied automatically.';

export const GUIDANCE_NOTE =
  'Pick a ratio (or custom), enter original H1/W1, then drive the resize with new width, new height, or percentage change. Dependent fields update automatically.';

export interface ImageRatioInput {
  presetId: RatioPresetId;
  customRatioW: string;
  customRatioH: string;
  h1: string;
  w1: string;
  h2: string;
  w2: string;
  pct: string;
  drive: DriveField;
}

export interface ImageRatioResult {
  h1: number;
  w1: number;
  h2: number;
  w2: number;
  pct: number;
  pctWidth: number;
  pctHeight: number;
  originalRatioLabel: string;
  originalDecimal: number;
  newRatioLabel: string;
  newDecimal: number;
  presetLabel: string;
  ratioMaintained: boolean;
  drive: DriveField;
  summaryText: string;
  explanation: string;
}

export interface ImageRatioFieldErrors {
  form?: string;
  customRatioW?: string;
  customRatioH?: string;
  h1?: string;
  w1?: string;
  h2?: string;
  w2?: string;
  pct?: string;
}

export function createDefaultInput(): ImageRatioInput {
  return {
    presetId: '16-9',
    customRatioW: '16',
    customRatioH: '9',
    h1: '1080',
    w1: '1920',
    h2: '720',
    w2: '1280',
    pct: '-33.3333333333',
    drive: 'w2',
  };
}

export function createEmptyInput(): ImageRatioInput {
  return createDefaultInput();
}

export function createBlankInput(): ImageRatioInput {
  return {
    presetId: '16-9',
    customRatioW: '16',
    customRatioH: '9',
    h1: '',
    w1: '',
    h2: '',
    w2: '',
    pct: '',
    drive: 'w2',
  };
}
