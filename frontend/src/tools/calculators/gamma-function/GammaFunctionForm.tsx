'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODE_LABELS, MODEL_NOTE } from './calculation';
import { GammaFunctionGraph } from './GammaFunctionGraph';
import {
  PRECISION_OPTIONS,
  type DecimalPrecision,
  type GammaFieldErrors,
  type GammaInput,
  type GammaMode,
  type GammaResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: GammaInput;
  errors: GammaFieldErrors;
  result: GammaResult | null;
  incomplete: boolean;
  onChange: (next: GammaInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function GammaFunctionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-medium text-accent">Calculator mode</p>
        <div className="grid grid-cols-2 gap-2">
          {(Object.keys(MODE_LABELS) as GammaMode[]).map((mode) => (
            <label
              key={mode}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="gamma-mode"
                className="accent-primary"
                checked={input.mode === mode}
                onChange={() => onChange({ ...input, mode })}
              />
              {MODE_LABELS[mode]}
            </label>
          ))}
        </div>
      </div>

      <div className={formulaClass}>
        <p className="font-medium">
          {input.mode === 'real' ? 'Γ(x)' : 'Γ(a + bi)'}
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Γ(z) = ∫₀^∞ t^(z−1) e^(−t) dt (Re z &gt; 0; continuation elsewhere)
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      {input.mode === 'real' ? (
        <div>
          <label className={labelClass} htmlFor="gamma-x">
            Argument (x)
            <InfoTooltip
              label="x"
              text="Real argument. Undefined at 0, −1, −2, …"
            />
          </label>
          <input
            id="gamma-x"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.x ? 'border-rose-400' : ''}`}
            value={input.x}
            placeholder="e.g. 5 or 1/2"
            onChange={(e) => onChange({ ...input, x: e.target.value })}
          />
          <FieldError message={errors.x} />
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="gamma-re">
              Real part (a)
              <InfoTooltip label="a" text="Real part of z = a + bi." />
            </label>
            <input
              id="gamma-re"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.re ? 'border-rose-400' : ''}`}
              value={input.re}
              placeholder="a"
              onChange={(e) => onChange({ ...input, re: e.target.value })}
            />
            <FieldError message={errors.re} />
          </div>
          <div>
            <label className={labelClass} htmlFor="gamma-im">
              Imaginary part (b)
              <InfoTooltip label="b" text="Imaginary part of z = a + bi." />
            </label>
            <input
              id="gamma-im"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.im ? 'border-rose-400' : ''}`}
              value={input.im}
              placeholder="b"
              onChange={(e) => onChange({ ...input, im: e.target.value })}
            />
            <FieldError message={errors.im} />
          </div>
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="gamma-prec">
          Precision (n)
          <InfoTooltip
            label="Precision"
            text="Decimal places for the displayed float64 result."
          />
        </label>
        <select
          id="gamma-prec"
          className={inputClass}
          value={input.precision}
          onChange={(e) =>
            onChange({
              ...input,
              precision: Number(e.target.value) as DecimalPrecision,
            })
          }
        >
          {PRECISION_OPTIONS.map((p) => (
            <option key={p} value={p}>
              {p} decimal places
            </option>
          ))}
        </select>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Result
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="text-xs text-muted-foreground">{result.inputLabel}</p>
            <p className="text-lg font-semibold tabular-nums overflow-x-auto">
              {result.primaryResult}
            </p>
            {result.isPole ? (
              <p className="text-destructive">
                Gamma function is undefined at non-positive integer arguments.
              </p>
            ) : (
              <>
                <p className="overflow-x-auto">
                  Displayed: {result.formattedResult}
                </p>
                {result.magnitude != null &&
                result.im != null &&
                Math.abs(result.im) > 1e-10 ? (
                  <p className="text-xs text-muted-foreground">
                    |Γ| ≈ {result.magnitude.toFixed(input.precision)}
                  </p>
                ) : null}
              </>
            )}
            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter an argument to calculate Γ.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      <GammaFunctionGraph
        variant="positive"
        highlightX={result?.highlightX}
        highlightY={result?.highlightY}
      />

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            onClick={() => setStepsOpen((o) => !o)}
            aria-expanded={stepsOpen}
          >
            Step-by-step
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
