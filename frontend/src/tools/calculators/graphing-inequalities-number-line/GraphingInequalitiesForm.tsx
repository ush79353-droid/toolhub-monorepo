'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { KIND_LABELS, MODEL_NOTE, OP_SYMBOL } from './calculation';
import { NumberLineGraph } from './NumberLineGraph';
import {
  type CompareOp,
  type GraphingFieldErrors,
  type GraphingInequalitiesInput,
  type GraphingInequalitiesResult,
  type InequalityKind,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

const KINDS: InequalityKind[] = [
  'lt',
  'gt',
  'lte',
  'gte',
  'compound-and',
  'compound-or',
];

const OPS: CompareOp[] = ['lt', 'gt', 'lte', 'gte'];

interface Props {
  input: GraphingInequalitiesInput;
  errors: GraphingFieldErrors;
  result: GraphingInequalitiesResult | null;
  incomplete: boolean;
  onChange: (next: GraphingInequalitiesInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function GraphingInequalitiesForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const simple =
    input.kind === 'lt' ||
    input.kind === 'gt' ||
    input.kind === 'lte' ||
    input.kind === 'gte';

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-medium text-accent">Inequality type</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {KINDS.map((kind) => (
            <label
              key={kind}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="gi-kind"
                className="accent-primary"
                checked={input.kind === kind}
                onChange={() => onChange({ ...input, kind })}
              />
              {KIND_LABELS[kind]}
            </label>
          ))}
        </div>
      </div>

      <div className={formulaClass}>
        <p className="font-medium">
          {result?.inequalityDisplay ?? 'Enter values to preview the inequality'}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      {simple ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="gi-coeff">
              Coefficient of x
              <InfoTooltip
                label="a"
                text="For ax ⊕ b. Use a negative coefficient to practice sign reversal."
              />
            </label>
            <input
              id="gi-coeff"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.coeff ? 'border-rose-400' : ''}`}
              value={input.coeff}
              placeholder="1"
              onChange={(e) => onChange({ ...input, coeff: e.target.value })}
            />
            <FieldError message={errors.coeff} />
          </div>
          <div>
            <label className={labelClass} htmlFor="gi-bound">
              Boundary value
              <InfoTooltip label="b" text="Right-hand side of ax ⊕ b." />
            </label>
            <input
              id="gi-bound"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.bound ? 'border-rose-400' : ''}`}
              value={input.bound}
              placeholder="3"
              onChange={(e) => onChange({ ...input, bound: e.target.value })}
            />
            <FieldError message={errors.bound} />
          </div>
        </div>
      ) : null}

      {input.kind === 'compound-and' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div>
              <label className={labelClass} htmlFor="gi-low">
                Lower
              </label>
              <input
                id="gi-low"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.low ? 'border-rose-400' : ''}`}
                value={input.low}
                onChange={(e) => onChange({ ...input, low: e.target.value })}
              />
              <FieldError message={errors.low} />
            </div>
            <div>
              <label className={labelClass} htmlFor="gi-lowOp">
                Op
              </label>
              <select
                id="gi-lowOp"
                className={inputClass}
                value={input.lowOp}
                onChange={(e) =>
                  onChange({
                    ...input,
                    lowOp: e.target.value as CompareOp,
                  })
                }
              >
                {OPS.filter((o) => o === 'lt' || o === 'lte').map((o) => (
                  <option key={o} value={o}>
                    {OP_SYMBOL[o]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="gi-highOp">
                Op
              </label>
              <select
                id="gi-highOp"
                className={inputClass}
                value={input.highOp}
                onChange={(e) =>
                  onChange({
                    ...input,
                    highOp: e.target.value as CompareOp,
                  })
                }
              >
                {OPS.filter((o) => o === 'lt' || o === 'lte').map((o) => (
                  <option key={o} value={o}>
                    {OP_SYMBOL[o]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="gi-high">
                Upper
              </label>
              <input
                id="gi-high"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.high ? 'border-rose-400' : ''}`}
                value={input.high}
                onChange={(e) => onChange({ ...input, high: e.target.value })}
              />
              <FieldError message={errors.high} />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">Form: low ⊕ x ⊕ high</p>
        </div>
      ) : null}

      {input.kind === 'compound-or' ? (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor="gi-leftOp">
                Left op
              </label>
              <select
                id="gi-leftOp"
                className={inputClass}
                value={input.leftOp}
                onChange={(e) =>
                  onChange({
                    ...input,
                    leftOp: e.target.value as CompareOp,
                  })
                }
              >
                {OPS.map((o) => (
                  <option key={o} value={o}>
                    {OP_SYMBOL[o]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="gi-leftBound">
                Left bound
              </label>
              <input
                id="gi-leftBound"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.leftBound ? 'border-rose-400' : ''}`}
                value={input.leftBound}
                onChange={(e) =>
                  onChange({ ...input, leftBound: e.target.value })
                }
              />
              <FieldError message={errors.leftBound} />
            </div>
            <div>
              <label className={labelClass} htmlFor="gi-rightOp">
                Right op
              </label>
              <select
                id="gi-rightOp"
                className={inputClass}
                value={input.rightOp}
                onChange={(e) =>
                  onChange({
                    ...input,
                    rightOp: e.target.value as CompareOp,
                  })
                }
              >
                {OPS.map((o) => (
                  <option key={o} value={o}>
                    {OP_SYMBOL[o]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="gi-rightBound">
                Right bound
              </label>
              <input
                id="gi-rightBound"
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.rightBound ? 'border-rose-400' : ''}`}
                value={input.rightBound}
                onChange={(e) =>
                  onChange({ ...input, rightBound: e.target.value })
                }
              />
              <FieldError message={errors.rightBound} />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Form: x ⊕ leftBound or x ⊕ rightBound
          </p>
        </div>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      <NumberLineGraph result={result} />

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Solution
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="font-medium overflow-x-auto">
              {result.simplifiedDisplay}
            </p>
            <p className="text-lg font-semibold tabular-nums overflow-x-auto">
              {result.intervalNotation}
            </p>
            <p className="text-xs overflow-x-auto">{result.setBuilder}</p>
            <p>{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter the required values to solve.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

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
    </div>
  );
}
