'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  generateHyperbolicGraphData,
  HYPERBOLIC_LABELS,
  MODE_LABELS,
  MODEL_NOTE,
} from './calculation';
import { HyperbolicGraph } from './HyperbolicGraph';
import {
  type GraphFnKey,
  type HyperbolicFunctionsInput,
  type HyperbolicFunctionsResult,
  type HyperbolicMode,
  type HypFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

const MODES: HyperbolicMode[] = ['hyperbolic', 'inverse'];
const GRAPH_FNS: GraphFnKey[] = [
  'sinh',
  'cosh',
  'tanh',
  'coth',
  'sech',
  'csch',
];

interface Props {
  input: HyperbolicFunctionsInput;
  errors: HypFieldErrors;
  result: HyperbolicFunctionsResult | null;
  incomplete: boolean;
  onChange: (next: HyperbolicFunctionsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function HyperbolicFunctionsForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(false);

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-medium text-accent">Mode</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {MODES.map((mode) => (
            <label
              key={mode}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="hyp-mode"
                className="accent-primary"
                checked={input.mode === mode}
                onChange={() => onChange({ ...input, mode })}
              />
              {MODE_LABELS[mode]}
            </label>
          ))}
        </div>
      </div>

      <div className={formulaClass}>
        <p className="font-medium">
          {input.mode === 'hyperbolic'
            ? 'sinh, cosh, tanh, coth, sech, csch'
            : 'asinh, acosh, atanh, acoth, asech, acsch'}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="hyp-x">
            Input x
            <InfoTooltip
              label="x"
              text="Any real number for hyperbolic mode. Inverse functions enforce their own domains."
            />
          </label>
          <input
            id="hyp-x"
            type="text"
            inputMode="decimal"
            className={`${inputClass} ${errors.value ? 'border-rose-400' : ''}`}
            value={input.value}
            placeholder="Enter a numerical value"
            onChange={(e) => onChange({ ...input, value: e.target.value })}
          />
          <FieldError message={errors.value} />
        </div>
        <div>
          <label className={labelClass} htmlFor="hyp-prec">
            Decimal places
            <InfoTooltip label="n" text="Output precision from 0 to 12 (default 6)." />
          </label>
          <select
            id="hyp-prec"
            className={inputClass}
            value={input.precision}
            onChange={(e) =>
              onChange({ ...input, precision: Number(e.target.value) })
            }
          >
            {Array.from({ length: 13 }, (_, i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </div>
      </div>

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter x to calculate all six functions.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Input
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              x = {result.formattedInput}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </div>

          <div className="space-y-2">
            {result.rows.map((row) => (
              <div
                key={row.key}
                className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-border px-3.5 py-2.5"
              >
                <div>
                  <p className="text-sm font-medium text-accent">{row.label}</p>
                  <p className="text-xs text-muted-foreground">{row.formula}</p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-sm font-semibold tabular-nums ${
                      row.defined ? 'text-accent' : 'text-muted-foreground'
                    }`}
                  >
                    {row.formatted}
                  </p>
                  {row.note ? (
                    <p className="text-[11px] text-muted-foreground">{row.note}</p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div>
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 text-sm font-medium text-accent"
              onClick={() => setStepsOpen((o) => !o)}
              aria-expanded={stepsOpen}
            >
              Show calculation steps
              {stepsOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
            {stepsOpen ? (
              <ol className="mt-2 list-decimal space-y-1.5 rounded-xl border border-border bg-muted/20 px-5 py-3 text-sm text-accent">
                {result.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            ) : null}
          </div>
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="hyp-graph">
          Graph (primary functions)
        </label>
        <select
          id="hyp-graph"
          className={inputClass}
          value={input.graphFn}
          onChange={(e) =>
            onChange({ ...input, graphFn: e.target.value as GraphFnKey })
          }
        >
          {GRAPH_FNS.map((fn) => (
            <option key={fn} value={fn}>
              {HYPERBOLIC_LABELS[fn]}
            </option>
          ))}
        </select>
        <div className="mt-2">
          {(() => {
            const g = result
              ? {
                  graphFn: result.graphFn,
                  points: result.graphPoints,
                  highlight: result.highlight,
                  xMin: result.xMin,
                  xMax: result.xMax,
                  yMin: result.yMin,
                  yMax: result.yMax,
                }
              : {
                  ...generateHyperbolicGraphData(input.graphFn),
                  graphFn: input.graphFn,
                  highlight: null as null,
                };
            return (
              <HyperbolicGraph
                graphFn={g.graphFn}
                points={g.points}
                highlight={g.highlight}
                xMin={g.xMin}
                xMax={g.xMax}
                yMin={g.yMin}
                yMax={g.yMax}
              />
            );
          })()}
        </div>
      </div>
    </div>
  );
}
