'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  MODE_FORMULAS,
  MODE_LABELS,
  MODEL_NOTE,
  generateErrorFunctionTable,
  generateFunctionGraphData,
} from './calculation';
import { ErrorFunctionGraph } from './ErrorFunctionGraph';
import {
  type ErrorFunctionFieldErrors,
  type ErrorFunctionInput,
  type ErrorFunctionMode,
  type ErrorFunctionResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

const MODE_ORDER: ErrorFunctionMode[] = [
  'erf',
  'erfinv',
  'erfc',
  'erfcinv',
];

interface Props {
  input: ErrorFunctionInput;
  errors: ErrorFunctionFieldErrors;
  result: ErrorFunctionResult | null;
  incomplete: boolean;
  onChange: (next: ErrorFunctionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function inputMeta(mode: ErrorFunctionMode): {
  label: string;
  placeholder: string;
  tip: string;
  resultLabel: string;
} {
  switch (mode) {
    case 'erf':
      return {
        label: 'Input x',
        placeholder: 'Enter a number',
        tip: 'Any real number. erf is odd and saturates toward ±1.',
        resultLabel: 'erf(x)',
      };
    case 'erfc':
      return {
        label: 'Input x',
        placeholder: 'Enter a number',
        tip: 'Any real number. erfc(x) = 1 − erf(x).',
        resultLabel: 'erfc(x)',
      };
    case 'erfinv':
      return {
        label: 'Input y',
        placeholder: 'Enter a value between −1 and 1',
        tip: 'Open interval (−1, 1). Endpoints are undefined.',
        resultLabel: 'erf⁻¹(y)',
      };
    case 'erfcinv':
      return {
        label: 'Input y',
        placeholder: 'Enter a value between 0 and 2',
        tip: 'Open interval (0, 2). Endpoints are undefined.',
        resultLabel: 'erfc⁻¹(y)',
      };
  }
}

function emptyGraphRange(mode: ErrorFunctionMode) {
  switch (mode) {
    case 'erf':
      return { xMin: -3, xMax: 3, yMin: -1.15, yMax: 1.15 };
    case 'erfc':
      return { xMin: -2, xMax: 4, yMin: -0.15, yMax: 2.15 };
    case 'erfinv':
      return { xMin: -0.99, xMax: 0.99, yMin: -2.2, yMax: 2.2 };
    case 'erfcinv':
      return { xMin: 0.01, xMax: 1.99, yMin: -2.2, yMax: 2.2 };
  }
}

export function ErrorFunctionForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const [tableOpen, setTableOpen] = useState(false);
  const meta = inputMeta(input.mode);
  const table = generateErrorFunctionTable();
  const fallbackRange = emptyGraphRange(input.mode);
  const graphPoints = result?.graphPoints ?? generateFunctionGraphData(input.mode);

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-medium text-accent">Calculator mode</p>
        <p className="mb-2 text-xs text-muted-foreground">Choose the function.</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {MODE_ORDER.map((mode) => (
            <label
              key={mode}
              className="flex cursor-pointer items-start gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="erf-mode"
                className="mt-0.5 accent-primary"
                checked={input.mode === mode}
                onChange={() => onChange({ ...input, mode })}
              />
              <span>
                <span className="font-medium">{MODE_LABELS[mode]}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className={formulaClass}>
        <p className="font-medium tabular-nums">{MODE_FORMULAS[input.mode]}</p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="erf-value">
          {meta.label}
          <InfoTooltip label={meta.label} text={meta.tip} />
        </label>
        <input
          id="erf-value"
          type="text"
          inputMode="decimal"
          className={`${inputClass} ${errors.value ? 'border-rose-400' : ''}`}
          value={input.value}
          placeholder={meta.placeholder}
          aria-invalid={Boolean(errors.value)}
          onChange={(e) => onChange({ ...input, value: e.target.value })}
        />
        <FieldError message={errors.value} />
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results — {meta.resultLabel}
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="text-xs text-muted-foreground">{result.modeLabel}</p>
            <p className="text-lg font-semibold tabular-nums">
              {result.primaryResult}
            </p>
            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter a value to calculate.'
              : 'Fix the highlighted input to calculate.'}
          </p>
        )}
      </div>

      <ErrorFunctionGraph
        mode={input.mode}
        points={graphPoints}
        highlight={result?.highlight ?? null}
        xMin={result?.xMin ?? fallbackRange.xMin}
        xMax={result?.xMax ?? fallbackRange.xMax}
        yMin={result?.yMin ?? fallbackRange.yMin}
        yMax={result?.yMax ?? fallbackRange.yMax}
      />

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            onClick={() => setStepsOpen((o) => !o)}
            aria-expanded={stepsOpen}
          >
            Step-by-step
            {stepsOpen ? (
              <ChevronUp className="h-4 w-4 shrink-0" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" />
            )}
          </button>
          {stepsOpen ? (
            <ol className="space-y-1.5 border-t border-border px-3 py-3 text-xs text-accent">
              {result.steps.map((step, i) => (
                <li key={i} className="overflow-x-auto tabular-nums">
                  <span className="mr-1.5 text-muted-foreground">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      ) : null}

      <div className="rounded-lg border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
          onClick={() => setTableOpen((o) => !o)}
          aria-expanded={tableOpen}
        >
          Error function table (x, erf, erfc)
          {tableOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0" />
          )}
        </button>
        {tableOpen ? (
          <div className="overflow-x-auto border-t border-border">
            <table className="w-full min-w-[280px] text-left text-xs tabular-nums text-accent">
              <thead className="bg-muted/40 text-muted-foreground">
                <tr>
                  <th className="px-3 py-2 font-medium">x</th>
                  <th className="px-3 py-2 font-medium">erf(x)</th>
                  <th className="px-3 py-2 font-medium">erfc(x)</th>
                </tr>
              </thead>
              <tbody>
                {table.map((row) => (
                  <tr key={row.x} className="border-t border-border">
                    <td className="px-3 py-1.5">{row.x}</td>
                    <td className="px-3 py-1.5">{row.erfFormatted}</td>
                    <td className="px-3 py-1.5">{row.erfcFormatted}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  );
}
