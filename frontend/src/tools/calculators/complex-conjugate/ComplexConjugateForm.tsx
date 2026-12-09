'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import { ComplexPlaneChart } from './ComplexPlaneChart';
import {
  type ComplexConjugateFieldErrors,
  type ComplexConjugateInput,
  type ComplexConjugateResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: ComplexConjugateInput;
  errors: ComplexConjugateFieldErrors;
  result: ComplexConjugateResult | null;
  incomplete: boolean;
  onChange: (next: ComplexConjugateInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ComplexConjugateForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-sm font-medium text-accent">Complex number calculator</p>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="cc-real">
            Real part (a)
            <InfoTooltip label="Real part" text="Real component of z = a + bi." />
          </label>
          <input
            id="cc-real"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.real ? 'border-rose-400' : ''}`}
            value={input.real}
            placeholder="a"
            aria-invalid={Boolean(errors.real)}
            onChange={(e) => onChange({ ...input, real: e.target.value })}
          />
          <FieldError message={errors.real} />
        </div>
        <div>
          <label className={labelClass} htmlFor="cc-imag">
            Imaginary part (b)
            <InfoTooltip
              label="Imaginary part"
              text="Coefficient of i in z = a + bi."
            />
          </label>
          <input
            id="cc-imag"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.imag ? 'border-rose-400' : ''}`}
            value={input.imag}
            placeholder="b"
            aria-invalid={Boolean(errors.imag)}
            onChange={(e) => onChange({ ...input, imag: e.target.value })}
          />
          <FieldError message={errors.imag} />
        </div>
      </div>

      <div className={formulaClass}>
        z = a + bi → z̄ = a − bi
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Complex conjugate
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p>
              Original:{' '}
              <span className="font-semibold tabular-nums">
                z = {result.formattedZ}
              </span>
            </p>
            <p className="text-lg font-semibold tabular-nums">
              z̄ = {result.formattedConj}
            </p>
            <div className="grid gap-1 text-xs sm:grid-cols-2">
              <p>Real part: {result.conjReal}</p>
              <p>Imaginary part: {result.conjImag}</p>
              <p>z + z̄ = {result.sum}</p>
              <p>z − z̄ = {result.difference}</p>
              <p>z · z̄ = {result.product}</p>
              <p>|z| = {result.formattedModulus}</p>
            </div>
            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter real and/or imaginary parts to calculate the conjugate.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result ? (
        <ComplexPlaneChart
          real={result.real}
          imag={result.imag}
          conjImag={result.conjImag}
        />
      ) : null}

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            aria-expanded={stepsOpen}
            onClick={() => setStepsOpen((v) => !v)}
          >
            <span>How was this calculated?</span>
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
