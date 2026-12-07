/**
 * Blink-free Photo Calculator — Svenson & Barnes / Omni probability model.
 *
 * Individual eyes-open probability: P = 1 − x·t
 *   good light: x = 10/60 s⁻¹, t = 0.25 s → P = 23/24
 *   bad light:  x = 15/60 s⁻¹, t = 0.25 s → P = 15/16
 * Group blink-free: PS = P^N
 * Photos for confidence C: T = ceil( ln(1−C) / ln(1−PS) )
 */

export type LightQuality = 'good' | 'bad';

export const LIGHT_OPTIONS: readonly {
  id: LightQuality;
  label: string;
}[] = [
  { id: 'good', label: 'Good light' },
  {
    id: 'bad',
    label: 'Bad light (less than 1/60 s or too dark)',
  },
];

/** Blink duration used by Svenson & Barnes (seconds). */
export const BLINK_DURATION_SEC = 0.25;

/** Blinks per minute by lighting (photo-aware rates). */
export const BLINKS_PER_MINUTE: Record<LightQuality, number> = {
  good: 10,
  bad: 15,
};

/** Default confidence for “sure you’ll get a good one”. */
export const DEFAULT_CONFIDENCE = 0.99;

export const MODEL_NOTE =
  'Model: P_open = 1 − (blinks/s)×0.25 s; PS = P_open^N; independent blinks. Photos T = ⌈ln(1−C)/ln(1−PS)⌉ with C = 99%. Estimates only.';

export const DISCLAIMER =
  'Educational probability estimate based on Svenson & Barnes assumptions. Real blink rates, shutter timing, and attention vary — results are not a guarantee.';

export const GUIDANCE_NOTE =
  'Enter group size and light quality. Probability is the individual eyes-open chance for one shutter click; the result shows group blink-free odds and shots needed for 99% confidence.';

export interface BlinkFreeInput {
  people: string;
  light: LightQuality;
  /** Individual eyes-open probability (0–1). Synced from light unless edited. */
  probability: string;
  /** When true, changing light still updates probability from defaults. */
  probabilityFollowsLight: boolean;
  chartLower: string;
  chartUpper: string;
  chartOpen: boolean;
}

export interface ChartPoint {
  people: number;
  photosGood: number;
  photosBad: number;
}

export interface BlinkFreeResult {
  people: number;
  light: LightQuality;
  /** Individual eyes-open probability P. */
  pOpen: number;
  /** Individual blink probability during exposure. */
  pBlink: number;
  /** Group blink-free probability PS = P^N. */
  ps: number;
  /** Group failure probability PF = 1 − PS. */
  pf: number;
  confidence: number;
  /** Minimum whole photos for confidence. */
  photosNeeded: number;
  /** P(at least one success) with T photos. */
  atLeastOneSuccess: number;
  chartPoints: ChartPoint[];
  explanationChance: string;
  explanationPhotos: string;
  summaryText: string;
}

export interface BlinkFreeFieldErrors {
  form?: string;
  people?: string;
  probability?: string;
  chartLower?: string;
  chartUpper?: string;
}

export function defaultOpenProbability(light: LightQuality): number {
  const x = BLINKS_PER_MINUTE[light] / 60;
  return 1 - x * BLINK_DURATION_SEC;
}

export function createDefaultInput(): BlinkFreeInput {
  const light: LightQuality = 'good';
  return {
    people: '5',
    light,
    probability: String(defaultOpenProbability(light)),
    probabilityFollowsLight: true,
    chartLower: '1',
    chartUpper: '50',
    chartOpen: true,
  };
}

export function createEmptyInput(): BlinkFreeInput {
  return createDefaultInput();
}

export function createBlankInput(): BlinkFreeInput {
  return {
    people: '',
    light: 'good',
    probability: String(defaultOpenProbability('good')),
    probabilityFollowsLight: true,
    chartLower: '1',
    chartUpper: '50',
    chartOpen: true,
  };
}
