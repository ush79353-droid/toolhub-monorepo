'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { formatNum, MODEL_NOTE } from './calculation';
import type {
  AverageInput,
  AverageResult,
  AvgFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const textareaClass =
  'min-h-[120px] w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';
const successClass =
  'inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800';

interface Props {
  input: AverageInput;
  errors: AvgFieldErrors;
  result: AverageResult | null;
  incomplete: boolean;
  onChange: (next: AverageInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AverageForm({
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
        Enter a list of numbers to calculate their average. The calculator
        automatically determines the sum, number of values, and arithmetic mean.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">x̄ = Sum / Count</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Average = (x₁ + x₂ + … + xₙ) / n
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <p className="mb-2 text-sm font-semibold text-accent">
          Data entry and instructions
        </p>
        <label className={labelClass} htmlFor="avg-numbers">
          Enter a list of numbers you would like to calculate the average of.
        </label>
        <textarea
          id="avg-numbers"
          className={`${textareaClass} ${errors.numbers ? 'border-rose-400' : ''}`}
          value={input.numbers}
          placeholder="Enter numbers separated by commas, spaces, or new lines"
          onChange={(e) => onChange({ ...input, numbers: e.target.value })}
          spellCheck={false}
        />
        <p className="mt-1.5 text-xs text-muted-foreground">
          Enter all numbers in the field above. Separate individual values using
          commas, spaces, or new lines.
        </p>
        <FieldError message={errors.numbers} />
      </div>

      {errors.form && errors.form !== errors.numbers ? (
        <FieldError message={errors.form} />
      ) : null}

      <div className={outClass}>
        <p className="text-xs font-medium text-muted-foreground">Results</p>
        {incomplete || !result ? (
          <p className="mt-2 text-sm text-muted-foreground">Enter some values!</p>
        ) : (
          <>
            <p className="mt-2">
              <span className={successClass}>Calculated successfully</span>
            </p>
            <p className="mt-2 text-sm font-medium text-accent">Average</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-primary">
              {result.formattedAverage}
            </p>
            <div className="mt-3 grid gap-2 text-sm text-accent sm:grid-cols-2">
              <p className="tabular-nums">Sum of values: {result.formattedSum}</p>
              <p className="tabular-nums">Number of values: {result.count}</p>
              <p className="tabular-nums">
                Minimum: {formatNum(result.minimum)}
              </p>
              <p className="tabular-nums">
                Maximum: {formatNum(result.maximum)}
              </p>
            </div>
            <p className="mt-2 text-sm tabular-nums text-accent">
              Calculation: {result.formattedSum} ÷ {result.count} ={' '}
              {result.formattedAverage}
            </p>
          </>
        )}
      </div>

      {result ? (
        <div className="rounded-xl border border-border">
          <button
            type="button"
            className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
            onClick={() => setStepsOpen((v) => !v)}
            aria-expanded={stepsOpen}
          >
            How was the average calculated?
            {stepsOpen ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {stepsOpen ? (
            <div className="space-y-2 border-t border-border px-3.5 py-3 text-sm text-accent">
              <p className="text-xs text-muted-foreground">
                Given values: {result.formattedValues}
              </p>
              <ol className="space-y-2">
                {result.steps.map((step, i) => (
                  <li key={i} className={groupClass}>
                    {step}
                  </li>
                ))}
              </ol>
              <p className="text-sm text-muted-foreground">{result.explanation}</p>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
