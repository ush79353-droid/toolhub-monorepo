'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  formatLinearEquation,
  MODEL_NOTE,
  parseNumber,
} from './calculation';
import {
  type SubFieldErrors,
  type SubstitutionInput,
  type SubstitutionResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: SubstitutionInput;
  errors: SubFieldErrors;
  result: SubstitutionResult | null;
  incomplete: boolean;
  onChange: (next: SubstitutionInput) => void;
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
  placeholder,
  onChange,
}: {
  id: string;
  label: string;
  tip: string;
  value: string;
  error?: string;
  placeholder: string;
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
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        onChange={(e) => onChange(e.target.value)}
      />
      <FieldError message={error} />
    </div>
  );
}

function previewEq(
  a: string,
  b: string,
  c: string,
  precision: number,
): string | null {
  const aa = parseNumber(a);
  const bb = parseNumber(b);
  const cc = parseNumber(c);
  if (aa == null || bb == null || cc == null) return null;
  return formatLinearEquation(aa, bb, cc, precision);
}

export function SubstitutionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const preview1 = previewEq(input.a1, input.b1, input.c1, input.precision);
  const preview2 = previewEq(input.a2, input.b2, input.c2, input.precision);

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        We solve the system of linear equations by expressing one variable in
        terms of another and substituting it into the second equation.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">a₁x + b₁y = c₁</p>
        <p className="font-medium">a₂x + b₂y = c₂</p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <p className="mb-2 text-sm font-medium text-accent">First equation</p>
        <p className="mb-2 text-xs text-muted-foreground">a₁x + b₁y = c₁</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <CoeffField
            id="sm-a1"
            label="a₁"
            tip="Coefficient of x in the first equation."
            value={input.a1}
            error={errors.a1}
            placeholder="2"
            onChange={(a1) => onChange({ ...input, a1 })}
          />
          <CoeffField
            id="sm-b1"
            label="b₁"
            tip="Coefficient of y in the first equation."
            value={input.b1}
            error={errors.b1}
            placeholder="3"
            onChange={(b1) => onChange({ ...input, b1 })}
          />
          <CoeffField
            id="sm-c1"
            label="c₁"
            tip="Constant on the right side of the first equation."
            value={input.c1}
            error={errors.c1}
            placeholder="12"
            onChange={(c1) => onChange({ ...input, c1 })}
          />
        </div>
        {preview1 ? (
          <p className="mt-2 text-sm font-medium tabular-nums text-accent">
            {preview1}
          </p>
        ) : null}
      </div>

      <div>
        <p className="mb-2 text-sm font-medium text-accent">Second equation</p>
        <p className="mb-2 text-xs text-muted-foreground">a₂x + b₂y = c₂</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <CoeffField
            id="sm-a2"
            label="a₂"
            tip="Coefficient of x in the second equation."
            value={input.a2}
            error={errors.a2}
            placeholder="1"
            onChange={(a2) => onChange({ ...input, a2 })}
          />
          <CoeffField
            id="sm-b2"
            label="b₂"
            tip="Coefficient of y in the second equation."
            value={input.b2}
            error={errors.b2}
            placeholder="−1"
            onChange={(b2) => onChange({ ...input, b2 })}
          />
          <CoeffField
            id="sm-c2"
            label="c₂"
            tip="Constant on the right side of the second equation."
            value={input.c2}
            error={errors.c2}
            placeholder="1"
            onChange={(c2) => onChange({ ...input, c2 })}
          />
        </div>
        {preview2 ? (
          <p className="mt-2 text-sm font-medium tabular-nums text-accent">
            {preview2}
          </p>
        ) : null}
      </div>

      <div className="rounded-lg border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen((v) => !v)}
        >
          <span>Step-by-step solution settings</span>
          {settingsOpen ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden />
          )}
        </button>
        {settingsOpen ? (
          <div className="border-t border-border px-3 py-3">
            <label className={labelClass} htmlFor="sm-precision">
              Precision of calculations
            </label>
            <select
              id="sm-precision"
              className={inputClass}
              value={input.precision}
              onChange={(e) =>
                onChange({ ...input, precision: Number(e.target.value) })
              }
            >
              {Array.from({ length: 13 }, (_, i) => (
                <option key={i} value={i}>
                  {i} decimal place{i === 1 ? '' : 's'}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Result
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="text-xs font-medium text-muted-foreground">
              {result.kindLabel}
            </p>
            <p className="text-lg font-semibold tabular-nums sm:text-xl">
              {result.primaryResult}
            </p>
            <p className="text-xs text-muted-foreground">{result.eq1}</p>
            <p className="text-xs text-muted-foreground">{result.eq2}</p>
            {result.formattedX != null && result.formattedY != null ? (
              <div className={formulaClass}>
                <p>
                  x = {result.formattedX}
                  <br />
                  y = {result.formattedY}
                </p>
              </div>
            ) : null}
            {result.verification ? (
              <p className="text-xs text-muted-foreground">
                {result.verification}
              </p>
            ) : null}
            <p>{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter all six coefficients to solve by substitution.'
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
