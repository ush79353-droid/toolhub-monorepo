/**
 * Pure delay / reverb timing engine (no React / HTTP / Mongo).
 * Reuses BPM formatter helpers; note math is quarter-note BPM based.
 */

import { formatMs, formatSeconds, trimNum } from '../bpm/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  NOTE_LENGTHS,
  NOTE_MULTIPLIERS,
  PRESETS,
  TIME_SIGNATURES,
  getPreset,
  type DelayReverbInput,
  type DelayReverbResult,
  type NoteLengthId,
  type PresetId,
  type TimeSignatureId,
  type TimingMode,
} from './types';

export { formatMs, formatSeconds, trimNum };

/** Quarter-note beat duration in ms: 60000 / BPM. */
export function quarterNoteMs(bpm: number): number {
  return 60_000 / bpm;
}

/** Note duration: T = (60000 / BPM) × M. */
export function noteDurationMs(bpm: number, note: NoteLengthId): number {
  return quarterNoteMs(bpm) * NOTE_MULTIPLIERS[note];
}

export function noteLabel(note: NoteLengthId): string {
  return NOTE_LENGTHS.find((n) => n.id === note)?.label ?? note;
}

export function getTimeSignature(id: TimeSignatureId) {
  return TIME_SIGNATURES.find((t) => t.id === id) ?? TIME_SIGNATURES[2]!;
}

/** Pulse beat duration for the selected meter (compound → dotted quarter). */
export function pulseBeatMs(bpm: number, timeSignature: TimeSignatureId): number {
  const ts = getTimeSignature(timeSignature);
  return quarterNoteMs(bpm) * ts.beatMultiplier;
}

export function resolveTimedMs(
  bpm: number,
  mode: TimingMode,
  note: NoteLengthId,
  manualMs: number,
  scale = 1
): number {
  if (mode === 'manual') return manualMs;
  return noteDurationMs(bpm, note) * scale;
}

export function decayScaleFor(
  preset: PresetId,
  decayMode: TimingMode
): number {
  if (decayMode === 'manual') return 1;
  if (preset === 'custom') return 1;
  return getPreset(preset).decayScale;
}

export function calculateDelayReverb(
  input: DelayReverbInput,
  parsed: {
    bpm: number;
    preDelayManualMs: number;
    decayManualMs: number;
  }
): DelayReverbResult {
  const { bpm, preDelayManualMs, decayManualMs } = parsed;
  const ts = getTimeSignature(input.timeSignature);
  const noteMs = noteDurationMs(bpm, input.noteLength);
  const beatMs = pulseBeatMs(bpm, input.timeSignature);
  const decayScale = decayScaleFor(input.preset, input.decayMode);
  const preDelayMs = resolveTimedMs(
    bpm,
    input.preDelayMode,
    input.preDelayNote,
    preDelayManualMs
  );
  const decayMs = resolveTimedMs(
    bpm,
    input.decayMode,
    input.decayNote,
    decayManualMs,
    decayScale
  );
  const totalMs = preDelayMs + decayMs;
  const preset = getPreset(input.preset);

  const summaryText = [
    `Tempo: ${trimNum(bpm, 3)} BPM`,
    `Time signature: ${ts.label} (${ts.beatLabel} pulse)`,
    `Selected note: ${noteLabel(input.noteLength)} = ${formatMs(noteMs)}`,
    `Preset: ${preset.label}`,
    `Pre-delay: ${formatMs(preDelayMs)} (${input.preDelayMode === 'note' ? noteLabel(input.preDelayNote) : 'manual'})`,
    `Decay: ${formatMs(decayMs)} (${input.decayMode === 'note' ? `${noteLabel(input.decayNote)}${decayScale !== 1 ? ` × ${trimNum(decayScale, 2)}` : ''}` : 'manual'})`,
    `Total effect timing: ${formatMs(totalMs)}`,
  ].join('\n');

  return {
    bpm,
    timeSignature: input.timeSignature,
    timeSignatureLabel: ts.label,
    meter: ts.meter,
    beatLabel: ts.beatLabel,
    beatDurationMs: beatMs,
    beatDurationLabel: formatMs(beatMs),
    noteLength: input.noteLength,
    noteLabel: noteLabel(input.noteLength),
    noteMultiplier: NOTE_MULTIPLIERS[input.noteLength],
    noteDurationMs: noteMs,
    noteDurationLabel: formatMs(noteMs),
    noteDurationSecondsLabel: formatSeconds(noteMs / 1000),
    preset: input.preset,
    presetLabel: preset.label,
    presetDescription: preset.description,
    preDelayMode: input.preDelayMode,
    preDelayNote: input.preDelayNote,
    preDelayNoteLabel: noteLabel(input.preDelayNote),
    preDelayMs,
    preDelayLabel: formatMs(preDelayMs),
    decayMode: input.decayMode,
    decayNote: input.decayNote,
    decayNoteLabel: noteLabel(input.decayNote),
    decayScale,
    decayMs,
    decayLabel: formatMs(decayMs),
    totalMs,
    totalLabel: formatMs(totalMs),
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DelayReverbResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

export function listPresetLabels(): string {
  return PRESETS.map((p) => p.label).join(', ');
}
