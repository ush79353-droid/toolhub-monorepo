'use client';

import type { ReactNode } from 'react';
import {
  GUIDANCE_NOTE,
  PERT_TIME_UNITS,
  type PertFieldErrors,
  type PertInput,
  type PertResult,
  type PertTimeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

function TimeField({
  id,
  label,
  hint,
  value,
  unit,
  error,
  onValue,
  onUnit,
}: {
  id: string;
  label: string;
  hint: string;
  value: string;
  unit: PertTimeUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: PertTimeUnit) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          inputMode="decimal"
          className={`${inputClass} flex-1`}
          value={value}
          onChange={(e) => onValue(e.target.value)}
          aria-invalid={Boolean(error)}
        />
        <select
          className={`${inputClass} w-[7.5rem] shrink-0`}
          value={unit}
          onChange={(e) => onUnit(e.target.value as PertTimeUnit)}
          aria-label={`${label} unit`}
        >
          {PERT_TIME_UNITS.map((u) => (
            <option key={u.id} value={u.id}>
              {u.label}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p>
      <FieldError message={error} />
    </div>
  );
}

interface Props {
  input: PertInput;
  errors: PertFieldErrors;
  result: PertResult | null;
  onChange: (next: PertInput) => void;
}

export function PertForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PertInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Your time estimates"
        open={input.estimatesOpen}
        onToggle={() => set({ estimatesOpen: !input.estimatesOpen })}
      >
        <TimeField
          id="pert-o"
          label="Optimistic"
          hint="Shortest reasonable time under favorable conditions."
          value={input.optimistic}
          unit={input.optimisticUnit}
          error={errors.optimistic}
          onValue={(optimistic) => set({ optimistic })}
          onUnit={(optimisticUnit) => set({ optimisticUnit })}
        />
        <TimeField
          id="pert-p"
          label="Pessimistic"
          hint="Longest reasonable time under unfavorable conditions."
          value={input.pessimistic}
          unit={input.pessimisticUnit}
          error={errors.pessimistic}
          onValue={(pessimistic) => set({ pessimistic })}
          onUnit={(pessimisticUnit) => set({ pessimisticUnit })}
        />
        <TimeField
          id="pert-m"
          label="Most probable"
          hint="Most realistic duration under normal conditions."
          value={input.mostProbable}
          unit={input.mostProbableUnit}
          error={errors.mostProbable}
          onValue={(mostProbable) => set({ mostProbable })}
          onUnit={(mostProbableUnit) => set({ mostProbableUnit })}
        />
        <TimeField
          id="pert-d"
          label="Desired completion time"
          hint="Optional target for Z-score and on-time probability."
          value={input.desired}
          unit={input.desiredUnit}
          error={errors.desired}
          onValue={(desired) => set({ desired })}
          onUnit={(desiredUnit) => set({ desiredUnit })}
        />
      </Section>

      <Section
        title="Time estimate according to program evaluation and review technique"
        open={input.resultsOpen}
        onToggle={() => set({ resultsOpen: !input.resultsOpen })}
      >
        <div className={`${outClass} space-y-2`}>
          <p>
            PERT estimate:{' '}
            <strong className="text-base">{result?.teLabel ?? '—'}</strong>
          </p>
          <p>
            Standard deviation: <strong>{result?.sdLabel ?? '—'}</strong>
          </p>
          <p>
            Z-score: <strong>{result?.zScoreLabel ?? '—'}</strong>
          </p>
          <p>
            Probability of completion:{' '}
            <strong>{result?.probabilityLabel ?? '—'}</strong>
          </p>
          {result?.zeroVariance ? (
            <p className="text-xs text-muted-foreground">
              Optimistic equals pessimistic, so SD = 0 and the normal probability
              model does not apply.
            </p>
          ) : null}
        </div>
      </Section>
    </div>
  );
}
