'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  formatBinomialDisplay,
  formatNum,
  MODEL_NOTE,
  parseNumber,
} from './calculation';
import {
  type SobFieldErrors,
  type SquareOfBinomialInput,
  type SquareOfBinomialResult,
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

interface Props {
  input: SquareOfBinomialInput;
  errors: SobFieldErrors;
  result: SquareOfBinomialResult | null;
  incomplete: boolean;
  onChange: (next: SquareOfBinomialInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function livePreview(input: SquareOfBinomialInput): string | null {
  const a = parseNumber(input.a);
  const b = parseNumber(input.b);
  if (input.mode === 'simple') {
    if (a == null || b == null) return null;
    return formatBinomialDisplay(a, b, input.form, false);
  }
  if (a == null || b == null) return null;
  return formatBinomialDisplay(a, b, 'sum', true);
}

export function SquareOfBinomialForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const preview = livePreview(input);

  return (
    <div className="space-y-4">
      <div>
        <p className="text-[13px] font-medium text-accent">
          What would you like to do?
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Choose the calculation that you would like to perform.
        </p>
        <div className="mt-2 space-y-1.5" role="radiogroup">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="sob-mode"
              className="accent-primary"
              checked={input.mode === 'simple'}
              onChange={() =>
                onChange({
                  ...input,
                  mode: 'simple',
                  a: input.mode === 'simple' ? input.a : '3',
                  b: input.mode === 'simple' ? input.b : '2',
                  solveUnknown: false,
                })
              }
            />
            Simple binomial expansion
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="sob-mode"
              className="accent-primary"
              checked={input.mode === 'linear'}
              onChange={() =>
                onChange({
                  ...input,
                  mode: 'linear',
                  a: input.mode === 'linear' ? input.a : '2',
                  b: input.mode === 'linear' ? input.b : '3',
                  solveUnknown: false,
                })
              }
            />
            Expansion of (ax + b)² given a and b
          </label>
        </div>
      </div>

      <div className={formulaClass}>
        <p className="font-medium">
          {input.mode === 'simple'
            ? input.form === 'sum'
              ? '(a + b)² = a² + 2ab + b²'
              : '(a − b)² = a² − 2ab + b²'
            : '(ax + b)² = a²x² + 2abx + b²'}
        </p>
        {preview ? (
          <p className="mt-1 text-xs tabular-nums text-muted-foreground">
            Preview: {preview}
          </p>
        ) : null}
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      {input.mode === 'simple' ? (
        <>
          <div>
            <p className="mb-2 text-[13px] font-medium text-accent">
              What is the form of your binomial?
            </p>
            <div className="space-y-1.5" role="radiogroup">
              <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
                <input
                  type="radio"
                  name="sob-form"
                  className="accent-primary"
                  checked={input.form === 'sum'}
                  onChange={() => onChange({ ...input, form: 'sum' })}
                />
                (a + b)²
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
                <input
                  type="radio"
                  name="sob-form"
                  className="accent-primary"
                  checked={input.form === 'diff'}
                  onChange={() => onChange({ ...input, form: 'diff' })}
                />
                (a − b)²
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="sob-a">
                First term a
                <InfoTooltip label="a" text="First term of the binomial." />
              </label>
              <input
                id="sob-a"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
                value={input.a}
                placeholder="3"
                onChange={(e) => onChange({ ...input, a: e.target.value })}
              />
              <FieldError message={errors.a} />
            </div>
            <div>
              <label className={labelClass} htmlFor="sob-b">
                Second term b
                <InfoTooltip label="b" text="Second term of the binomial." />
              </label>
              <input
                id="sob-b"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
                value={input.b}
                placeholder="2"
                onChange={(e) => onChange({ ...input, b: e.target.value })}
              />
              <FieldError message={errors.b} />
            </div>
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sob-la">
              a — Coefficient of x
            </label>
            <input
              id="sob-la"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
              value={input.a}
              placeholder="2"
              onChange={(e) => onChange({ ...input, a: e.target.value })}
            />
            <FieldError message={errors.a} />
          </div>
          <div>
            <label className={labelClass} htmlFor="sob-lb">
              b — Constant term
            </label>
            <input
              id="sob-lb"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
              value={input.b}
              placeholder="3"
              onChange={(e) => onChange({ ...input, b: e.target.value })}
            />
            <FieldError message={errors.b} />
          </div>
        </div>
      )}

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="accent-primary"
          checked={input.solveUnknown}
          onChange={(e) =>
            onChange({ ...input, solveUnknown: e.target.checked })
          }
        />
        Solve for the unknown variable
      </label>

      {input.solveUnknown ? (
        <div className={`space-y-3 ${calloutClass}`}>
          <p className="text-xs text-muted-foreground">
            One known term alone is not enough. Provide m and/or a constant /
            square result.
          </p>
          <div>
            <p className="mb-1.5 text-[13px] font-medium text-accent">
              Which variable is unknown?
            </p>
            <div className="flex gap-4">
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="sob-target"
                  className="accent-primary"
                  checked={input.solveTarget === 'a'}
                  onChange={() => onChange({ ...input, solveTarget: 'a' })}
                />
                a
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="sob-target"
                  className="accent-primary"
                  checked={input.solveTarget === 'b'}
                  onChange={() => onChange({ ...input, solveTarget: 'b' })}
                />
                b
              </label>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="sob-m">
                Middle coefficient m
              </label>
              <input
                id="sob-m"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.middleM ? 'border-rose-400' : ''}`}
                value={input.middleM}
                placeholder={input.mode === 'linear' ? '2ab' : '±2ab'}
                onChange={(e) =>
                  onChange({ ...input, middleM: e.target.value })
                }
              />
              <FieldError message={errors.middleM} />
            </div>
            <div>
              <label className={labelClass} htmlFor="sob-c">
                {input.mode === 'linear'
                  ? 'Constant c = b²'
                  : 'Square result N'}
              </label>
              <input
                id="sob-c"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.constantC ? 'border-rose-400' : ''}`}
                value={input.constantC}
                placeholder={input.mode === 'linear' ? 'b²' : '(a±b)²'}
                onChange={(e) =>
                  onChange({ ...input, constantC: e.target.value })
                }
              />
              <FieldError message={errors.constantC} />
            </div>
          </div>
        </div>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Result
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="text-lg font-semibold tabular-nums sm:text-xl">
              {result.primaryResult}
            </p>
            <p>
              <span className="text-xs text-muted-foreground">Original: </span>
              {result.original}
            </p>
            <p className="text-xs text-muted-foreground">{result.identity}</p>
            <p className="text-xs tabular-nums text-muted-foreground">
              Substitute: {result.substitution}
            </p>
            <div className={formulaClass}>
              <span className="text-xs font-medium text-muted-foreground">
                Final answer
              </span>
              <p className="mt-1 font-semibold tabular-nums">
                {result.expanded}
              </p>
            </div>
            {result.solvedValues.length ? (
              <p className="text-xs">
                Solved: {result.solvedValues.join(', ')}
              </p>
            ) : null}
            {result.a2 != null && result.middle != null && result.b2 != null ? (
              <p className="text-xs text-muted-foreground">
                a² = {formatNum(result.a2)} · middle ={' '}
                {formatNum(result.middle)} · b² = {formatNum(result.b2)}
              </p>
            ) : null}
            <p>{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter the binomial terms to expand.'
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
