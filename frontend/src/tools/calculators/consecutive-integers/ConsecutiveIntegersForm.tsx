'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  MODE_LABELS,
  type CiFieldErrors,
  type CiInput,
  type CiMode,
  type CiResult,
  type CiSequenceKind,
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
  input: CiInput;
  errors: CiFieldErrors;
  result: CiResult | null;
  incomplete: boolean;
  onChange: (next: CiInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const MODES: CiMode[] = [
  'consecutive',
  'even',
  'odd',
  'sum',
  'fromSum',
  'countRange',
];

export function ConsecutiveIntegersForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const [seqOpen, setSeqOpen] = useState(false);

  const set = (patch: Partial<CiInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Generate consecutive, even, or odd integer sequences; compute sums and
        averages; or reverse-solve a sequence from its sum.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">
          n, n+1, … · even/odd: n, n+2, … · S = k(a+l)/2
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <fieldset>
        <legend className={labelClass}>What would you like to calculate?</legend>
        <div className="space-y-2 text-sm text-accent">
          {MODES.map((mode) => (
            <label key={mode} className="flex items-start gap-2">
              <input
                type="radio"
                name="ci-mode"
                className="mt-1"
                checked={input.mode === mode}
                onChange={() => set({ mode })}
              />
              <span>{MODE_LABELS[mode]}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {input.mode === 'fromSum' ? (
        <fieldset>
          <legend className={labelClass}>Sequence type</legend>
          <div className="flex flex-wrap gap-3 text-sm text-accent">
            {(
              [
                ['integer', 'Integers (d=1)'],
                ['even', 'Even (d=2)'],
                ['odd', 'Odd (d=2)'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="ci-kind"
                  checked={input.fromSumKind === value}
                  onChange={() =>
                    set({ fromSumKind: value as CiSequenceKind })
                  }
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      {input.mode === 'fromSum' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ci-sum">
              Sum of consecutive integers
            </label>
            <input
              id="ci-sum"
              type="text"
              inputMode="numeric"
              className={`${inputClass} ${errors.sum ? 'border-rose-400' : ''}`}
              value={input.sum}
              placeholder="Enter the known sum"
              onChange={(e) => set({ sum: e.target.value })}
            />
            <FieldError message={errors.sum} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ci-count">
              Number of consecutive integers
            </label>
            <input
              id="ci-count"
              type="text"
              inputMode="numeric"
              className={`${inputClass} ${errors.count ? 'border-rose-400' : ''}`}
              value={input.count}
              placeholder="Enter number of integers"
              onChange={(e) => set({ count: e.target.value })}
            />
            <FieldError message={errors.count} />
          </div>
        </div>
      ) : input.mode === 'countRange' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ci-start">
              Starting integer
            </label>
            <input
              id="ci-start"
              type="text"
              inputMode="numeric"
              className={`${inputClass} ${errors.start ? 'border-rose-400' : ''}`}
              value={input.start}
              placeholder="Enter starting integer"
              onChange={(e) => set({ start: e.target.value })}
            />
            <FieldError message={errors.start} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ci-end">
              Ending integer
            </label>
            <input
              id="ci-end"
              type="text"
              inputMode="numeric"
              className={`${inputClass} ${errors.end ? 'border-rose-400' : ''}`}
              value={input.end}
              placeholder="Enter ending integer"
              onChange={(e) => set({ end: e.target.value })}
            />
            <FieldError message={errors.end} />
          </div>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ci-start">
              {input.mode === 'even'
                ? 'Starting even integer'
                : input.mode === 'odd'
                  ? 'Starting odd integer'
                  : 'Starting integer (n)'}
            </label>
            <input
              id="ci-start"
              type="text"
              inputMode="numeric"
              className={`${inputClass} ${errors.start ? 'border-rose-400' : ''}`}
              value={input.start}
              placeholder={
                input.mode === 'even'
                  ? 'Enter an even integer'
                  : input.mode === 'odd'
                    ? 'Enter an odd integer'
                    : 'Enter starting integer'
              }
              onChange={(e) => set({ start: e.target.value })}
            />
            <FieldError message={errors.start} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ci-count">
              Number of integers
            </label>
            <input
              id="ci-count"
              type="text"
              inputMode="numeric"
              className={`${inputClass} ${errors.count ? 'border-rose-400' : ''}`}
              value={input.count}
              placeholder="Enter how many integers"
              onChange={(e) => set({ count: e.target.value })}
            />
            <FieldError message={errors.count} />
          </div>
        </div>
      )}

      <FieldError message={errors.form} />

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Please enter all required values.
        </p>
      ) : null}

      <div className={outClass}>
        <p className="text-xs font-medium text-muted-foreground">
          Consecutive Integers Result
        </p>
        {!result || incomplete ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter values to generate a sequence.
          </p>
        ) : result.noSolution ? (
          <p className="mt-2 text-sm text-destructive">{result.primaryResult}</p>
        ) : (
          <>
            <p className="mt-2 text-lg font-semibold tabular-nums text-accent">
              {result.formattedSequence}
            </p>
            <div className="mt-3 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            {result.sequence.length > 20 ? (
              <button
                type="button"
                className="mt-2 text-sm font-medium text-primary"
                onClick={() => setSeqOpen((v) => !v)}
              >
                {seqOpen ? 'Hide full sequence' : 'Show full sequence'}
              </button>
            ) : null}
            {seqOpen ? (
              <p className="mt-2 break-words text-sm tabular-nums text-accent">
                {result.sequence.join(', ')}
              </p>
            ) : null}
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </>
        )}
      </div>

      {result && !incomplete ? (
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
      ) : null}
    </div>
  );
}
