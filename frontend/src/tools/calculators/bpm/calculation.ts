/**
 * Pure BPM / tap-tempo / note-duration engine (no React / HTTP / Mongo).
 */

import {
  BEAT_UNITS,
  BEAT_UNIT_WHOLE_FRACTION,
  DISCLAIMER,
  MODEL_NOTE,
  NOTE_LABELS,
  NOTE_WHOLE_FRACTION,
  TAP_HISTORY_LIMIT,
  TAP_MAX_INTERVAL_MS,
  TAP_MIN_INTERVAL_MS,
  TIME_SIGNATURES,
  createEmptyTapState,
  type BeatUnitId,
  type BpmResult,
  type NoteDurationRow,
  type NoteValueId,
  type TapTempoState,
  type TimeSignatureId,
} from './types';

export function trimNum(n: number, maxDecimals: number): string {
  if (!Number.isFinite(n)) return '—';
  const fixed = n.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '');
}

export function formatSeconds(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '—';
  if (seconds >= 10) return `${trimNum(seconds, 3)} s`;
  if (seconds >= 1) return `${trimNum(seconds, 4)} s`;
  return `${trimNum(seconds, 5)} s`;
}

export function formatMs(ms: number): string {
  if (!Number.isFinite(ms) || ms < 0) return '—';
  if (ms >= 100) return `${trimNum(ms, 2)} ms`;
  if (ms >= 10) return `${trimNum(ms, 3)} ms`;
  return `${trimNum(ms, 4)} ms`;
}

/** Beat duration for the selected beat unit. */
export function beatDurationSeconds(bpm: number): number {
  return 60 / bpm;
}

export function beatDurationMs(bpm: number): number {
  return 60_000 / bpm;
}

/** BPM from average interval in milliseconds. */
export function bpmFromIntervalMs(intervalMs: number): number {
  return 60_000 / intervalMs;
}

/** Manual count: BPM = (beats / seconds) × 60 */
export function bpmFromBeatCount(beats: number, seconds: number): number {
  return (beats / seconds) * 60;
}

export function parseTimeSignature(id: TimeSignatureId): {
  numerator: number;
  denominator: number;
} {
  const row = TIME_SIGNATURES.find((t) => t.id === id);
  if (!row) return { numerator: 4, denominator: 4 };
  return { numerator: row.numerator, denominator: row.denominator };
}

/**
 * Bar duration in seconds for N/D when BPM counts the given beat unit.
 * barSec = (N / D) / beatUnitWholeFraction × (60 / BPM)
 */
export function barDurationSeconds(
  bpm: number,
  timeSignature: TimeSignatureId,
  beatUnit: BeatUnitId
): number {
  const { numerator, denominator } = parseTimeSignature(timeSignature);
  const unitFrac = BEAT_UNIT_WHOLE_FRACTION[beatUnit];
  return (numerator / denominator / unitFrac) * (60 / bpm);
}

/**
 * Duration of a written note value given BPM counted in beatUnit.
 * noteSec = (noteWholeFrac / beatUnitWholeFrac) × (60 / BPM)
 */
export function noteDurationSeconds(
  bpm: number,
  note: NoteValueId,
  beatUnit: BeatUnitId
): number {
  const noteFrac = NOTE_WHOLE_FRACTION[note];
  const unitFrac = BEAT_UNIT_WHOLE_FRACTION[beatUnit];
  return (noteFrac / unitFrac) * (60 / bpm);
}

export function buildNoteRows(
  bpm: number,
  beatUnit: BeatUnitId
): NoteDurationRow[] {
  return NOTE_LABELS.map((n) => {
    const seconds = noteDurationSeconds(bpm, n.id, beatUnit);
    const milliseconds = seconds * 1000;
    return {
      id: n.id,
      label: n.label,
      seconds,
      milliseconds,
      secondsLabel: formatSeconds(seconds),
      msLabel: formatMs(milliseconds),
    };
  });
}

/**
 * Approximate Italian tempo words. Ranges overlap in tradition;
 * first matching band from this ordered list wins.
 */
