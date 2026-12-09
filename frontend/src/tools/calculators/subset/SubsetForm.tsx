'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { formatSet, MODEL_NOTE, parseSet } from './calculation';
import {
  MODE_LABELS,
  needsSetB,
  type SubFieldErrors,
  type SubsetInput,
  type SubsetMode,
  type SubsetResult,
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
const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-3.5 py-3 text-sm text-accent';

const MODES = Object.keys(MODE_LABELS) as SubsetMode[];

interface Props {
  input: SubsetInput;
  errors: SubFieldErrors;
  result: SubsetResult | null;
  incomplete: boolean;
  onChange: (next: SubsetInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function previewSet(raw: string): string | null {
  if (!raw.trim()) return null;
  return formatSet(parseSet(raw).elements);
}

export function SubsetForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const showB = needsSetB(input.mode);
  const previewA = previewSet(input.setA);
  const previewB = showB ? previewSet(input.setB) : null;

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Find subsets and proper subsets, check set relationships, or calculate
        2ⁿ and 2ⁿ − 1.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">B ⊆ A · B ⊂ A · |𝒫(A)| = 2ⁿ</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Proper subsets: N = 2ⁿ − 1
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="sub-mode">
          What would you like to do?
        </label>
        <select
          id="sub-mode"
          className={inputClass}
          value={input.mode}
          onChange={(e) =>
            onChange({ ...input, mode: e.target.value as SubsetMode })
          }
        >
          {MODES.map((m) => (
            <option key={m} value={m}>
              {MODE_LABELS[m]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="sub-a">
          Set A
        </label>
        <input
          id="sub-a"
          type="text"
          className={`${inputClass} ${errors.setA ? 'border-rose-400' : ''}`}
          value={input.setA}
          placeholder="Enter elements separated by commas, e.g. 1, 2, 3"
          onChange={(e) => onChange({ ...input, setA: e.target.value })}
        />
        {previewA ? (
          <p className="mt-1 text-xs tabular-nums text-muted-foreground">
            Normalized: {previewA}
          </p>
        ) : null}
        <FieldError message={errors.setA} />
      </div>

      {showB ? (
        <div>
          <label className={labelClass} htmlFor="sub-b">
            Set B
          </label>
          <input
            id="sub-b"
            type="text"
            className={`${inputClass} ${errors.setB ? 'border-rose-400' : ''}`}
            value={input.setB}
            placeholder="e.g. 1, 2"
            onChange={(e) => onChange({ ...input, setB: e.target.value })}
          />
          {previewB ? (
            <p className="mt-1 text-xs tabular-nums text-muted-foreground">
              Normalized: {previewB}
            </p>
          ) : null}
          <FieldError message={errors.setB} />
        </div>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Result
        </p>
        {result ? (
          <div className="mt-2 space-y-3 text-sm text-accent">
            <p className="text-lg font-semibold sm:text-xl">
              {result.primaryResult}
            </p>
            <p>A = {result.formattedA}</p>
            {result.formattedB ? <p>B = {result.formattedB}</p> : null}
            <p className="text-xs text-muted-foreground">
              |A| = {result.n} · subsets = {result.subsetCount} · proper ={' '}
              {result.properCount}
            </p>

            {result.isSubset != null ? (
              <p
                className={
                  result.isSubset
                    ? 'rounded-full inline-block border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800'
                    : 'rounded-full inline-block border border-rose-300 bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-800'
                }
              >
                {result.isSubset ? 'B ⊆ A' : 'B ⊈ A'}
              </p>
            ) : null}
            {result.isProperSubset != null ? (
              <p
                className={
                  result.isProperSubset
                    ? 'ml-0 rounded-full inline-block border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800'
                    : 'rounded-full inline-block border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-900'
                }
              >
                {result.isProperSubset ? 'B ⊂ A' : 'B ⊄ A'}
              </p>
            ) : null}
            {result.missingFromA.length ? (
              <p className="text-xs text-destructive">
                Missing from A: {result.missingFromA.join(', ')}
              </p>
            ) : null}

            {result.listSkippedReason ? (
              <p className={calloutClass}>{result.listSkippedReason}</p>
            ) : null}

            {result.listed && result.groups.length > 0 ? (
              <div className="space-y-2">
                {result.groups.map((g) => (
                  <div key={g.size} className={groupClass}>
                    <p className="text-xs font-medium text-muted-foreground">
                      Size {g.size} ({g.count})
                    </p>
                    <p className="mt-1 break-words">{g.subsets.join(', ')}</p>
                  </div>
                ))}
              </div>
            ) : null}

            <div className={formulaClass}>
              <p className="text-xs text-muted-foreground">Explanation</p>
              <p className="mt-1 font-medium">{result.explanation}</p>
            </div>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? showB
                ? 'Enter Set A and Set B.'
                : 'Enter Set A to calculate.'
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
