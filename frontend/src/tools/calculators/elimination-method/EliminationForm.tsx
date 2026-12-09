'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { ELIMINATE_LABELS, MODEL_NOTE } from './calculation';
import { EliminationGraph } from './EliminationGraph';
import {
  type EliminateTarget,
  type EliminationFieldErrors,
  type EliminationInput,
  type EliminationResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: EliminationInput;
  errors: EliminationFieldErrors;
  result: EliminationResult | null;
  incomplete: boolean;
  onChange: (next: EliminationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function CoeffField({
  id,
  label,
  tip,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  tip: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
        <InfoTooltip label={label} text={tip} />
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        className={`${inputClass} ${error ? 'border-rose-400' : ''}`}
        value={value}
        placeholder="Enter coefficient"
        aria-invalid={Boolean(error)}
        onChange={(e) => onChange(e.target.value)}
      />
      <FieldError message={error} />
    </div>
  );
}

export function EliminationForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <div className={formulaClass}>
        <p className="font-medium">a₁x + b₁y = c₁</p>
        <p className="font-medium">a₂x + b₂y = c₂</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Solve by eliminating one variable through addition or subtraction.
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <p className="mb-2 text-sm font-medium text-accent">First equation</p>
        <p className="mb-2 text-xs text-muted-foreground">a₁x + b₁y = c₁</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <CoeffField
            id="em-a1"
            label="a₁"
            tip="Coefficient of x in the first equation."
            value={input.a1}
            error={errors.a1}
            onChange={(a1) => onChange({ ...input, a1 })}
          />
          <CoeffField
            id="em-b1"
            label="b₁"
            tip="Coefficient of y in the first equation."
            value={input.b1}
            error={errors.b1}
            onChange={(b1) => onChange({ ...input, b1 })}
          />
          <CoeffField
            id="em-c1"
            label="c₁"
            tip="Constant on the right side of the first equation."
            value={input.c1}
            error={errors.c1}
            onChange={(c1) => onChange({ ...input, c1 })}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-accent">Second equation</p>
        <p className="mb-2 text-xs text-muted-foreground">a₂x + b₂y = c₂</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <CoeffField
            id="em-a2"
            label="a₂"
            tip="Coefficient of x in the second equation."
            value={input.a2}
            error={errors.a2}
            onChange={(a2) => onChange({ ...input, a2 })}
          />
          <CoeffField
            id="em-b2"
            label="b₂"
            tip="Coefficient of y in the second equation."
            value={input.b2}
            error={errors.b2}
            onChange={(b2) => onChange({ ...input, b2 })}
          />
          <CoeffField
            id="em-c2"
            label="c₂"
            tip="Constant on the right side of the second equation."
            value={input.c2}
            error={errors.c2}
            onChange={(c2) => onChange({ ...input, c2 })}
          />
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-accent">Eliminate variable</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {(Object.keys(ELIMINATE_LABELS) as EliminateTarget[]).map((key) => (
            <label
              key={key}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="em-eliminate"
                className="accent-primary"
                checked={input.eliminate === key}
                onChange={() => onChange({ ...input, eliminate: key })}
              />
              {ELIMINATE_LABELS[key]}
            </label>
          ))}
        </div>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="overflow-x-auto font-medium">{result.eq1}</p>
            <p className="overflow-x-auto font-medium">{result.eq2}</p>
            <p className="text-xs text-muted-foreground">
              Eliminated {result.eliminateUsed}
              {result.eliminateRequested === 'auto' ? ' (automatic)' : ''}
            </p>
            <p className="text-lg font-semibold tabular-nums">
              {result.primaryResult}
            </p>
            <p>{result.kindLabel}</p>
            {result.formattedX != null && result.formattedY != null ? (
              <div className="text-xs">
                <p>x = {result.formattedX}</p>
                <p>y = {result.formattedY}</p>
              </div>
            ) : null}
            <p className="text-sm">{result.explanation}</p>
            {result.verification ? (
              <p className="text-xs text-muted-foreground">
                {result.verification}
              </p>
            ) : null}
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter all six coefficients to solve.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      <EliminationGraph result={result} />

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            onClick={() => setStepsOpen((o) => !o)}
            aria-expanded={stepsOpen}
          >
            Step-by-step elimination
            {stepsOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" />
            )}
          </button>
          {stepsOpen ? (
            <ol className="space-y-1.5 border-t border-border px-3 py-3 text-xs text-accent">
              {result.steps.map((step, i) => (
                <li key={i} className="overflow-x-auto tabular-nums">
                  <span className="mr-1.5 text-muted-foreground">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