export function classifyTempo(bpm: number): string {
  if (!Number.isFinite(bpm) || bpm <= 0) return '—';
  if (bpm < 24) return 'Larghissimo (approx.)';
  if (bpm < 45) return 'Grave (approx.)';
  if (bpm < 60) return 'Largo (approx.)';
  if (bpm < 66) return 'Larghetto (approx.)';
  if (bpm < 76) return 'Adagio (approx.)';
  if (bpm < 108) return 'Andante (approx.)';
  if (bpm < 120) return 'Moderato (approx.)';
  if (bpm < 156) return 'Allegro (approx.)';
  if (bpm < 176) return 'Vivace (approx.)';
  if (bpm <= 200) return 'Presto (approx.)';
  return 'Prestissimo (approx.)';
}

export function calculateBpmResult(args: {
  bpm: number;
  timeSignature: TimeSignatureId;
  beatUnit: BeatUnitId;
}): BpmResult {
  const { bpm, timeSignature, beatUnit } = args;
  const beatSec = beatDurationSeconds(bpm);
  const beatMs = beatDurationMs(bpm);
  const barSec = barDurationSeconds(bpm, timeSignature, beatUnit);
  const barMs = barSec * 1000;
  const notes = buildNoteRows(bpm, beatUnit);
  const beatUnitLabel =
    BEAT_UNITS.find((b) => b.id === beatUnit)?.label ?? beatUnit;
  const tempoLabel = classifyTempo(bpm);

  const summaryText = [
    `BPM: ${trimNum(bpm, 4)} (${beatUnitLabel})`,
    `Time signature: ${timeSignature}`,
    `Beat: ${formatMs(beatMs)} (${formatSeconds(beatSec)})`,
    `Bar: ${formatMs(barMs)} (${formatSeconds(barSec)})`,
    `Tempo: ${tempoLabel}`,
    ...notes.map((n) => `${n.label}: ${n.msLabel}`),
  ].join('\n');

  return {
    bpm,
    beatUnit,
    beatUnitLabel,
    timeSignature,
    beatDurationSeconds: beatSec,
    beatDurationMs: beatMs,
    barDurationSeconds: barSec,
    barDurationMs: barMs,
    tempoLabel,
    notes,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(result: BpmResult, pageUrl: string): string {
  return `${result.summaryText}\n${pageUrl}`;
}

/** Derive valid intervals from monotonic tap timestamps (ms). */
export function intervalsFromTimestamps(
  timestampsMs: readonly number[]
): number[] {
  const out: number[] = [];
  for (let i = 1; i < timestampsMs.length; i++) {
    const dt = timestampsMs[i]! - timestampsMs[i - 1]!;
    if (dt >= TAP_MIN_INTERVAL_MS && dt <= TAP_MAX_INTERVAL_MS) {
      out.push(dt);
    }
  }
  return out;
}

export function average(nums: readonly number[]): number | null {
  if (nums.length === 0) return null;
  let sum = 0;
  for (const n of nums) sum += n;
  return sum / nums.length;
}

export function computeTapState(
  timestampsMs: readonly number[]
): TapTempoState {
  const limited =
    timestampsMs.length > TAP_HISTORY_LIMIT
      ? timestampsMs.slice(-TAP_HISTORY_LIMIT)
      : [...timestampsMs];
  const intervals = intervalsFromTimestamps(limited);
  const avg = average(intervals);
  const last =
    intervals.length > 0 ? intervals[intervals.length - 1]! : null;
  return {
    timestampsMs: limited,
    tapCount: limited.length,
    averageIntervalMs: avg,
    lastIntervalMs: last,
    bpm: avg != null && avg > 0 ? bpmFromIntervalMs(avg) : null,
  };
}

/** Append one tap at `nowMs` (performance.now() / Date.now()). */
export function registerTap(
  prev: TapTempoState,
  nowMs: number
): TapTempoState {
  const lastTs =
    prev.timestampsMs.length > 0
      ? prev.timestampsMs[prev.timestampsMs.length - 1]!
      : null;
  // Drop implausibly fast duplicate clicks.
  if (lastTs != null && nowMs - lastTs < TAP_MIN_INTERVAL_MS) {
    return prev;
  }
  return computeTapState([...prev.timestampsMs, nowMs]);
}

export function resetTapState(): TapTempoState {
  return createEmptyTapState();
}

/** Reference table helpers for educational content. */
export const TEMPO_REFERENCE_BPMS = [
  60, 90, 100, 120, 140, 160, 180, 200,
] as const;
