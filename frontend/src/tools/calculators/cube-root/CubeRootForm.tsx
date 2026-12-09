'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { CubeRootGraph } from './CubeRootGraph';
import { MODEL_NOTE } from './calculation';
import type {
  CrFieldErrors,
  CubeRootInput,
  CubeRootResult,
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
const badgeOk =
  'inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800';
const badgeMuted =
  'inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700';

interface Props {
  input: CubeRootInput;
  errors: CrFieldErrors;
  result: CubeRootResult | null;
  incomplete: boolean;
  onChange: (next: CubeRootInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CubeRootForm({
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
        Find the real cube root ∛x of any number — positive, negative, zero, or
        decimal.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">∛x = y ⇔ y³ = x</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Defined for all real x · Math category
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="cr-x">
          Original number (x)
        </label>
        <input
          id="cr-x"
          type="text"
          inputMode="decimal"
          className={`${inputClass} ${errors.x ? 'border-rose-400' : ''}`}
          value={input.x}
          placeholder="Enter a number"
          onChange={(e) => onChange({ ...input, x: e.target.value })}
        />
        <FieldError message={errors.x} />
      </div>

      <div>
        <label className={labelClass} htmlFor="cr-root">
          Cube root of x
        </label>
        <input
          id="cr-root"
          type="text"
          readOnly
          className={readOnlyClass}
          value={result ? result.formattedRoot : ''}
          placeholder="∛x"
          aria-live="polite"
        />
      </div>

      <FieldError message={errors.form} />

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Please enter a number to calculate its cube root.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">
              Cube Root Result
            </p>
            <p className="mt-2 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <p className="mt-2 flex flex-wrap gap-2">
              <span className={result.isPerfectCube ? badgeOk : badgeMuted}>
                {result.isPerfectCube ? 'Perfect cube' : 'Not a perfect cube'}
              </span>
              {result.verified ? (
                <span className={badgeOk}>Verified</span>
              ) : null}
            </p>
            <div className="mt-3 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </div>

          <CubeRootGraph result={result} />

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
      ) : (
        <CubeRootGraph result={null} />
      )}
    </div>
  );
}
