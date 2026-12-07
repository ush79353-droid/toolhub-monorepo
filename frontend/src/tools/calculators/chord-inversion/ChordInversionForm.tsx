'use client';

import {
  GUIDANCE_NOTE,
  INVERSION_CHORD_TYPES,
  ROOT_NOTES,
  type ChordInversionFieldErrors,
  type ChordInversionInput,
  type ChordInversionResult,
  type ChordTypeId,
  type RootNoteId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: ChordInversionInput;
  errors: ChordInversionFieldErrors;
  result: ChordInversionResult | null;
  onChange: (next: ChordInversionInput) => void;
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

export function ChordInversionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<ChordInversionInput>) => {
    const next = { ...input, ...partial };
    // Clamp inversion when chord size shrinks.
    if (result && partial.chordType != null) {
      // Will be recalculated; reset to root if type changes
      next.inversionIndex =
        partial.chordType !== input.chordType ? 0 : next.inversionIndex;
    }
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Select chord</h3>
        <div>
          <label className={labelClass} htmlFor="ci-root">
            Chord key
          </label>
          <select
            id="ci-root"
            className={selectClass}
            value={input.root}
            onChange={(e) =>
              patch({ root: e.target.value as RootNoteId, inversionIndex: 0 })
            }
          >
            {ROOT_NOTES.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="ci-type">
            Chord type
          </label>
          <select
            id="ci-type"
            className={selectClass}
            value={input.chordType}
            onChange={(e) =>
              patch({
                chordType: e.target.value as ChordTypeId,
                inversionIndex: 0,
              })
            }
          >
            {GROUPS.map((group) => {
              const opts = INVERSION_CHORD_TYPES.filter((c) => c.group === group);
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
            <p className="text-xs text-muted-foreground">
              The chord consists of the following notes:
            </p>
            <p className="mt-1 text-base font-semibold text-accent">
              {result.chordName}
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
        <h3 className="text-sm font-semibold text-accent">Inversion</h3>
        <div>
          <label className={labelClass} htmlFor="ci-inv">
            Inversion type
          </label>
          <select
            id="ci-inv"
            className={selectClass}
            value={input.inversionIndex}
            onChange={(e) =>
              patch({ inversionIndex: Number(e.target.value) })
            }
          >
            {(result?.inversionOptions ?? [{ index: 0, label: 'Root position' }]).map(
              (o) => (
                <option key={o.index} value={o.index}>
                  {o.label}
                </option>
              )
            )}
          </select>
        </div>

        {result ? (
          <div className={`${outClass} space-y-2`}>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              {result.inversionLabel}
            </p>
            <p className="font-mono text-sm text-accent">
              {result.invertedJoined}
            </p>
            <p className="text-sm text-accent">
              <span className="text-muted-foreground">Bass note:</span>{' '}
              {result.bassNote}
            </p>
            <p className="text-sm text-accent">
              <span className="text-muted-foreground">Slash chord:</span>{' '}
              {result.slashNotation}
            </p>
            <p className="text-sm text-accent">
              <span className="text-muted-foreground">Figured bass:</span>{' '}
              {result.figuredBass}
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
