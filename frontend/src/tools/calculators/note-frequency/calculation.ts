/**
 * Pure note-frequency engine (no React / HTTP / Mongo).
 * f = 440 × 2^((n − 69) / 12); λ = v / f with v = 343 m/s.
 */

import {
  A4_HZ,
  A4_MIDI,
  CHART_NOTES,
  DISCLAIMER,
  MODEL_NOTE,
  NOTES,
  OCTAVES,
  SPEED_OF_SOUND_M_S,
  WAVELENGTH_UNITS,
  type NoteFrequencyInput,
  type NoteFrequencyResult,
  type NoteId,
  type OctaveOption,
  type PrecisionOption,
  type WavelengthUnit,
} from './types';

const FT_PER_M = 3.28084;
const IN_PER_M = 39.3701;

export function pitchClassOf(note: NoteId): number {
  const row = NOTES.find((n) => n.id === note);
  if (!row) throw new Error(`Unknown note ${note}`);
  return row.pitchClass;
}

export function noteLabelOf(note: NoteId): string {
  return NOTES.find((n) => n.id === note)?.label ?? note;
}

/** MIDI note number: n = 12 × (octave + 1) + pitchClass (A4 = 69). */
export function midiFromNote(note: NoteId, octave: number): number {
  return 12 * (octave + 1) + pitchClassOf(note);
}

export function frequencyFromMidi(
  midi: number,
  a4Hz: number = A4_HZ,
): number {
  return a4Hz * 2 ** ((midi - A4_MIDI) / 12);
}

export function frequencyHz(note: NoteId, octave: number): number {
  return frequencyFromMidi(midiFromNote(note, octave));
}

export function wavelengthMeters(
  frequency: number,
  speedMs: number = SPEED_OF_SOUND_M_S,
): number {
  if (!(frequency > 0)) throw new Error('Frequency must be positive.');
  return speedMs / frequency;
}

export function metersToWavelengthUnit(
  meters: number,
  unit: WavelengthUnit,
): number {
  switch (unit) {
    case 'm':
      return meters;
    case 'cm':
      return meters * 100;
    case 'mm':
      return meters * 1000;
    case 'ft':
      return meters * FT_PER_M;
    case 'in':
      return meters * IN_PER_M;
  }
}

export function roundDisplay(value: number, precision: number): number {
  if (!Number.isFinite(value)) return value;
  const f = 10 ** precision;
  return Math.round(value * f) / f;
}

export function formatFixed(value: number, precision: number): string {
  if (!Number.isFinite(value)) return '—';
  return roundDisplay(value, precision).toFixed(precision);
}

export function unitShort(unit: WavelengthUnit): string {
  return WAVELENGTH_UNITS.find((u) => u.id === unit)?.short ?? unit;
}

export function calculateNoteFrequency(
  input: NoteFrequencyInput,
): NoteFrequencyResult {
  const midi = midiFromNote(input.note, input.octave);
  const frequencyHzValue = frequencyFromMidi(midi);
  const wavelengthM = wavelengthMeters(frequencyHzValue);
  const wavelengthDisplay = metersToWavelengthUnit(
    wavelengthM,
    input.wavelengthUnit,
  );
  const noteLabel = noteLabelOf(input.note);
  const scientificName = `${noteLabel}${input.octave}`;
  const frequencyLabel = `${formatFixed(frequencyHzValue, input.precision)} Hz`;
  const wavelengthLabel = `${formatFixed(wavelengthDisplay, input.precision)} ${unitShort(input.wavelengthUnit)}`;

  return {
    noteId: input.note,
    noteLabel,
    octave: input.octave,
    scientificName,
    pitchClass: pitchClassOf(input.note),
    midi,
    frequencyHz: frequencyHzValue,
    frequencyLabel,
    wavelengthM,
    wavelengthDisplay,
    wavelengthLabel,
    wavelengthUnit: input.wavelengthUnit,
    speedOfSoundMs: SPEED_OF_SOUND_M_S,
    precision: input.precision,
    summaryText: `${scientificName}: ${frequencyLabel}, λ = ${wavelengthLabel}`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: NoteFrequencyResult,
  pageUrl: string,
): string {
  return [
    `Note Frequency Calculator — ${result.scientificName}`,
    `Frequency: ${result.frequencyLabel}`,
    `Wavelength: ${result.wavelengthLabel} (v = ${result.speedOfSoundMs} m/s)`,
    `MIDI: ${result.midi}`,
    pageUrl,
  ].join('\n');
}

export interface FrequencyChartCell {
  noteId: NoteId;
  noteLabel: string;
  octave: number;
  frequencyHz: number;
  label: string;
}

export interface FrequencyChartRow {
  noteId: NoteId;
  noteLabel: string;
  cells: readonly FrequencyChartCell[];
}

/** Programmatic chart for octaves 0–8 using the same engine. */
export function buildFrequencyChart(
  precision: PrecisionOption = 2,
  octaves: readonly OctaveOption[] = OCTAVES,
): readonly FrequencyChartRow[] {
  return CHART_NOTES.map((note) => ({
    noteId: note.id,
    noteLabel: note.label,
    cells: octaves.map((octave) => {
      const hz = frequencyHz(note.id, octave);
      return {
        noteId: note.id,
        noteLabel: note.label,
        octave,
        frequencyHz: hz,
        label: formatFixed(hz, precision),
      };
    }),
  }));
}
