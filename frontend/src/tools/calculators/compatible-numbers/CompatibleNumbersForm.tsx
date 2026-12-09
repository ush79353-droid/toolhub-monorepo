'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  OP_LABELS,
  type CnFieldErrors,
  type CompatibleInput,
  type CompatibleOp,
  type CompatibleResult,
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
const badgeClass =
  'inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800';

interface Props {
  input: CompatibleInput;
  errors: CnFieldErrors;
  result: CompatibleResult | null;
  incomplete: boolean;
  onChange: (next: CompatibleInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const OPS: CompatibleOp[] = [
  'addition',
  'subtraction',
  'multiplication',
  'division',
];

export function CompatibleNumbersForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Find nearby compatible numbers that make mental arithmetic easier, then
        compare the estimate with the exact result.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">Estimate with convenient nearby values</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Compatible ≠ always equivalent
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <fieldset>
        <legend className={labelClass}>
          What kind of compatible numbers would you like to find?
        </legend>
        <div className="flex flex-wrap gap-3 text-sm text-accent">
          {OPS.map((op) => (
            <label key={op} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="cn-op"
                checked={input.operation === op}
                onChange={() => onChange({ ...input, operation: op })}
              />
              {OP_LABELS[op]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="cn-a">
            First number (a)
          </label>
          <input
            id="cn-a"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
            value={input.a}
            placeholder="Enter first number"
            onChange={(e) => onChange({ ...input, a: e.target.value })}
          />
          <FieldError message={errors.a} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cn-b">
            Second number (b)
          </label>
          <input
            id="cn-b"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
            value={input.b}
            placeholder="Enter second number"
            onChange={(e) => onChange({ ...input, b: e.target.value })}
          />
          <FieldError message={errors.b} />
        </div>
      </div>

      <FieldError message={errors.form} />

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Please enter both numbers.
        </p>
      ) : null}

      <div className={outClass}>
        <p className="text-xs font-medium text-muted-foreground">
          Compatible Numbers Result
        </p>
        {!result || incomplete ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter two numbers to generate compatible values.
          </p>
        ) : (
          <>
            <p className="mt-2 text-sm text-accent">
              Original: {result.originalExpression}
            </p>
            <p className="mt-1 text-sm text-accent">
              Compatible: {result.compatibleExpression}
            </p>
            <p className="mt-2 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <p className="mt-2">
              <span className={badgeClass}>
                Estimated result: {result.formattedEstimated}
              </span>
            </p>
            <div className="mt-3 space-y-1 text-sm text-accent">
              <p className="tabular-nums">
                Exact: {result.originalExpression} = {result.formattedExact}
              </p>
              <p className="tabular-nums">
                Difference: |{result.formattedEstimated} −{' '}
                {result.formattedExact}| = {result.formattedAbsError}
              </p>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
            {result.alternatives.length > 0 ? (
              <div className="mt-3 space-y-1 text-sm text-accent">
                <p className="font-medium">Other suggestions</p>
                {result.alternatives.map((alt) => (
                  <p key={alt.label} className="tabular-nums text-muted-foreground">
                    {alt.label}
                  </p>
                ))}
              </div>
            ) : null}
          </>
        )}
      </div>

      {result && !incomplete ? (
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
      ) : null}
    </div>
  );
}
