'use client';

import * as React from 'react';
import {
  GUIDANCE_NOTE,
  INTERVAL_OPTIONS,
  KEY_NOTES,
  NOTES,
  NOTE_COUNTS,
  type MusicTranspositionFieldErrors,
  type MusicTranspositionInput,
  type MusicTranspositionResult,
  type NoteId,
  type TransposeDirection,
  type TransposeMethod,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: MusicTranspositionInput;
  errors: MusicTranspositionFieldErrors;
  result: MusicTranspositionResult | null;
  onChange: (next: MusicTranspositionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Collapsible({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className={`${sectionClass} space-y-3`}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? children : null}
    </div>
  );
}

export function MusicTranspositionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [openSettings, setOpenSettings] = React.useState(true);
  const [openNotes, setOpenNotes] = React.useState(true);
  const [openResult, setOpenResult] = React.useState(true);

  const patch = (partial: Partial<MusicTranspositionInput>) => {
    onChange({ ...input, ...partial });
  };

  const setNoteAt = (index: number, note: NoteId) => {
    const notes = [...input.notes];
    notes[index] = note;
    patch({ notes });
  };

  const setOctaveAt = (index: number, octave: string) => {
    const octaves = [...input.octaves];
    octaves[index] = octave;
    patch({ octaves });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <Collapsible
        title="Transpose settings"
        open={openSettings}
        onToggle={() => setOpenSettings((o) => !o)}
      >
        <fieldset>
          <legend className={labelClass}>Transpose</legend>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            {(
              [
                ['interval', 'By interval (semitones)'],
                ['key', 'To key'],
              ] as const
            ).map(([id, label]) => (
              <label
                key={id}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="mt-method"
                  checked={input.method === id}
                  onChange={() => patch({ method: id as TransposeMethod })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.method === 'interval' ? (
          <>
            <div>
              <label className={labelClass} htmlFor="mt-interval">
                Interval (in semitones)
              </label>
              <select
                id="mt-interval"
                className={selectClass}
                value={input.intervalSemitones}
                onChange={(e) =>
                  patch({ intervalSemitones: Number(e.target.value) })
                }
              >
                {INTERVAL_OPTIONS.map((o) => (
                  <option key={o.semitones} value={o.semitones}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <fieldset>
              <legend className={labelClass}>Move up or down?</legend>
              <div className="flex gap-4">
                {(
                  [
                    ['up', 'Up'],
                    ['down', 'Down'],
                  ] as const
                ).map(([id, label]) => (
                  <label
                    key={id}
                    className="flex items-center gap-2 text-sm text-accent"
                  >
                    <input
                      type="radio"
                      name="mt-dir"
                      checked={input.direction === id}
                      onChange={() =>
                        patch({ direction: id as TransposeDirection })
                      }
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="mt-from-key">
                Original key
              </label>
              <select
                id="mt-from-key"
                className={selectClass}
                value={input.originalKey}
                onChange={(e) =>
                  patch({ originalKey: e.target.value as NoteId })
                }
                aria-invalid={Boolean(errors.originalKey)}
              >
                {KEY_NOTES.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label} major
                  </option>
                ))}
              </select>
              <FieldError message={errors.originalKey} />
            </div>
            <div>
              <label className={labelClass} htmlFor="mt-to-key">
                Target key
              </label>
              <select
                id="mt-to-key"
                className={selectClass}
                value={input.targetKey}
                onChange={(e) =>
                  patch({ targetKey: e.target.value as NoteId })
                }
                aria-invalid={Boolean(errors.targetKey)}
              >
                {KEY_NOTES.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label} major
                  </option>
                ))}
              </select>
              <FieldError message={errors.targetKey} />
            </div>
          </div>
        )}
      </Collapsible>

      <Collapsible
        title="Notes"
        open={openNotes}
        onToggle={() => setOpenNotes((o) => !o)}
      >
        <div>
          <label className={labelClass} htmlFor="mt-count">
            How many notes?
          </label>
          <select
            id="mt-count"
            className={selectClass}
            value={input.noteCount}
            onChange={(e) => patch({ noteCount: Number(e.target.value) })}
          >
            {NOTE_COUNTS.map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className="max-h-64 space-y-2 overflow-auto">
          {Array.from({ length: input.noteCount }, (_, i) => (
            <div key={i} className="grid grid-cols-2 gap-2">
              <div>
                <label className={labelClass} htmlFor={`mt-note-${i}`}>
                  Note #{i + 1}
                </label>
                <select
                  id={`mt-note-${i}`}
                  className={selectClass}
                  value={input.notes[i] ?? 'C'}
                  onChange={(e) =>
                    setNoteAt(i, e.target.value as NoteId)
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
                <label className={labelClass} htmlFor={`mt-oct-${i}`}>
                  Octave (optional)
                </label>
                <select
                  id={`mt-oct-${i}`}
                  className={selectClass}
                  value={input.octaves[i] ?? ''}
                  onChange={(e) => setOctaveAt(i, e.target.value)}
                >
                  <option value="">—</option>
                  {Array.from({ length: 10 }, (_, o) => (
                    <option key={o} value={String(o)}>
                      {o}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
        <FieldError message={errors.notes} />
      </Collapsible>

      <Collapsible
        title="Transposed notes"
        open={openResult}
        onToggle={() => setOpenResult((o) => !o)}
      >
        {result ? (
          <div className={`${outClass} space-y-3`}>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-primary">
                Music transposition result
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Original: {result.originalJoined}
              </p>
              <p className="mt-1 text-xl font-semibold text-accent">
                {result.transposedJoined}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {result.signedSemitones >= 0 ? '+' : ''}
                {result.signedSemitones} semitones · {result.intervalLabel} ·{' '}
                {result.direction}
                {result.originalKeyLabel
                  ? ` · ${result.originalKeyLabel} → ${result.targetKeyLabel}`
                  : ''}
              </p>
            </div>
            {result.rows.length > 1 ? (
              <div className="overflow-x-auto rounded-lg border border-border bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-3 py-2">Original note</th>
                      <th className="px-3 py-2">Transposed note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.rows.map((row, i) => (
                      <tr key={i} className="border-t border-border">
                        <td className="px-3 py-2">{row.original}</td>
                        <td className="px-3 py-2 font-medium">
                          {row.transposed}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : null}
            <p className="text-sm text-muted-foreground">
              {result.interpretation}
            </p>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Fix input errors to see transposed notes.
          </p>
        )}
      </Collapsible>
    </div>
  );
}
