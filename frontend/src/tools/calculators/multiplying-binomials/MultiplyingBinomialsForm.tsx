'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { formatBinomial, MODEL_NOTE } from './calculation';
import {
  type MbFieldErrors,
  type MultiplyingBinomialsInput,
  type MultiplyingBinomialsResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const sectionClass = 'rounded-xl border border-border bg-white px-3.5 py-3';

interface Props {
  input: MultiplyingBinomialsInput;
  errors: MbFieldErrors;
  result: MultiplyingBinomialsResult | null;
  incomplete: boolean;
  onChange: (next: MultiplyingBinomialsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function MultiplyingBinomialsForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [firstOpen, setFirstOpen] = useState(true);
  const [secondOpen, setSecondOpen] = useState(true);
  const [resultOpen, setResultOpen] = useState(true);
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <div className={formulaClass}>
        <p className="font-medium">(a₁x + b₁)(a₂x + b₂)</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {result
            ? result.productDisplay
            : 'Live preview appears when all four coefficients are set'}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => setFirstOpen((o) => !o)}
          aria-expanded={firstOpen}
        >
          First binomial — a₁x + b₁
          {firstOpen ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {firstOpen ? (
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="mb-a1">
                a₁
                <InfoTooltip
                  label="a₁"
                  text="Coefficient of x in the first binomial."
                />
              </label>
              <input
                id="mb-a1"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.a1 ? 'border-rose-400' : ''}`}
                value={input.a1}
                placeholder="3"
                onChange={(e) => onChange({ ...input, a1: e.target.value })}
              />
              <FieldError message={errors.a1} />
            </div>
            <div>
              <label className={labelClass} htmlFor="mb-b1">
                b₁
                <InfoTooltip
                  label="b₁"
                  text="Constant term of the first binomial."
                />
              </label>
              <input
                id="mb-b1"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.b1 ? 'border-rose-400' : ''}`}
                value={input.b1}
                placeholder="-2"
                onChange={(e) => onChange({ ...input, b1: e.target.value })}
              />
              <FieldError message={errors.b1} />
            </div>
            {result ? (
              <p className="col-span-2 text-xs text-muted-foreground">
                = {formatBinomial(result.a1, result.b1)}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => setSecondOpen((o) => !o)}
          aria-expanded={secondOpen}
        >
          Second binomial — a₂x + b₂
          {secondOpen ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {secondOpen ? (
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="mb-a2">
                a₂
                <InfoTooltip
                  label="a₂"
                  text="Coefficient of x in the second binomial."
                />
              </label>
              <input
                id="mb-a2"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.a2 ? 'border-rose-400' : ''}`}
                value={input.a2}
                placeholder="1"
                onChange={(e) => onChange({ ...input, a2: e.target.value })}
              />
              <FieldError message={errors.a2} />
            </div>
            <div>
              <label className={labelClass} htmlFor="mb-b2">
                b₂
                <InfoTooltip
                  label="b₂"
                  text="Constant term of the second binomial."
                />
              </label>
              <input
                id="mb-b2"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.b2 ? 'border-rose-400' : ''}`}
                value={input.b2}
                placeholder="5"
                onChange={(e) => onChange({ ...input, b2: e.target.value })}
              />
              <FieldError message={errors.b2} />
            </div>
            {result ? (
              <p className="col-span-2 text-xs text-muted-foreground">
                = {formatBinomial(result.a2, result.b2)}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter all four coefficients to expand the product.
        </p>
      ) : null}

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => setResultOpen((o) => !o)}
          aria-expanded={resultOpen}
        >
          Result — c₁x² + c₂x + c₃
          {resultOpen ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </button>
        {resultOpen ? (
          <div className="mt-3 space-y-3">
            {result ? (
              <>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <div className="rounded-lg border border-border px-3 py-2">
                    <p className="text-xs text-muted-foreground">c₁ = a₁a₂</p>
                    <p className="font-semibold tabular-nums text-accent">
                      {result.formattedC1}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border px-3 py-2">
                    <p className="text-xs text-muted-foreground">
                      c₂ = a₁b₂ + a₂b₁
                    </p>
                    <p className="font-semibold tabular-nums text-accent">
                      {result.formattedC2}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border px-3 py-2">
                    <p className="text-xs text-muted-foreground">c₃ = b₁b₂</p>
                    <p className="font-semibold tabular-nums text-accent">
                      {result.formattedC3}
                    </p>
                  </div>
                </div>
                <div className={outClass}>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Expanded polynomial
                  </p>
                  <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
                    {result.polynomial}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {result.explanation}
                  </p>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">
                Coefficients appear when inputs are complete.
              </p>
            )}
          </div>
        ) : null}
      </div>

      {result ? (
        <div className={sectionClass}>
          <button
            type="button"
            className="flex w-full items-center justify-between text-sm font-semibold text-accent"
            onClick={() => setStepsOpen((o) => !o)}
            aria-expanded={stepsOpen}
          >
            Step-by-step solution (FOIL)
            {stepsOpen ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {stepsOpen ? (
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-accent">
              {result.foilSteps.map((s, i) => (
                <li key={i}>
                  <span className="font-medium">{s.label}</span> — {s.detail}
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
