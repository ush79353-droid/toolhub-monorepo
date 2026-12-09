'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import type {
  ApFieldErrors,
  AssociativeInput,
  AssociativeOp,
  AssociativeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';
const successClass =
  'inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800';

interface Props {
  input: AssociativeInput;
  errors: ApFieldErrors;
  result: AssociativeResult | null;
  incomplete: boolean;
  onChange: (next: AssociativeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AssociativePropertyForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const isAdd = input.operation === 'addition';

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Verify the associative property of addition and multiplication. Enter
        three numbers and compare both groupings.
      </p>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <fieldset>
        <legend className={labelClass}>Use the associative property of</legend>
        <div className="flex flex-wrap gap-4 text-sm text-accent">
          {(
            [
              ['addition', 'Addition'],
              ['multiplication', 'Multiplication'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="ap-op"
                checked={input.operation === value}
                onChange={() =>
                  onChange({ ...input, operation: value as AssociativeOp })
                }
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={formulaClass}>
        <p className="font-medium">
          {isAdd
            ? '(a + b) + c = a + (b + c)'
            : '(a × b) × c = a × (b × c)'}
        </p>
      </div>

      <div className="rounded-xl border border-border bg-muted/20 p-3.5 space-y-3">
        <p className="text-sm font-semibold text-accent">Input</p>
        {(
          [
            ['a', 'a', 'Enter first number'],
            ['b', 'b', 'Enter second number'],
            ['c', 'c', 'Enter third number'],
          ] as const
        ).map(([key, label, placeholder]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`ap-${key}`}>
              {label}
            </label>
            <input
              id={`ap-${key}`}
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
              value={input[key]}
              placeholder={placeholder}
              onChange={(e) => onChange({ ...input, [key]: e.target.value })}
            />
            <FieldError message={errors[key]} />
          </div>
        ))}
      </div>

      <div className={groupClass}>
        <p className="text-xs font-medium text-muted-foreground">
          Expression preview
        </p>
        <p className="mt-1 font-medium text-primary">
          Left: {isAdd ? '(a + b) + c' : '(a × b) × c'}
        </p>
        <p className="font-medium text-primary">
          Right: {isAdd ? 'a + (b + c)' : 'a × (b × c)'}
        </p>
        {result ? (
          <p className="mt-2 text-sm tabular-nums text-accent">
            {result.lhsExpression} · {result.rhsExpression}
          </p>
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter a, b, and c to verify the property.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">Result</p>
            {result.equal ? (
              <p className="mt-2">
                <span className={successClass}>
                  Associative property verified · Equal results
                </span>
              </p>
            ) : null}
            <p className="mt-2 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <div className="mt-3 grid gap-2 text-sm text-accent sm:grid-cols-2">
              <div className={groupClass}>
                <p className="text-xs text-muted-foreground">LHS</p>
                <p className="tabular-nums">{result.lhsExpression}</p>
                <p className="font-semibold tabular-nums">
                  = {result.formattedLhs}
                </p>
              </div>
              <div className={groupClass}>
                <p className="text-xs text-muted-foreground">RHS</p>
                <p className="tabular-nums">{result.rhsExpression}</p>
                <p className="font-semibold tabular-nums">
                  = {result.formattedRhs}
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm tabular-nums text-accent">
              |LHS − RHS| = {result.difference === 0 ? '0' : result.difference}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </div>

          <div className="rounded-xl border border-border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
              onClick={() => setStepsOpen((v) => !v)}
              aria-expanded={stepsOpen}
            >
              Step-by-step solution
              {stepsOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {stepsOpen ? (
              <ol className="space-y-2 border-t border-border px-3.5 py-3 text-sm text-accent">
                {result.steps.map((step, i) => (
                  <li key={i} className={groupClass}>
                    {step}
                  </li>
                ))}
              </ol>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
