'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  KIND_LABELS,
  type ExFieldErrors,
  type ExpandedFormInput,
  type ExpandedFormResult,
  type NumberKind,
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
  input: ExpandedFormInput;
  errors: ExFieldErrors;
  result: ExpandedFormResult | null;
  incomplete: boolean;
  onChange: (next: ExpandedFormInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const KINDS: NumberKind[] = ['whole', 'decimal'];

export function ExpandedFormForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<ExpandedFormInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Write a number as a sum of its place values — with multiplication and
        powers-of-ten forms.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">N = Σ dᵢ × 10^i</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Zero places omitted from the sum · kept in the table
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <fieldset>
        <legend className={labelClass}>Number type</legend>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-accent">
          {KINDS.map((kind) => (
            <label key={kind} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="ex-kind"
                checked={input.kind === kind}
                onChange={() => set({ kind })}
              />
              {KIND_LABELS[kind]}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="ex-n">
          Number
        </label>
        <input
          id="ex-n"
          type="text"
          inputMode="decimal"
          className={`${inputClass} ${errors.n ? 'border-rose-400' : ''}`}
          value={input.n}
          placeholder="Enter a number"
          onChange={(e) => set({ n: e.target.value })}
        />
        <FieldError message={errors.n} />
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter a number to calculate its expanded form.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">
              Expanded Form
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            {result.verified ? (
              <p className="mt-2 inline-flex rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                Verified result
              </p>
            ) : null}
            <div className={`mt-3 ${formulaClass}`}>
              <p className="text-xs text-muted-foreground">Multiplication</p>
              <p className="tabular-nums">{result.expandedMultiplication}</p>
              <p className="mt-2 text-xs text-muted-foreground">Exponential</p>
              <p className="tabular-nums">{result.expandedExponential}</p>
            </div>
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

          <div className="overflow-x-auto rounded-xl border border-border">
            <p className="border-b border-border bg-muted/40 px-3 py-2 text-sm font-medium text-accent">
              Place value breakdown
            </p>
            <table className="w-full min-w-[20rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border text-left">
                  <th className="px-3 py-2 font-medium">Digit</th>
                  <th className="px-3 py-2 font-medium">Place</th>
                  <th className="px-3 py-2 font-medium">Calculation</th>
                  <th className="px-3 py-2 font-medium">Value</th>
                </tr>
              </thead>
              <tbody>
                {result.places.map((p, i) => (
                  <tr
                    key={`${p.exponent}-${i}`}
                    className={`border-b border-border/60 ${p.nonzero ? '' : 'text-muted-foreground'}`}
                  >
                    <td className="px-3 py-1.5 tabular-nums">{p.digit}</td>
                    <td className="px-3 py-1.5">{p.placeName}</td>
                    <td className="px-3 py-1.5 tabular-nums">{p.calculation}</td>
                    <td className="px-3 py-1.5 tabular-nums">{p.valueLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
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
