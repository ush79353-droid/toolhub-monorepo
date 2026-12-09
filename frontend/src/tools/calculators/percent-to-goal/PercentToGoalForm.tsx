'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  PRECISION_OPTIONS,
  type DecimalPrecision,
  type PercentToGoalFieldErrors,
  type PercentToGoalInput,
  type PercentToGoalResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const cardClass = 'rounded-xl border border-border bg-muted/15 px-3.5 py-3.5';

interface Props {
  input: PercentToGoalInput;
  errors: PercentToGoalFieldErrors;
  result: PercentToGoalResult | null;
  incomplete: boolean;
  onChange: (next: PercentToGoalInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function statusLabel(status: PercentToGoalResult['status']): string {
  if (status === 'exceeded') return 'Goal exceeded';
  if (status === 'complete') return 'Goal reached';
  if (status === 'empty') return 'No progress yet';
  return 'In progress';
}

function barTone(status: PercentToGoalResult['status']): string {
  if (status === 'exceeded') return 'bg-emerald-600';
  if (status === 'complete') return 'bg-emerald-500';
  return 'bg-primary';
}

export function PercentToGoalForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="ptg-precision">
          Decimal precision
        </label>
        <select
          id="ptg-precision"
          className={inputClass}
          value={input.precision}
          onChange={(e) =>
            onChange({
              ...input,
              precision: Number(e.target.value) as DecimalPrecision,
            })
          }
        >
          {PRECISION_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} decimal place{n === 1 ? '' : 's'}
            </option>
          ))}
        </select>
      </div>

      <div className={`${cardClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="ptg-progress">
            Progress
            <InfoTooltip
              label="Progress"
              text="Amount already achieved toward the goal."
            />
          </label>
          <input
            id="ptg-progress"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.progress ? 'border-rose-400' : ''}`}
            value={input.progress}
            placeholder="Enter your current progress"
            aria-invalid={Boolean(errors.progress)}
            onChange={(e) =>
              onChange({ ...input, progress: e.target.value })
            }
          />
          <FieldError message={errors.progress} />
        </div>

        <div>
          <label className={labelClass} htmlFor="ptg-goal">
            Goal
            <InfoTooltip
              label="Goal"
              text="Total target value you want to achieve."
            />
          </label>
          <input
            id="ptg-goal"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.goal ? 'border-rose-400' : ''}`}
            value={input.goal}
            placeholder="Enter your goal"
            aria-invalid={Boolean(errors.goal)}
            onChange={(e) => onChange({ ...input, goal: e.target.value })}
          />
          <FieldError message={errors.goal} />
        </div>
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Percent to goal
        </p>
        {result ? (
          <>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {result.formattedPrimary}%
            </p>
            <p className="mt-1 text-sm font-medium text-accent">
              {statusLabel(result.status)}
            </p>
            <div
              className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(result.barPercent)}
              aria-label="Goal progress"
            >
              <div
                className={`h-full rounded-full transition-[width] ${barTone(result.status)}`}
                style={{ width: `${result.barPercent}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-accent">{result.explanation}</p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              {result.secondaryLines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter progress and goal to calculate.'
              : errors.progress || errors.goal
                ? errors.progress || errors.goal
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
            <span>How was this calculated?</span>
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
