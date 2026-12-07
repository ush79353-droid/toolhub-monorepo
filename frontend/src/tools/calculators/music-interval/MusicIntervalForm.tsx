'use client';

import { PianoKeyboard } from './PianoKeyboard';
import {
  CALC_MODES,
  GUIDANCE_NOTE,
  NOTES,
  OCTAVES,
  type CalcMode,
  type IntervalDirection,
  type MusicIntervalFieldErrors,
  type MusicIntervalInput,
  type MusicIntervalResult,
  type NoteId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: MusicIntervalInput;
  errors: MusicIntervalFieldErrors;
  result: MusicIntervalResult | null;
  onChange: (next: MusicIntervalInput) => void;
  onCalculate: () => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function MusicIntervalForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
}: Props) {
  const patch = (partial: Partial<MusicIntervalInput>) => {
    onChange({ ...input, ...partial });
  };

  const showNotes = input.calcMode === 'from-notes';
  const lowOct = Math.min(
    Number(input.firstOctave) || 4,
    Number(input.secondOctave) || 4,
    result
      ? Math.floor(Math.min(result.firstPitch, result.secondPitch) / 12)
      : 4,
  );
  const startOctave = Math.max(1, Math.min(5, lowOct - 0));

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          What would you like to calculate?
        </h3>
        <select
          id="mi-mode"
          className={selectClass}
          value={input.calcMode}
          onChange={(e) => patch({ calcMode: e.target.value as CalcMode })}
        >
          {CALC_MODES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {showNotes ? (
        <>
          <div className={`${sectionClass} space-y-3`}>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass} htmlFor="mi-first">
                  First note
                </label>
                <select
                  id="mi-first"
                  className={selectClass}
                  value={input.firstNote}
                  onChange={(e) =>
                    patch({ firstNote: e.target.value as NoteId })
                  }
                  aria-invalid={Boolean(errors.firstNote)}
                >
                  {NOTES.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.label}
                    </option>
                  ))}
                </select>
                <FieldError message={errors.firstNote} />
              </div>
              <div>
                <label className={labelClass} htmlFor="mi-first-oct">
                  Octave
                </label>
                <select
                  id="mi-first-oct"
                  className={selectClass}
                  value={input.firstOctave}
                  onChange={(e) => patch({ firstOctave: e.target.value })}
                  aria-invalid={Boolean(errors.firstOctave)}
                >
                  {OCTAVES.map((o) => (
                    <option key={o} value={String(o)}>
                      {o}
                    </option>
                  ))}
                </select>
                <FieldError message={errors.firstOctave} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass} htmlFor="mi-second">
                  Second note
                </label>
                <select
                  id="mi-second"
                  className={selectClass}
                  value={input.secondNote}
                  onChange={(e) =>
                    patch({ secondNote: e.target.value as NoteId })
                  }
                  aria-invalid={Boolean(errors.secondNote)}
                >
                  {NOTES.map((n) => (
                    <option key={n.id} value={n.id}>
                      {n.label}
                    </option>
                  ))}
                </select>
                <FieldError message={errors.secondNote} />
              </div>
              <div>
                <label className={labelClass} htmlFor="mi-second-oct">
                  Octave
                </label>
                <select
                  id="mi-second-oct"
                  className={selectClass}
                  value={input.secondOctave}
                  onChange={(e) => patch({ secondOctave: e.target.value })}
                  aria-invalid={Boolean(errors.secondOctave)}
                >
                  {OCTAVES.map((o) => (
                    <option key={o} value={String(o)}>
                      {o}
                    </option>
                  ))}
                </select>
                <FieldError message={errors.secondOctave} />
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className={`${sectionClass} space-y-3`}>
          <div>
            <label className={labelClass} htmlFor="mi-semi">
              Semitone distance
            </label>
            <input
              id="mi-semi"
              className={inputClass}
              inputMode="numeric"
              value={input.semitoneDistance}
              onChange={(e) => patch({ semitoneDistance: e.target.value })}
              aria-invalid={Boolean(errors.semitoneDistance)}
            />
            <FieldError message={errors.semitoneDistance} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="mi-ref">
                Reference note
              </label>
              <select
                id="mi-ref"
                className={selectClass}
                value={input.firstNote}
                onChange={(e) =>
                  patch({ firstNote: e.target.value as NoteId })
                }
              >
                {NOTES.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="mi-ref-oct">
                Octave
              </label>
              <select
                id="mi-ref-oct"
                className={selectClass}
                value={input.firstOctave}
                onChange={(e) => patch({ firstOctave: e.target.value })}
              >
                {OCTAVES.map((o) => (
                  <option key={o} value={String(o)}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <div className={`${sectionClass} space-y-3`}>
        <label className={labelClass} htmlFor="mi-dir">
          Interval direction
        </label>
        <select
          id="mi-dir"
          className={selectClass}
          value={input.direction}
          onChange={(e) =>
            patch({ direction: e.target.value as IntervalDirection })
          }
        >
          <option value="ascending">Ascending</option>
          <option value="descending">Descending</option>
        </select>
      </div>

      <button
        type="button"
        className="h-11 w-full rounded-lg bg-primary text-sm font-semibold text-primary-foreground hover:opacity-95"
        onClick={onCalculate}
      >
        Calculate interval
      </button>

      {result ? (
        <div className={`${outClass} space-y-3`}>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              Interval
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {result.firstPitchLabel} → {result.secondPitchLabel}
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {result.intervalName}
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Quality</dt>
              <dd className="font-medium text-accent">{result.quality}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Semitones</dt>
              <dd className="font-medium text-accent">
                {result.semitones}
                {result.direction === 'descending' ? ' (down)' : ''}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Diatonic number</dt>
              <dd className="font-medium text-accent">
                {result.intervalNumber > 0
                  ? `${result.intervalNumber} (${result.numberName})`
                  : '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Direction</dt>
              <dd className="font-medium capitalize text-accent">
                {result.direction}
              </dd>
            </div>
          </dl>
          {result.alternateNames && result.alternateNames.length > 1 ? (
            <p className="text-sm text-muted-foreground">
              Also spelled: {result.alternateNames.slice(1).join('; ')}
            </p>
          ) : null}
          <p className="text-sm text-muted-foreground">{result.interpretation}</p>
          <PianoKeyboard
            firstPitch={result.firstPitch}
            secondPitch={result.secondPitch}
            startOctave={startOctave}
            octaveCount={3}
          />
        </div>
      ) : null}
    </div>
  );
}
