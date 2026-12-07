/**
 * Uncompressed PCM audio size engine (pure — no React / HTTP / Mongo).
 *
 * bits = bitDepth × sampleRateHz × durationSec × channels
 * bytes = bits / 8
 * bitRate = bitDepth × sampleRateHz × channels
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  bitDepthBits,
  type BitDepthOption,
  type DurationUnit,
  type UnitSystem,
  type AudioFileSizeResult,
} from './types';

export function durationToSeconds(
  value: number,
  unit: DurationUnit
): number {
  switch (unit) {
    case 'seconds':
      return value;
    case 'minutes':
      return value * 60;
    case 'hours':
      return value * 3600;
  }
}

export function pcmBitRateBps(
  bitDepth: number,
  sampleRateHz: number,
  channels: number
): number {
  return bitDepth * sampleRateHz * channels;
}

export function pcmTotalBits(
  bitDepth: number,
  sampleRateHz: number,
  durationSeconds: number,
  channels: number
): number {
  return bitDepth * sampleRateHz * durationSeconds * channels;
}

export function pcmTotalBytes(totalBits: number): number {
  return totalBits / 8;
}

function trimNum(n: number, maxDecimals: number): string {
  if (!Number.isFinite(n)) return '—';
  const fixed = n.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '');
}

export function formatBitRate(bps: number): string {
  if (!Number.isFinite(bps) || bps < 0) return '—';
  // Prefer kbps for typical PCM audio rates (e.g. CD = 1,411.2 kbps).
  if (bps >= 10_000_000) {
    return `${trimNum(bps / 1_000_000, 4)} Mbps`;
  }
  if (bps >= 1_000) {
    return `${trimNum(bps / 1_000, 4)} kbps`;
  }
  return `${trimNum(bps, 2)} bps`;
}

/** Pick a readable decimal or binary size label from raw bytes. */
export function formatFileSize(bytes: number, system: UnitSystem): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';

  if (system === 'binary') {
    const units = [
      { div: 1024 ** 4, suffix: 'TiB' },
      { div: 1024 ** 3, suffix: 'GiB' },
      { div: 1024 ** 2, suffix: 'MiB' },
      { div: 1024, suffix: 'KiB' },
    ] as const;
    for (const u of units) {
      if (bytes >= u.div) {
        return `${trimNum(bytes / u.div, 4)} ${u.suffix}`;
      }
    }
    return `${trimNum(bytes, 2)} B`;
  }

  const units = [
    { div: 1e12, suffix: 'TB' },
    { div: 1e9, suffix: 'GB' },
    { div: 1e6, suffix: 'MB' },
    { div: 1e3, suffix: 'KB' },
  ] as const;
  for (const u of units) {
    if (bytes >= u.div) {
      return `${trimNum(bytes / u.div, 4)} ${u.suffix}`;
    }
  }
  return `${trimNum(bytes, 2)} B`;
}

export function calculatePcmAudioSize(opts: {
  bitDepthOption: BitDepthOption;
  sampleRateHz: number;
  durationSeconds: number;
  channels: number;
  unitSystem: UnitSystem;
}): AudioFileSizeResult {
  const bitDepth = bitDepthBits(opts.bitDepthOption);
  const { sampleRateHz, durationSeconds, channels, unitSystem } = opts;

  const bitRateBps = pcmBitRateBps(bitDepth, sampleRateHz, channels);
  const totalBits = pcmTotalBits(
    bitDepth,
    sampleRateHz,
    durationSeconds,
    channels
  );
  const totalBytes = pcmTotalBytes(totalBits);

  const bitRateLabel = formatBitRate(bitRateBps);
  const fileSizeLabel = formatFileSize(totalBytes, unitSystem);
  const unitSystemLabel =
    unitSystem === 'decimal'
      ? 'Decimal (SI: 1 KB = 1,000 B)'
      : 'Binary (IEC: 1 KiB = 1,024 B)';

  const breakdown = [
    {
      label: 'Bit depth',
      value:
        opts.bitDepthOption === '32float'
          ? '32-bit float (32 bits/sample)'
          : `${bitDepth}-bit`,
    },
    {
      label: 'Sample rate',
      value: `${trimNum(sampleRateHz / 1000, 3)} kHz (${trimNum(sampleRateHz, 0)} Hz)`,
    },
    {
      label: 'Duration',
      value: `${trimNum(durationSeconds, 6)} s`,
    },
    { label: 'Channels', value: String(channels) },
    { label: 'Total bits', value: trimNum(totalBits, 0) },
    { label: 'Total bytes', value: trimNum(totalBytes, 0) },
  ] as const;

  return {
    bitDepthBits: bitDepth,
    sampleRateHz,
    durationSeconds,
    channels,
    bitRateBps,
    totalBits,
    totalBytes,
    bitRateLabel,
    fileSizeLabel,
    unitSystemLabel,
    breakdown,
    summaryText: [
      'Audio File Size Calculator',
      `Bit rate: ${bitRateLabel}`,
      `File size: ${fileSizeLabel}`,
      `Units: ${unitSystemLabel}`,
      '',
      ...breakdown.map((b) => `${b.label}: ${b.value}`),
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: AudioFileSizeResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
