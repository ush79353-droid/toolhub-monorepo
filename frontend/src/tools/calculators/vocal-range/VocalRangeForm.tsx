'use client';

import { buildNoteOptions } from './calculation';
import {
  GUIDANCE_NOTE,
  type NoteId,
  type VocalRangeFieldErrors,
  type VocalRangeInput,
  type VocalRangeResult,
} from './types';
import { DEFAULT_VOICE_TYPES } from './voice-types';
import { VocalPiano } from './VocalPiano';
import { VocalRangeChart } from './VocalRangeChart';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

const NOTE_OPTIONS = buildNoteOptions();

interface Props {
  input: VocalRangeInput;
  errors: VocalRangeFieldErrors;
  result: VocalRangeResult | null;
  onChange: (next: VocalRangeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function midiValue(note: NoteId, octave: number): string {
  return `${note}|${octave}`;
}

function parseMidiValue(raw: string): { note: NoteId; octave: number } | null {
  const [note, oct] = raw.split('|');
  if (!note || oct == null) return null;
  return { note: note as NoteId, octave: Number(oct) };
}

export function VocalRangeForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<VocalRangeInput>) => {
    onChange({ ...input, ...partial });
  };

  const setFromMidi = (midi: number, which: 'low' | 'high') => {
    const opt = NOTE_OPTIONS.find((o) => o.midi === midi);
    if (!opt) return;
    if (which === 'low') {
      patch({ lowNote: opt.note, lowOctave: opt.octave });
    } else {
      patch({ highNote: opt.note, highOctave: opt.octave });
    }
  };

  const onPianoSelect = (midi: number) => {
    const low = result?.lowMidi ?? NOTE_OPTIONS.find(
      (o) => o.note === input.lowNote && o.octave === input.lowOctave,
    )?.midi;
    if (low == null) {
      setFromMidi(midi, 'low');
      return;
    }
    // Closer endpoint wins; equal → set high if above low else low
    const high =
      result?.highMidi ??
      NOTE_OPTIONS.find(
        (o) => o.note === input.highNote && o.octave === input.highOctave,
      )?.midi;
    if (high == null || Math.abs(midi - low) <= Math.abs(midi - high)) {
      if (high != null && midi > high) setFromMidi(midi, 'high');
      else setFromMidi(midi, 'low');
    } else {
      setFromMidi(midi, 'high');
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          Your lowest and highest notes
        </h3>

        <div>
          <label className={labelClass} htmlFor="vr-low">
            Lowest note
          </label>
          <select
            id="vr-low"
            className={selectClass}
            value={midiValue(input.lowNote, input.lowOctave)}
            onChange={(e) => {
              const p = parseMidiValue(e.target.value);
              if (p) patch({ lowNote: p.note, lowOctave: p.octave });
            }}
            aria-invalid={Boolean(errors.low)}
          >
            {NOTE_OPTIONS.map((o) => (
              <option key={`l${o.midi}`} value={midiValue(o.note, o.octave)}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.low} />
        </div>

        <div>
          <label className={labelClass} htmlFor="vr-high">
            Highest note
          </label>
          <select
            id="vr-high"
            className={selectClass}
            value={midiValue(input.highNote, input.highOctave)}
            onChange={(e) => {
              const p = parseMidiValue(e.target.value);
              if (p) patch({ highNote: p.note, highOctave: p.octave });
            }}
            aria-invalid={Boolean(errors.high)}
          >
            {NOTE_OPTIONS.map((o) => (
              <option key={`h${o.midi}`} value={midiValue(o.note, o.octave)}>
                {o.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.high} />
        </div>

        <label className="flex items-start gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="mt-1"
            checked={input.adjustVoiceGroups}
            onChange={(e) =>
              patch({ adjustVoiceGroups: e.target.checked })
            }
          />
          <span>
            I want to adjust the voice group upper and lower note ranges.
          </span>
        </label>

        {input.adjustVoiceGroups ? (
          <div className="max-h-48 space-y-2 overflow-y-auto rounded-lg border border-border bg-white/80 p-2">
            {DEFAULT_VOICE_TYPES.map((v) => {
              const o = input.overrides[v.id] ?? {
                lowMidi: v.lowMidi,
                highMidi: v.highMidi,
              };
              return (
                <div
                  key={v.id}
                  className="grid grid-cols-[5.5rem_1fr_1fr] items-center gap-1 text-[11px]"
                >
                  <span className="font-medium">{v.name}</span>
                  <select
                    className="h-8 rounded border border-border bg-white px-1"
                    value={o.lowMidi}
                    onChange={(e) => {
                      const lowMidi = Number(e.target.value);
                      patch({
                        overrides: {
                          ...input.overrides,
                          [v.id]: { ...o, lowMidi },
                        },
                      });
                    }}
                    aria-label={`${v.name} low`}
                  >
                    {NOTE_OPTIONS.map((opt) => (
                      <option key={opt.midi} value={opt.midi}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <select
                    className="h-8 rounded border border-border bg-white px-1"
                    value={o.highMidi}
                    onChange={(e) => {
                      const highMidi = Number(e.target.value);
                      patch({
                        overrides: {
                          ...input.overrides,
                          [v.id]: { ...o, highMidi },
                        },
                      });
                    }}
                    aria-label={`${v.name} high`}
                  >
                    {NOTE_OPTIONS.map((opt) => (
                      <option key={opt.midi} value={opt.midi}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
            <p className="text-[10px] text-muted-foreground">
              Adjusts comparison ranges only — your lowest/highest notes stay
              unchanged.
            </p>
          </div>
        ) : null}
      </div>

      <VocalPiano
        lowMidi={result?.lowMidi ?? null}
        highMidi={result?.highMidi ?? null}
        onSelectMidi={onPianoSelect}
      />

      <div className={`${outClass} space-y-2`}>
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {result ? (
          <>
            <p className="font-mono text-lg font-semibold text-accent">
              {result.rangeDisplay}
            </p>
            <p className="text-sm text-muted-foreground">
              {result.semitones} semitones · {result.intervalLabel}
            </p>
            {result.bestMatch ? (
              <p className="text-sm text-accent">
                Approximate type:{' '}
                <span
                  className="font-semibold"
                  style={{ color: result.bestMatch.color }}
                >
                  {result.bestMatch.name}
                </span>{' '}
                ({result.bestMatch.group})
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                No strong classification match.
              </p>
            )}
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Select a valid note pair to see your range.
          </p>
        )}
      </div>

      <VocalRangeChart
        voices={result?.voiceTypesUsed ?? DEFAULT_VOICE_TYPES}
        result={result}
      />
    </div>
  );
}
