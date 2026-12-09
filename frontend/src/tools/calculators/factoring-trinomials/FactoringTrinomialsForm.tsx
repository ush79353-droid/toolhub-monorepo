'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  METHOD_LABELS,
  MODEL_NOTE,
  formatPolynomial,
  parseNumber,
} from './calculation';
import {
  type FactoringFieldErrors,
  type FactoringMethod,
  type FactoringTrinomialsInput,
  type FactoringTrinomialsResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-3.5 py-3 text-sm text-accent';

const METHODS: FactoringMethod[] = [
  'auto',
  'inspection',
  'ac',
  'grouping',
  'perfect-square',
];

interface Props {
  input: FactoringTrinomialsInput;
  errors: FactoringFieldErrors;
  result: FactoringTrinomialsResult | null;
  incomplete: boolean;
  onChange: (next: FactoringTrinomialsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FactoringTrinomialsForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  const aN = parseNumber(input.a);
  const bN = parseNumber(input.b);
  const cN = parseNumber(input.c);
  const preview =
    aN != null && bN != null && cN != null
      ? formatPolynomial(aN, bN, cN)
      : 'ax² + bx + c';

  return (
    <div className="space-y-4">
      <div className={formulaClass}>
        <p className="font-medium">ax² + bx + c</p>
        <p className="mt-1 overflow-x-auto text-xs text-muted-foreground">
          Live: {preview}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {(
          [
            ['a', 'Leading coefficient (≠ 0)'],
            ['b', 'Linear coefficient'],
            ['c', 'Constant term'],
          ] as const
        ).map(([key, tip]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`ft-${key}`}>
              Coefficient {key}
              <InfoTooltip label={key} text={tip} />
            </label>
            <input
              id={`ft-${key}`}
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
              value={input[key]}
              placeholder={`Enter coefficient ${key}`}
              aria-invalid={Boolean(errors[key])}
              onChange={(e) => onChange({ ...input, [key]: e.target.value })}
            />
            <FieldError message={errors[key]} />
          </div>
        ))}
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-accent">Factoring method</p>
        <div className="grid grid-cols-1 gap-2">
          {METHODS.map((method) => (
            <label
              key={method}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ft-method"
                className="accent-primary"
                checked={input.method === method}
                onChange={() => onChange({ ...input, method })}
              />
              {METHOD_LABELS[method]}
            </label>
          ))}
        </div>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Factored expression
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="overflow-x-auto font-medium">{result.polynomial}</p>
            <p className="text-lg font-semibold tabular-nums overflow-x-auto">
              {result.factored}
            </p>
            <p className="text-xs text-muted-foreground">
              Method: {result.methodLabel}
            </p>
            <p>{result.explanation}</p>
            <p className="text-xs">{result.rootsNote}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter a, b, and c to factor.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result ? (
        <div className={calloutClass}>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Verification
          </p>
          <p className="mt-1">{result.verificationNote}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            D = {result.discriminant} · Factorable over rationals:{' '}
            {result.factorable ? 'yes' : 'no'}
          </p>
        </div>
      ) : null}

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            onClick={() => setStepsOpen((o) => !o)}
            aria-expanded={stepsOpen}
          >
            Step-by-step solution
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
