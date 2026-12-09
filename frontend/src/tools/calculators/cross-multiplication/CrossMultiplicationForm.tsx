'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  MODE_LABELS,
  type XmFieldErrors,
  type XmInput,
  type XmMode,
  type XmResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-center text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';
const successClass =
  'inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800';

interface Props {
  input: XmInput;
  errors: XmFieldErrors;
  result: XmResult | null;
  incomplete: boolean;
  onChange: (next: XmInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function FractionBox({
  numId,
  denId,
  num,
  den,
  numLabel,
  denLabel,
  numError,
  denError,
  numDisabled,
  denDisabled,
  onNum,
  onDen,
}: {
  numId: string;
  denId: string;
  num: string;
  den: string;
  numLabel: string;
  denLabel: string;
  numError?: string;
  denError?: string;
  numDisabled?: boolean;
  denDisabled?: boolean;
  onNum: (v: string) => void;
  onDen: (v: string) => void;
}) {
  return (
    <div className="flex min-w-[7.5rem] flex-col items-center gap-1">
      <label className="text-xs font-medium text-muted-foreground" htmlFor={numId}>
        {numLabel}
      </label>
      <input
        id={numId}
        type="text"
        inputMode="decimal"
        className={`${inputClass} ${numError ? 'border-rose-400' : ''} ${numDisabled ? 'bg-muted/40' : ''}`}
        value={num}
        placeholder="?"
        disabled={numDisabled}
        onChange={(e) => onNum(e.target.value)}
      />
      <div className="my-0.5 h-0.5 w-full max-w-[6.5rem] rounded bg-accent" />
      <input
        id={denId}
        type="text"
        inputMode="decimal"
        className={`${inputClass} ${denError ? 'border-rose-400' : ''} ${denDisabled ? 'bg-muted/40' : ''}`}
        value={den}
        placeholder="?"
        disabled={denDisabled}
        onChange={(e) => onDen(e.target.value)}
      />
      <label className="text-xs font-medium text-muted-foreground" htmlFor={denId}>
        {denLabel}
      </label>
      <FieldError message={numError || denError} />
    </div>
  );
}

const MODES: XmMode[] = [
  'solveA',
  'solveB',
  'solveC',
  'solveD',
  'compare',
  'equivalent',
];

const EXAMPLES: { label: string; patch: Partial<XmInput> }[] = [
  { label: '2/3 = x/12', patch: { mode: 'solveC', a: '2', b: '3', c: '', d: '12' } },
  { label: '4/5 = 12/x', patch: { mode: 'solveD', a: '4', b: '5', c: '12', d: '' } },
  { label: '3/7 = 9/x', patch: { mode: 'solveD', a: '3', b: '7', c: '9', d: '' } },
];

export function CrossMultiplicationForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<XmInput>) => onChange({ ...input, ...patch });

  const unknown =
    input.mode === 'solveA'
      ? 'A'
      : input.mode === 'solveB'
        ? 'B'
        : input.mode === 'solveC'
          ? 'C'
          : input.mode === 'solveD'
            ? 'D'
            : null;

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Enter any three numbers to calculate the missing fourth value using
        cross multiplication.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">A/B = C/D → A×D = B×C</p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <fieldset>
        <legend className={labelClass}>Calculation mode</legend>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-accent">
          {MODES.map((mode) => (
            <label key={mode} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="xm-mode"
                checked={input.mode === mode}
                onChange={() => set({ mode })}
              />
              {MODE_LABELS[mode]}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <p className="mb-2 text-xs font-medium text-muted-foreground">Examples</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-medium text-accent hover:bg-muted/40"
              onClick={() => onChange({ ...input, ...ex.patch })}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
        <FractionBox
          numId="xm-a"
          denId="xm-b"
          num={input.a}
          den={input.b}
          numLabel="A"
          denLabel="B"
          numError={errors.a}
          denError={errors.b}
          numDisabled={unknown === 'A'}
          denDisabled={unknown === 'B'}
          onNum={(a) => set({ a })}
          onDen={(b) => set({ b })}
        />
        <span className="text-2xl font-semibold text-accent">=</span>
        <FractionBox
          numId="xm-c"
          denId="xm-d"
          num={input.c}
          den={input.d}
          numLabel="C"
          denLabel="D"
          numError={errors.c}
          denError={errors.d}
          numDisabled={unknown === 'C'}
          denDisabled={unknown === 'D'}
          onNum={(c) => set({ c })}
          onDen={(d) => set({ d })}
        />
      </div>

      {/* Cross visual */}
      <svg
        viewBox="0 0 120 48"
        className="mx-auto h-10 w-28 text-primary"
        aria-hidden
      >
        <line x1="20" y1="8" x2="100" y2="40" stroke="currentColor" strokeWidth="2" />
        <line x1="20" y1="40" x2="100" y2="8" stroke="currentColor" strokeWidth="2" />
        <circle cx="20" cy="8" r="3" fill="currentColor" />
        <circle cx="100" cy="40" r="3" fill="currentColor" />
        <circle cx="20" cy="40" r="3" fill="currentColor" />
        <circle cx="100" cy="8" r="3" fill="currentColor" />
      </svg>

      <FieldError message={errors.form} />

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          {unknown
            ? 'Please enter the three known values (unknown field is disabled).'
            : 'Please enter all four values to compare or check equivalence.'}
        </p>
      ) : null}

      <div className={outClass}>
        <p className="text-xs font-medium text-muted-foreground">
          Cross Multiplication Result
        </p>
        {!result || incomplete ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Results appear when inputs are valid.
          </p>
        ) : (
          <>
            {result.verified ? (
              <p className="mt-2">
                <span className={successClass}>Verified successfully</span>
              </p>
            ) : null}
            <p className="mt-2 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <p className="mt-1 text-sm tabular-nums text-accent">
              {result.proportionLabel}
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
