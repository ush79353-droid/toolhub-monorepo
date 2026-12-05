/**
 * Illustrative per-stream payout assumptions (USD).
 * Not official platform rates. Actual artist receipts vary by country,
 * subscription mix, rights splits, and contracts.
 */
export type StreamingPlatformId =
  | 'spotify'
  | 'apple-music'
  | 'tidal'
  | 'youtube-music'
  | 'amazon-music'
  | 'deezer';

export interface PlatformConfig {
  id: StreamingPlatformId;
  label: string;
  /** Estimated USD revenue per stream (illustrative mid-range). */
  usdPerStream: number;
  sourceNote: string;
}

export const PLATFORMS: Record<StreamingPlatformId, PlatformConfig> = {
  spotify: {
    id: 'spotify',
    label: 'Spotify',
    usdPerStream: 0.0038,
    sourceNote: 'Illustrative mid-range estimate often cited for Spotify (~$0.003–$0.005).',
  },
  'apple-music': {
    id: 'apple-music',
    label: 'Apple Music',
    usdPerStream: 0.01,
    sourceNote: 'Illustrative estimate often cited near ~$0.01 per stream.',
  },
  tidal: {
    id: 'tidal',
    label: 'TIDAL',
    usdPerStream: 0.0125,
    sourceNote: 'Illustrative estimate often cited near ~$0.012–$0.013 per stream.',
  },
  'youtube-music': {
    id: 'youtube-music',
    label: 'YouTube Music',
    usdPerStream: 0.002,
    sourceNote: 'Illustrative estimate; ad-supported and Premium mixes vary widely.',
  },
  'amazon-music': {
    id: 'amazon-music',
    label: 'Amazon Music',
    usdPerStream: 0.004,
    sourceNote: 'Illustrative mid-range estimate for Amazon Music streams.',
  },
  deezer: {
    id: 'deezer',
    label: 'Deezer',
    usdPerStream: 0.0064,
    sourceNote: 'Illustrative estimate often cited near ~$0.006 per stream.',
  },
};

export const PLATFORM_OPTIONS = Object.values(PLATFORMS);

export const DEFAULT_PLATFORM: StreamingPlatformId = 'spotify';

/** Average song duration from reference research (seconds). */
export const AVERAGE_SONG_SECONDS = 226.93;

export const DAYS_PER_MONTH = 30;

export function getStreamingServiceRate(
  id: StreamingPlatformId
): PlatformConfig {
  const p = PLATFORMS[id];
  if (!p) throw new Error(`Unknown platform: ${id}`);
  return p;
}
