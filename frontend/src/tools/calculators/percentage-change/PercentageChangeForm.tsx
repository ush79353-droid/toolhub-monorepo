'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import {
  MODE_META,
  PRECISION_OPTIONS,
  type ChangeDirection,
  type ChangeMode,
  type DecimalPrecision,
  type PercentageChangeFieldErrors,
  type PercentageChangeInput,
  type PercentageChangeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: PercentageChangeInput;
  errors: PercentageChangeFieldErrors;
  result: PercentageChangeResult | null;
  incomplete: boolean;
  onChange: (next: PercentageChangeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function directionTone(
  direction: PercentageChangeResult['direction'],
): string {
  if (direction === 'increase') return 'text-emerald-700';
  if (direction === 'decrease') return 'text-rose-700';
  return 'text-muted-foreground';
}

export function PercentageChangeForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const meta = MODE_META.find((m) => m.id === input.openMode)!;
  const fields = input.fields[input.openMode];

  const setMode = (mode: ChangeMode) => onChange({ ...input, openMode: mode });

  const patchFields = (
    patch: Partial<typeof fields>,
  ) => {
    onChange({
      ...input,
      fields: {
        ...input.fields,
        [input.openMode]: { ...fields, ...patch },
      },
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="pc-mode">
          Calculation type
        </label>
        <select
          id="pc-mode"
          className={inputClass}
          value={input.openMode}
          onChange={(e) => setMode(e.target.value as ChangeMode)}
        >
          {MODE_META.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="pc-precision">
          Decimal precision
        </label>
        <select
          id="pc-precision"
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

      <div className="space-y-3 rounded-xl border border-border bg-muted/15 px-3.5 py-3.5">
        <h3 className="text-sm font-semibold text-accent">{meta.title}</h3>

        <div>
          <label className={labelClass} htmlFor="pc-a">
            {meta.labelA}
            <InfoTooltip label={meta.labelA} text={meta.tipA} />
          </label>
          <input
            id="pc-a"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
            value={fields.a}
            placeholder="Enter value"
            aria-invalid={Boolean(errors.a)}
            onChange={(e) => patchFields({ a: e.target.value })}
          />
          <FieldError message={errors.a} />
        </div>

        <div>
          <label className={labelClass} htmlFor="pc-b">
            {meta.labelB}
            <InfoTooltip label={meta.labelB} text={meta.tipB} />
          </label>
          <input
            id="pc-b"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
            value={fields.b}
            placeholder="Enter value"
            aria-invalid={Boolean(errors.b)}
            onChange={(e) => patchFields({ b: e.target.value })}
          />
          <FieldError message={errors.b} />
        </div>

        {meta.needsDirection ? (
          <div>
            <p className={labelClass}>Direction</p>
            <div className="flex flex-wrap gap-2">
              {(['increase', 'decrease'] as const).map((dir) => {
                const active = fields.direction === dir;
                return (
                  <button
                    key={dir}
                    type="button"
                    className={`h-9 rounded-lg border px-3 text-xs font-medium capitalize ${
                      active
                        ? 'border-primary bg-primary/10 text-primary'
                        : 'border-border bg-white text-accent hover:bg-muted/40'
                    }`}
                    aria-pressed={active}
                    onClick={() =>
                      patchFields({ direction: dir as ChangeDirection })
                    }
                  >
                    {dir}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Result
        </p>
        {result ? (
          <>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-accent">
              {result.formattedPrimary}
              {result.primarySuffix}
            </p>
            {result.direction !== 'n/a' ? (
              <p
                className={`mt-1 text-sm font-medium capitalize ${directionTone(result.direction)}`}
              >
                {result.direction === 'none' ? 'No change' : result.direction}
              </p>
            ) : null}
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
              ? 'Enter both values to calculate.'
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
            <span>Calculation steps</span>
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
