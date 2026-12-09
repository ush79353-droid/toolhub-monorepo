'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODE_LABELS, MODEL_NOTE } from './calculation';
import {
  type DiscriminantFieldErrors,
  type DiscriminantInput,
  type DiscriminantMode,
  type DiscriminantResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: DiscriminantInput;
  errors: DiscriminantFieldErrors;
  result: DiscriminantResult | null;
  incomplete: boolean;
  onChange: (next: DiscriminantInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function DiscriminantForm({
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
        <p className="font-medium">ax² + bx + c = 0</p>
        <p className="mt-1 text-xs text-muted-foreground">D = b² − 4ac</p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <p className="mb-2 text-xs font-medium text-accent">
          How do you want to calculate?
        </p>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(MODE_LABELS) as DiscriminantMode[]).map((mode) => (
            <label
              key={mode}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="disc-mode"
                className="accent-primary"
                checked={input.mode === mode}
                onChange={() => onChange({ ...input, mode })}
              />
              {MODE_LABELS[mode]}
            </label>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {(
          [
            ['a', 'Quadratic coefficient (≠ 0)'],
            ['b', 'Linear coefficient'],
            ['c', 'Constant term'],
          ] as const
        ).map(([key, tip]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`disc-${key}`}>
              {key}
              <InfoTooltip label={key} text={tip} />
            </label>
            <input
              id={`disc-${key}`}
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
              value={input[key]}
              placeholder={key}
              aria-invalid={Boolean(errors[key])}
              onChange={(e) => onChange({ ...input, [key]: e.target.value })}
            />
            <FieldError message={errors[key]} />
          </div>
        ))}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="font-medium overflow-x-auto">{result.equation}</p>
            <p className="text-lg font-semibold tabular-nums">
              {result.primaryResult}
            </p>
            <p>Discriminant D = {result.discriminant}</p>
            <p className="text-sm">{result.natureLabel}</p>
            {input.mode === 'roots' || input.mode === 'discriminant' ? (
              <div className="text-xs">
                <p>x₁ = {result.root1}</p>
                {result.root2 != null ? <p>x₂ = {result.root2}</p> : null}
              </div>
            ) : null}
            {input.mode === 'vertex' ? (
              <p className="text-xs text-muted-foreground">{result.vertexForm}</p>
            ) : null}
            {input.mode === 'axis' ? (
              <p className="text-xs text-muted-foreground">
                Vertical line through the vertex
              </p>
            ) : null}
            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter a, b, and c to calculate.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            aria-expanded={stepsOpen}
            onClick={() => setStepsOpen((v) => !v)}
          >
            <span>Step-by-step solution</span>
            {stepsOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>
          {stepsOpen ? (
            <ol className="space-y-1.5 border-t border-border px-3 py-2 text-xs text-muted-foreground">
              {result.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
