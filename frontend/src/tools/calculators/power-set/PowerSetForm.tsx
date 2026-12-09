'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MAX_ELEMENTS, MODEL_NOTE } from './calculation';
import {
  type PowerSetInput,
  type PowerSetResult,
  type PsFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: PowerSetInput;
  errors: PsFieldErrors;
  result: PowerSetResult | null;
  incomplete: boolean;
  onChange: (next: PowerSetInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function PowerSetForm({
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
        Enter a set to generate all possible subsets and calculate its power set
        instantly.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">𝒫(A) = ?</p>
        <p className="mt-1 text-xs text-muted-foreground">
          |𝒫(A)| = 2^|A| · example A = {'{1, 2, 3}'}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="ps-elements">
          Set elements (use up to {MAX_ELEMENTS} elements)
        </label>
        <input
          id="ps-elements"
          type="text"
          className={`${inputClass} ${errors.elements ? 'border-rose-400' : ''}`}
          value={input.elements}
          placeholder="Enter set elements"
          aria-invalid={Boolean(errors.elements)}
          onChange={(e) => onChange({ ...input, elements: e.target.value })}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Enter the elements of your set, separated by commas. Use ∅ or empty
          for the empty set.
        </p>
        <FieldError message={errors.elements} />
      </div>

      <div className={outClass} aria-live="polite">
        {result ? (
          <>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Power Set Result
            </p>
            <p className="mt-2 overflow-x-auto text-sm text-muted-foreground">
              A = {result.formattedSet}
            </p>
            <p className="mt-1 text-sm text-accent">
              |A| = {result.cardinality} · |𝒫(A)| = 2^{result.cardinality} ={' '}
              {result.powerSetSize}
            </p>
            <p className="mt-3 overflow-x-auto text-lg font-semibold text-accent sm:text-xl">
              {result.primaryResult}
            </p>
            <p className="mt-3 break-words text-sm text-accent">
              𝒫(A) = {result.formattedPowerSet}
            </p>

            <div className="mt-4 space-y-2">
              {result.groups.map((g) => (
                <div key={g.size} className={groupClass}>
                  <p className="text-xs font-medium text-muted-foreground">
                    Subsets with {g.size} element{g.size === 1 ? '' : 's'} (
                    {g.count})
                  </p>
                  <p className="mt-1 break-words text-sm">
                    {g.subsets.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            {incomplete
              ? 'Enter set elements separated by commas.'
              : errors.elements || errors.form
                ? errors.elements || errors.form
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
