import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  DEFAULT_PLATFORM,
  type StreamingPlatformId,
} from './platforms';

export type { StreamingPlatformId };
export type TimeUnit = 'hours' | 'days';

export const TIME_UNIT_OPTIONS: readonly {
  value: TimeUnit;
  label: string;
}[] = [
  { value: 'hours', label: 'Hours' },
  { value: 'days', label: 'Days' },
];

export const MODEL_NOTE =
  'Listening time is total listening in one month (hours, or days × 24). Streams ≈ minutes ÷ (226.93 s average track). Royalties = streams × illustrative USD per-stream rate for the selected platform, then converted with stored FX rates. Estimates only—not guaranteed artist pay.';

export const DISCLAIMER =
  'Streaming payouts depend on country, subscription mix, rights ownership, labels, publishers, and distributor deals. This calculator uses illustrative per-stream assumptions and does not guarantee earnings.';

export const GUIDANCE_NOTE =
  'Pick a platform, enter monthly listening time, and review the estimated royalty. Change currency to convert the USD-based estimate with stored exchange rates.';

export interface StreamingRoyaltiesInput {
  platform: StreamingPlatformId;
  listeningTime: string;
  timeUnit: TimeUnit;
  currency: SupportedCurrency;
}

export interface StreamingRoyaltiesResult {
  platform: StreamingPlatformId;
  platformLabel: string;
  listeningHours: number;
  listeningMinutes: number;
  averageSongMinutes: number;
  estimatedStreams: number;
  usdPerStream: number;
  royaltiesUsd: number;
  royaltiesDisplay: number;
  currency: SupportedCurrency;
  royaltiesFormatted: string;
  sourceNote: string;
  modelNote: string;
  disclaimer: string;
  fxApplied: boolean;
  fxNote: string | null;
}

export type StreamingRoyaltiesFieldErrors = {
  form?: string;
  platform?: string;
  listeningTime?: string;
  timeUnit?: string;
  currency?: string;
};

export function createEmptyInput(): StreamingRoyaltiesInput {
  return {
    platform: DEFAULT_PLATFORM,
    listeningTime: '10',
    timeUnit: 'hours',
    currency: 'USD',
  };
}

export function createBlankInput(): StreamingRoyaltiesInput {
  return createEmptyInput();
}
