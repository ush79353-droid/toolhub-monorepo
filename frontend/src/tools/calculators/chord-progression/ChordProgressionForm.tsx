'use client';

import { PROGRESSIONS, getProgression } from './progressions';
import {
  GUIDANCE_NOTE,
  ROOT_NOTES,
  type ChordProgressionFieldErrors,
  type ChordProgressionInput,
  type ChordProgressionResult,
  type InputMode,
  type RootNoteId,
  type ScaleMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: ChordProgressionInput;
  errors: ChordProgressionFieldErrors;
  result: ChordProgressionResult | null;
  onChange: (next: ChordProgressionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ChordProgressionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<ChordProgressionInput>) =>
    onChange({ ...input, ...partial });

  const setMode = (mode: InputMode) => {
    patch({ inputMode: mode });
  };

  const setPreset = (presetId: string) => {
    const p = getProgression(presetId);
    patch({
      presetId,
      scaleMode: p?.scaleMode ?? input.scaleMode,
      customNumerals: p?.numerals ?? input.customNumerals,
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">I want to…</h3>
        <label className="flex items-start gap-2 text-sm text-accent">
          <input
            type="radio"
            className="mt-1"
            checked={input.inputMode === 'preset'}
            onChange={() => setMode('preset')}
          />
          <span>Choose a progression from a list</span>
        </label>
        <label className="flex items-start gap-2 text-sm text-accent">
          <input
            type="radio"
            className="mt-1"
            checked={input.inputMode === 'custom'}
            onChange={() => setMode('custom')}
          />
          <span>Input a progression myself</span>
        </label>

        {input.inputMode === 'preset' ? (
          <div>
            <label className={labelClass} htmlFor="cp-preset">
              Progression
            </label>
            <select
              id="cp-preset"
              className={selectClass}
              value={input.presetId}
              onChange={(e) => setPreset(e.target.value)}
            >
              {PROGRESSIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.numerals})
                </option>
              ))}
            </select>
            {getProgression(input.presetId) ? (
              <p className="mt-1 text-xs text-muted-foreground">
                {getProgression(input.presetId)!.description} ·{' '}
                {getProgression(input.presetId)!.style}
              </p>
            ) : null}
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="cp-custom">
              Roman numerals
            </label>
            <input
              id="cp-custom"
              className={inputClass}
              value={input.customNumerals}
              onChange={(e) => patch({ customNumerals: e.target.value })}
              placeholder="I - V - vi - IV"
              spellCheck={false}
            />
            <FieldError message={errors.custom} />
            <p className="mt-1 text-xs text-muted-foreground">
              Use hyphens between degrees. Examples: ii - V - I · i - VI - III -
              VII · vii°
            </p>
          </div>
        )}

        <div>
          <label className={labelClass} htmlFor="cp-key">
            Key
          </label>
          <select
            id="cp-key"
            className={selectClass}
            value={input.key}
            onChange={(e) =>
              patch({ key: e.target.value as RootNoteId })
            }
          >
            {ROOT_NOTES.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
        </div>

        {input.inputMode === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="cp-scale">
              Scale
            </label>
            <select
              id="cp-scale"
              className={selectClass}
              value={input.scaleMode}
              onChange={(e) =>
                patch({ scaleMode: e.target.value as ScaleMode })
              }
            >
              <option value="major">Major</option>
              <option value="natural-minor">Natural minor</option>
              <option value="harmonic-minor">Harmonic minor</option>
            </select>
          </div>
        ) : null}
      </div>

      {result ? (
        <div className={`${outClass} space-y-3`}>
          <p className="text-xs font-medium uppercase tracking-wide text-primary">
            Generated progression
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Name:</span>{' '}
            {result.progressionName}
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Key:</span>{' '}
            {result.keyLabel}
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Roman:</span>{' '}
            {result.numeralsJoined}
          </p>
          <p className="text-lg font-semibold text-accent">
            {result.chordsJoined}
          </p>
          <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-white">
            {result.chords.map((c, i) => (
              <li
                key={`${c.numeral}-${i}`}
                className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 text-sm"
              >
                <span className="font-medium text-accent">{c.chordName}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {c.numeral} · deg {c.degree} · {c.qualityLabel}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
