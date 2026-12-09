'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { METHOD_LABELS, MODEL_NOTE } from './calculation';
import {
  type DivisionMethod,
  type PdFieldErrors,
  type PolynomialDivisionInput,
  type PolynomialDivisionResult,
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
  input: PolynomialDivisionInput;
  errors: PdFieldErrors;
  result: PolynomialDivisionResult | null;
  incomplete: boolean;
  onChange: (next: PolynomialDivisionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PolynomialDivisionForm({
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
        Divide polynomials online and calculate the quotient and remainder with
        detailed step-by-step solutions.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">P(x) ÷ D(x) = ?</p>
        <p className="mt-1 text-xs text-muted-foreground">
          P(x) = D(x)·Q(x) + R(x), with deg(R) &lt; deg(D)
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="pd-dividend">
          Dividend polynomial P(x)
        </label>
        <input
          id="pd-dividend"
          type="text"
          className={`${inputClass} ${errors.dividend ? 'border-rose-400' : ''}`}
          value={input.dividend}
          placeholder="Enter dividend polynomial"
          aria-invalid={Boolean(errors.dividend)}
          onChange={(e) => onChange({ ...input, dividend: e.target.value })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Enter the polynomial you want to divide. Example: 2x^3+3x^2-5x+6
        </p>
        <FieldError message={errors.dividend} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pd-divisor">
          Divisor polynomial D(x)
        </label>
        <input
          id="pd-divisor"
          type="text"
          className={`${inputClass} ${errors.divisor ? 'border-rose-400' : ''}`}
          value={input.divisor}
          placeholder="Enter divisor polynomial"
          aria-invalid={Boolean(errors.divisor)}
          onChange={(e) => onChange({ ...input, divisor: e.target.value })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Enter the polynomial you want to divide by. Example: x+2
        </p>
        <FieldError message={errors.divisor} />
      </div>

      <div>
        <p className="mb-2 text-xs font-medium text-accent">Division method</p>
        <div className="grid grid-cols-1 gap-2" role="radiogroup">
          {(Object.keys(METHOD_LABELS) as DivisionMethod[]).map((method) => (
            <label
              key={method}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="pd-method"
                className="accent-primary"
                checked={input.method === method}
                onChange={() => onChange({ ...input, method })}
              />
              {METHOD_LABELS[method]}
            </label>
          ))}
        </div>
        {result?.syntheticBlockedReason ? (
          <p className={`mt-2 ${calloutClass}`}>{result.syntheticBlockedReason}</p>
        ) : null}
        <FieldError message={errors.method} />
      </div>

      <div className={outClass} aria-live="polite">
        {result ? (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Polynomial Division Result
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Method: {result.methodLabel}
            </p>
            <p className="mt-3 overflow-x-auto text-sm">
              <span className="font-medium text-accent">Quotient Q(x):</span>{' '}
              {result.quotientFormatted}
            </p>
            <p className="mt-1 overflow-x-auto text-sm">
              <span className="font-medium text-accent">Remainder R(x):</span>{' '}
              {result.remainderFormatted}
            </p>
            <p className="mt-3 overflow-x-auto text-lg font-semibold tabular-nums text-accent sm:text-xl">
              {result.expression}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              deg(Q) ={' '}
              {result.quotientDegree < 0 ? '—' : result.quotientDegree}
              {' · '}
              deg(R) ={' '}
              {result.remainderDegree < 0 ? '—' : result.remainderDegree}
              {result.exact ? ' · exact division' : ''}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.verificationNote}
            </p>
            {result.synthetic ? (
              <div className="mt-3 overflow-x-auto text-xs text-muted-foreground">
                <p className="font-medium text-accent">
                  Synthetic table (r = {result.synthetic.r})
                </p>
                <p>Coeffs: {result.synthetic.coeffs.join(', ')}</p>
                <p>
                  × row:{' '}
                  {result.synthetic.multiplyRow
                    .map((v) => (v == null ? '—' : v))
                    .join(', ')}
                </p>
                <p>Σ row: {result.synthetic.addRow.join(', ')}</p>
              </div>
            ) : null}
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {incomplete
              ? 'Enter dividend and divisor polynomials.'
              : errors.dividend || errors.divisor || errors.form
                ? errors.dividend || errors.divisor || errors.form
                : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>
      {errors.form ? <FieldError message={errors.form} /> : null}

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
