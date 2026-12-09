'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import type {
  FltFieldErrors,
  FltInput,
  FltResult,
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

interface Props {
  input: FltInput;
  errors: FltFieldErrors;
  result: FltResult | null;
  incomplete: boolean;
  onChange: (next: FltInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FermatsLittleTheoremForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<FltInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Verify Fermat&apos;s Little Theorem for integer a and prime p using exact
        modular exponentiation.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">a^(p−1) ≡ 1 (mod p)</p>
        <p className="mt-1 text-xs text-muted-foreground">
          p prime · gcd(a,p)=1 · also a^p ≡ a (mod p) always for prime p
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="flt-a">
          Integer (a)
        </label>
        <input
          id="flt-a"
          type="text"
          inputMode="numeric"
          className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
          value={input.a}
          placeholder="Enter integer a"
          onChange={(e) => set({ a: e.target.value })}
        />
        <FieldError message={errors.a} />
      </div>

      <div>
        <label className={labelClass} htmlFor="flt-p">
          Prime number (p)
        </label>
        <input
          id="flt-p"
          type="text"
          inputMode="numeric"
          className={`${inputClass} ${errors.p ? 'border-rose-400' : ''}`}
          value={input.p}
          placeholder="Enter prime p"
          onChange={(e) => set({ p: e.target.value })}
        />
        <FieldError message={errors.p} />
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter a and a prime p to evaluate the theorem.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">
              Theorem result
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            {result.verifiedBadge === 'verified' ? (
              <p className="mt-2 inline-flex rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                Theorem verified
              </p>
            ) : result.verifiedBadge === 'general' ? (
              <p className="mt-2 inline-flex rounded-md bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
                General form (coprimality not met)
              </p>
            ) : (
              <p className="mt-2 inline-flex rounded-md bg-rose-100 px-2 py-0.5 text-xs font-medium text-rose-800">
                Unexpected result
              </p>
            )}
            <div className="mt-2 space-y-1 text-sm text-accent">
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

          <div className="rounded-xl border border-border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
              onClick={() => setStepsOpen((v) => !v)}
              aria-expanded={stepsOpen}
            >
              Step-by-step calculation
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
      ) : null}
    </div>
  );
}
