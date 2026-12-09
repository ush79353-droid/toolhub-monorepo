'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  VIEW_LABELS,
  type FacFieldErrors,
  type FactorInput,
  type FactorResult,
  type FactorView,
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
  input: FactorInput;
  errors: FacFieldErrors;
  result: FactorResult | null;
  incomplete: boolean;
  onChange: (next: FactorInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const VIEWS: FactorView[] = ['all', 'pairs', 'primes', 'factorization'];

export function FactorForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<FactorInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Find all positive factors, factor pairs, and the prime factorization of
        an integer.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">a is a factor of n ⟺ n mod a = 0</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Positive divisors of |n| · trial up to √|n|
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="fac-n">
          Enter a number
        </label>
        <input
          id="fac-n"
          type="text"
          inputMode="numeric"
          className={`${inputClass} ${errors.n ? 'border-rose-400' : ''}`}
          value={input.n}
          placeholder="Enter an integer"
          onChange={(e) => set({ n: e.target.value })}
        />
        <FieldError message={errors.n} />
      </div>

      <fieldset>
        <legend className={labelClass}>Focus result</legend>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-accent">
          {VIEWS.map((view) => (
            <label key={view} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="fac-view"
                checked={input.view === view}
                onChange={() => set({ view })}
              />
              {VIEW_LABELS[view]}
            </label>
          ))}
        </div>
      </fieldset>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter an integer to calculate its factors.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">
              Factors of your number
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.infiniteFactors
                ? result.primaryResult
                : result.primaryResult}
            </p>
            <p className="mt-2 text-sm text-accent">{result.classLabel}</p>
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

          {!result.infiniteFactors &&
          (input.view === 'all' || input.view === 'pairs') ? (
            <div className="overflow-x-auto rounded-xl border border-border">
              <p className="border-b border-border bg-muted/40 px-3 py-2 text-sm font-medium text-accent">
                Factor pairs
              </p>
              <table className="w-full min-w-[14rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="px-3 py-2 font-medium">a</th>
                    <th className="px-3 py-2 font-medium">b</th>
                    <th className="px-3 py-2 font-medium">Product</th>
                  </tr>
                </thead>
                <tbody>
                  {result.pairs.map((p) => (
                    <tr key={p.label} className="border-b border-border/60">
                      <td className="px-3 py-1.5 tabular-nums">{p.a}</td>
                      <td className="px-3 py-1.5 tabular-nums">{p.b}</td>
                      <td className="px-3 py-1.5 tabular-nums">
                        {p.label} = {result.absolute}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          {!result.infiniteFactors &&
          (input.view === 'primes' ||
            input.view === 'factorization' ||
            input.view === 'all') ? (
            <div className={formulaClass}>
              <p className="text-xs text-muted-foreground">Prime factorization</p>
              <p className="mt-1 tabular-nums font-medium">
                {result.factorizationLabel || '—'}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Distinct primes:{' '}
                {result.distinctPrimes.join(', ') || '—'}
              </p>
              {result.treeLines.length > 0 ? (
                <div className="mt-2 space-y-1 text-sm">
                  {result.treeLines.map((line) => (
                    <p key={line} className="tabular-nums">
                      {line}
                    </p>
                  ))}
                </div>
              ) : null}
            </div>
          ) : null}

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
