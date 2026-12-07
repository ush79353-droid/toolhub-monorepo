'use client';

import {
  GUIDANCE_NOTE,
  NOTE_SLOT_OPTIONS,
  ROOT_NOTES,
  type ChordFinderFieldErrors,
  type ChordFinderInput,
  type ChordFinderResult,
  type NoteSlotValue,
  type RootNoteId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const infoClass =
  'rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: ChordFinderInput;
  errors: ChordFinderFieldErrors;
  warnings: string[];
  result: ChordFinderResult | null;
  onChange: (next: ChordFinderInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const SLOT_KEYS = [
  'note1',
  'note2',
  'note3',
  'note4',
  'note5',
] as const;

export function ChordFinderForm({
  input,
  errors,
  warnings,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<ChordFinderInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      <div className={infoClass}>{GUIDANCE_NOTE}</div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          What notes are in the chord?
        </h3>
        {SLOT_KEYS.map((key, index) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`cf-${key}`}>
              Note #{index + 1}
            </label>
            <select
              id={`cf-${key}`}
              className={selectClass}
              value={input[key]}
              onChange={(e) =>
                patch({ [key]: e.target.value as NoteSlotValue })
              }
            >
              {NOTE_SLOT_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ))}
        <FieldError message={errors.notes} />

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.knowRoot}
            onChange={(e) => patch({ knowRoot: e.target.checked })}
          />
          Know a root note
        </label>

        {input.knowRoot ? (
          <div>
            <label className={labelClass} htmlFor="cf-root">
              Root note
            </label>
            <select
              id="cf-root"
              className={selectClass}
              value={input.root}
              onChange={(e) =>
                patch({ root: e.target.value as RootNoteId })
              }
            >
              {ROOT_NOTES.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label}
                </option>
              ))}
            </select>
            <FieldError message={errors.root} />
          </div>
        ) : null}
      </div>

      {warnings.map((w) => (
        <p key={w} className="text-xs text-amber-800">
          {w}
        </p>
      ))}
      <FieldError message={errors.form} />

      {result?.primary ? (
        <div className={`${outClass} space-y-3`}>
          <p className="text-xs font-medium uppercase tracking-wide text-primary">
            Your chord is likely:
          </p>
          <p className="text-lg font-semibold text-accent">
            {result.primary.chordName}
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Notes:</span>{' '}
            {result.primary.notesJoined}
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Formula:</span>{' '}
            {result.primary.formula}
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Type:</span>{' '}
            {result.primary.typeLabel}
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Root:</span>{' '}
            {result.primary.rootLabel}
          </p>
          <p className="text-sm text-accent">
            <span className="text-muted-foreground">Inversion:</span>{' '}
            {result.primary.inversion}
            {result.primary.matchKind === 'partial'
              ? ` · partial (missing ${result.primary.missingDegrees.join(', ') || 'tones'})`
              : ''}
          </p>

          {result.matches.length > 1 ? (
            <div className="border-t border-primary/15 pt-3">
              <p className="mb-2 text-xs font-medium text-accent">
                Possible chords
              </p>
              <ul className="space-y-2">
                {result.matches.slice(0, 8).map((m) => (
                  <li
                    key={`${m.rootId}-${m.quality}-${m.matchKind}`}
                    className="rounded-lg border border-border bg-white px-3 py-2 text-sm"
                  >
                    <span className="font-medium text-accent">
                      {m.chordName}
                    </span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      {m.matchKind}
                      {m.matchKind === 'partial' && m.missingDegrees.length
                        ? ` · missing ${m.missingDegrees.join(', ')}`
                        : ''}
                      {' · '}
                      {m.inversion}
                    </span>
                    <div className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {m.notesJoined} · {m.formula}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
