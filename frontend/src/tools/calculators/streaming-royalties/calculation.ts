import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { roundMoneyAmount } from '@/tools/shared/convert-currency';
import {
  AVERAGE_SONG_SECONDS,
  getStreamingServiceRate,
  type StreamingPlatformId,
} from './platforms';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type StreamingRoyaltiesResult,
  type TimeUnit,
} from './types';

export function convertListeningTimeToHours(
  value: number,
  unit: TimeUnit
): number {
  if (!(value >= 0) || !Number.isFinite(value)) {
    throw new Error('Listening time must be a non-negative finite number.');
  }
  return unit === 'days' ? value * 24 : value;
}

export function calculateListeningMinutes(hours: number): number {
  return hours * 60;
}

export function averageSongMinutes(): number {
  return AVERAGE_SONG_SECONDS / 60;
}

export function calculateEstimatedStreams(listeningMinutes: number): number {
  const d = averageSongMinutes();
  if (!(d > 0)) throw new Error('Invalid average song duration.');
  return listeningMinutes / d;
}

export function calculateEstimatedRoyaltiesUsd(
  streams: number,
  usdPerStream: number
): number {
  return streams * usdPerStream;
}

export function generateStreamingRoyaltiesResult(params: {
  platform: StreamingPlatformId;
  listeningValue: number;
  timeUnit: TimeUnit;
  currency: SupportedCurrency;
  rates: Record<string, number> | null;
}): StreamingRoyaltiesResult {
  const platform = getStreamingServiceRate(params.platform);
  const listeningHours = convertListeningTimeToHours(
    params.listeningValue,
    params.timeUnit
  );
  const listeningMinutes = calculateListeningMinutes(listeningHours);
  const songMin = averageSongMinutes();
  const estimatedStreams = calculateEstimatedStreams(listeningMinutes);
  const royaltiesUsd = calculateEstimatedRoyaltiesUsd(
    estimatedStreams,
    platform.usdPerStream
  );

  let royaltiesDisplay = royaltiesUsd;
  let fxApplied = false;
  let fxNote: string | null = null;

  if (params.currency !== 'USD') {
    if (params.rates) {
      const converted = convertCurrency({
        amount: royaltiesUsd,
        from: 'USD',
        to: params.currency,
        rates: params.rates,
      });
      if (converted.ok) {
        royaltiesDisplay = converted.amount;
        fxApplied = true;
      } else {
        fxNote =
          'Currency conversion unavailable for the selected currency; showing USD equivalent label may be inaccurate—switch back to USD or wait for rates.';
        royaltiesDisplay = royaltiesUsd;
      }
    } else {
      fxNote =
        'Stored exchange rates unavailable. Estimate kept in USD terms until rates load.';
      royaltiesDisplay = royaltiesUsd;
    }
  }

  const rounded =
    roundMoneyAmount(royaltiesDisplay, params.currency) ?? royaltiesDisplay;

  return {
    platform: platform.id,
    platformLabel: platform.label,
    listeningHours,
    listeningMinutes,
    averageSongMinutes: songMin,
    estimatedStreams,
    usdPerStream: platform.usdPerStream,
    royaltiesUsd,
    royaltiesDisplay: rounded,
    currency: params.currency,
    royaltiesFormatted: formatCurrencyValue(rounded, params.currency),
    sourceNote: platform.sourceNote,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    fxApplied,
    fxNote,
  };
}

export function formatResultSummary(
  result: StreamingRoyaltiesResult,
  pageUrl: string
): string {
  return [
    "Streaming Services' Royalties Calculator",
    `Platform: ${result.platformLabel}`,
    `Monthly listening: ${result.listeningHours} hours`,
    `Est. streams: ${result.estimatedStreams.toFixed(2)}`,
    `Est. royalties: ${result.royaltiesFormatted} / month`,
    `USD/stream assumption: $${result.usdPerStream}`,
    result.sourceNote,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
