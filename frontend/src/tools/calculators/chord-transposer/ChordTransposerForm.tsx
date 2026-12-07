'use client';

import {
  GUIDANCE_NOTE,
  INTERVAL_OPTIONS,
  ROOT_NOTES,
  TRANSPOSER_CHORD_TYPES,
  type ChordTransposerFieldErrors,
  type ChordTransposerInput,
  type ChordTransposerResult,
  type ChordTypeId,
  type RootNoteId,
  type TransposeDirection,
  type TransposeMethod,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const radioRowClass = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: ChordTransposerInput;
  errors: ChordTransposerFieldErrors;
  result: ChordTransposerResult | null;
  onChange: (next: ChordTransposerInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const GROUPS = [
  'Triads',
  'Sevenths',
  'Sixths',
  'Extended',
  'Other',
] as const;

export function ChordTransposerForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<ChordTransposerInput>) => {
    onChange({ ...input, ...partial });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Original chord</h3>
        <div>
          <label className={labelClass} htmlFor="ct-root">
            Root
          </label>
          <select
            id="ct-root"
            className={selectClass}
            value={input.root}
            onChange={(e) => patch({ root: e.target.value as RootNoteId })}
          >
            {ROOT_NOTES.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="ct-type">
            Chord form
          </label>
          <select
            id="ct-type"
            className={selectClass}
            value={input.chordType}
            onChange={(e) =>
              patch({ chordType: e.target.value as ChordTypeId })
            }
          >
            {GROUPS.map((group) => {
              const opts = TRANSPOSER_CHORD_TYPES.filter(
                (c) => c.group === group
              );
              if (opts.length === 0) return null;
              return (
                <optgroup key={group} label={group}>
                  {opts.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </optgroup>
              );
            })}
          </select>
        </div>

        {result ? (
          <div className={outClass}>
            <p className="text-xs text-muted-foreground">Original chord</p>
            <p className="mt-1 text-base font-semibold text-accent">
              {result.originalChordName}{' '}
              <span className="font-normal text-muted-foreground">
                ({result.originalSymbol})
              </span>
            </p>
            <p className="mt-1 font-mono text-sm text-accent">
              {result.originalJoined}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Formula: {result.formula}
            </p>
          </div>
        ) : null}
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Transpose by</h3>
        <div className={radioRowClass} role="radiogroup" aria-label="Method">
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="ct-method"
              checked={input.method === 'interval'}
              onChange={() => patch({ method: 'interval' as TransposeMethod })}
            />
            Interval (semitones)
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="ct-method"
              checked={input.method === 'key'}
              onChange={() => patch({ method: 'key' as TransposeMethod })}
            />
            Key
          </label>
        </div>

        {input.method === 'interval' ? (
          <div>
            <label className={labelClass} htmlFor="ct-interval">
              Interval (semitones)
            </label>
            <select
              id="ct-interval"
              className={selectClass}
              value={input.intervalSemitones}
              onChange={(e) =>
                patch({ intervalSemitones: Number(e.target.value) })
              }
            >
              {INTERVAL_OPTIONS.map((o) => (
                <option key={o.id} value={o.semitones}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="ct-dest">
              Destination key
            </label>
            <select
              id="ct-dest"
              className={selectClass}
              value={input.destinationRoot}
              onChange={(e) =>
                patch({ destinationRoot: e.target.value as RootNoteId })
              }
            >
              {ROOT_NOTES.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          Transpose up or down?
        </h3>
        <div className={radioRowClass} role="radiogroup" aria-label="Direction">
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="ct-dir"
              checked={input.direction === 'up'}
              onChange={() =>
                patch({ direction: 'up' as TransposeDirection })
              }
            />
            Up
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="ct-dir"
              checked={input.direction === 'down'}
              onChange={() =>
                patch({ direction: 'down' as TransposeDirection })
              }
            />
            Down
          </label>
        </div>
      </div>

      {result ? (
        <div className={`${outClass} space-y-2`}>
          <p className="text-xs font-medium uppercase tracking-wide text-primary">
            Transposed chord
          </p>
          <p className="text-xs text-muted-foreground">
            {result.transpositionSummary}
            {result.method === 'key'
              ? ` · via destination ${result.transposedRootLabel}`
              : null}
          </p>
          <p className="text-lg font-semibold text-accent">
            {result.transposedChordName}{' '}
            <span className="text-sm font-normal text-muted-foreground">
              ({result.transposedSymbol})
            </span>
          </p>
          <p className="font-mono text-sm text-accent">
            {result.transposedJoined}
          </p>
        </div>
      ) : null}
    </div>
  );
}
