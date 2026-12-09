'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  type BesselFunctionFieldErrors,
  type BesselFunctionInput,
  type BesselFunctionResult,
  type NumberMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: BesselFunctionInput;
  errors: BesselFunctionFieldErrors;
  result: BesselFunctionResult | null;
  incomplete: boolean;
  onChange: (next: BesselFunctionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ExpandSection({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-white">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-medium text-accent"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        {open ? (
          <ChevronUp className="h-4 w-4" aria-hidden />
        ) : (
          <ChevronDown className="h-4 w-4" aria-hidden />
        )}
      </button>
      {open ? (
        <div className="border-t border-border px-3 py-3">{children}</div>
      ) : null}
    </div>
  );
}

export function BesselFunctionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [typeOpen, setTypeOpen] = useState(true);
  const [paramsOpen, setParamsOpen] = useState(true);
  const [stepsOpen, setStepsOpen] = useState(true);

  const setMode = (mode: NumberMode) => onChange({ ...input, mode });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <ExpandSection
        title="I want…"
        open={typeOpen}
        onToggle={() => setTypeOpen((v) => !v)}
      >
        <div className="space-y-2" role="radiogroup" aria-label="Number type">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="bessel-mode"
              className="h-4 w-4 accent-primary"
              checked={input.mode === 'real'}
              onChange={() => setMode('real')}
            />
            Real number
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="bessel-mode"
              className="h-4 w-4 accent-primary"
              checked={input.mode === 'complex'}
              onChange={() => setMode('complex')}
            />
            Complex number
          </label>
        </div>
      </ExpandSection>

      <ExpandSection
        title="Bessel function parameters"
        open={paramsOpen}
        onToggle={() => setParamsOpen((v) => !v)}
      >
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="bessel-order">
              Order (n)
            </label>
            <input
              id="bessel-order"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.order ? 'border-rose-400' : ''}`}
              value={input.order}
              placeholder="Enter order"
              aria-invalid={Boolean(errors.order)}
              onChange={(e) => onChange({ ...input, order: e.target.value })}
            />
            <FieldError message={errors.order} />
          </div>

          {input.mode === 'real' ? (
            <div>
              <label className={labelClass} htmlFor="bessel-x">
                x
              </label>
              <input
                id="bessel-x"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.x ? 'border-rose-400' : ''}`}
                value={input.x}
                placeholder="Enter x"
                aria-invalid={Boolean(errors.x)}
                onChange={(e) => onChange({ ...input, x: e.target.value })}
              />
              <FieldError message={errors.x} />
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="bessel-re">
                  Real part of x
                </label>
                <input
                  id="bessel-re"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.realPart ? 'border-rose-400' : ''}`}
                  value={input.realPart}
                  placeholder="a"
                  aria-invalid={Boolean(errors.realPart)}
                  onChange={(e) =>
                    onChange({ ...input, realPart: e.target.value })
                  }
                />
                <FieldError message={errors.realPart} />
              </div>
              <div>
                <label className={labelClass} htmlFor="bessel-im">
                  Imaginary part of x
                </label>
                <input
                  id="bessel-im"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.imagPart ? 'border-rose-400' : ''}`}
                  value={input.imagPart}
                  placeholder="b"
                  aria-invalid={Boolean(errors.imagPart)}
                  onChange={(e) =>
                    onChange({ ...input, imagPart: e.target.value })
                  }
                />
                <FieldError message={errors.imagPart} />
              </div>
            </div>
          )}
        </div>
      </ExpandSection>

      <div className={formulaClass}>
        {input.mode === 'real'
          ? 'Jₙ(x), Yₙ(x) for real x'
          : 'Jₙ(a+bi), Yₙ(a+bi)'}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <div className="mt-2 space-y-3">
            <div>
              <p className="text-xs text-muted-foreground">
                Bessel function of the first kind
              </p>
              <p className="overflow-x-auto text-lg font-semibold tabular-nums text-accent">
                J<sub>n</sub>(x) = {result.formattedJ}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Bessel function of the second kind
              </p>
              <p className="overflow-x-auto text-lg font-semibold tabular-nums text-accent">
                Y<sub>n</sub>(x) = {result.formattedY}
              </p>
              {result.yUnavailableReason ? (
                <p className="mt-1 text-xs text-amber-700">
                  {result.yUnavailableReason}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2 text-sm text-accent sm:grid-cols-2">
              <p>
                J<sub>n</sub>′(x) ={' '}
                <span className="font-medium tabular-nums">
                  {result.formattedJPrime}
                </span>
              </p>
              <p>
                Y<sub>n</sub>′(x) ={' '}
                <span className="font-medium tabular-nums">
                  {result.formattedYPrime}
                </span>
              </p>
            </div>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter the order and argument to calculate.'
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
