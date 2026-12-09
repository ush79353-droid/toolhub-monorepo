'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import type {
  AddFieldErrors,
  AdditionInput,
  AdditionResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const readOnlyClass =
  'h-11 w-full rounded-lg border border-border bg-muted/40 px-3 text-sm tabular-nums text-accent outline-none';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: AdditionInput;
  errors: AddFieldErrors;
  result: AdditionResult | null;
  incomplete: boolean;
  onChange: (next: AdditionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AdditionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [exprOpen, setExprOpen] = useState(true);
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Add two numbers instantly — integers, decimals, and negatives — with a
        decimal-safe sum.
      </p>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="rounded-xl border border-border">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
          onClick={() => setExprOpen((v) => !v)}
          aria-expanded={exprOpen}
        >
          A + B = C
          {exprOpen ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {exprOpen ? (
          <div className="space-y-3 border-t border-border px-3.5 py-3">
            <div className={formulaClass}>
              <p className="font-medium">C = A + B</p>
              <p className="mt-1 text-xs text-muted-foreground">
                A and B are addends · C is the sum
              </p>
            </div>
            <div>
              <label className={labelClass} htmlFor="add-a">
                First number (A)
              </label>
              <input
                id="add-a"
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
              <label className={labelClass} htmlFor="add-b">
                Second number (B)
              </label>
              <input
                id="add-b"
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
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass}>
        <p className="text-xs font-medium text-muted-foreground">Result</p>
        <p className="mt-1 text-sm font-medium text-accent">Sum (C)</p>
        {incomplete || !result ? (
          <p className="mt-1 text-sm text-muted-foreground">
            Enter both numbers to see the sum.
          </p>
        ) : (
          <>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
              {result.formattedSum}
            </p>
            <div className="mt-3 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            <input
              type="text"
              readOnly
              className={`${readOnlyClass} mt-3`}
              value={result.formattedSum}
              aria-label="Sum C"
            />
          </>
        )}
      </div>

      {result ? (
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
