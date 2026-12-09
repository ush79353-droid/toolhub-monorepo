'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  KIND_LABELS,
  MODE_LABELS,
  MODEL_NOTE,
  OP_SYMBOL,
} from './calculation';
import { NumberLineGraph } from './NumberLineGraph';
import {
  type CompareOp,
  type ConversionMode,
  type IinFieldErrors,
  type InequalityKind,
  type InequalityToIntervalInput,
  type InequalityToIntervalResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

const MODES: ConversionMode[] = ['to-interval', 'to-inequality'];
const KINDS: InequalityKind[] = ['simple', 'compound-and', 'compound-or'];
const OPS: CompareOp[] = ['lt', 'gt', 'lte', 'gte'];
const BETWEEN_OPS: CompareOp[] = ['lt', 'lte'];

interface Props {
  input: InequalityToIntervalInput;
  errors: IinFieldErrors;
  result: InequalityToIntervalResult | null;
  incomplete: boolean;
  onChange: (next: InequalityToIntervalInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function InequalityToIntervalForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-medium text-accent">Conversion mode</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {MODES.map((mode) => (
            <label
              key={mode}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="iin-mode"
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
          {result
            ? `${result.inequalityDisplay}  ↔  ${result.intervalNotation}`
            : 'Build an inequality or paste interval notation'}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      {input.mode === 'to-interval' ? (
        <>
          <div>
            <p className="mb-2 text-xs font-medium text-accent">
              Inequality type
            </p>
            <div className="grid grid-cols-1 gap-2">
              {KINDS.map((kind) => (
                <label
                  key={kind}
                  className="flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="iin-kind"
                    className="accent-primary"
                    checked={input.kind === kind}
                    onChange={() => onChange({ ...input, kind })}
                  />
                  {KIND_LABELS[kind]}
                </label>
              ))}
            </div>
          </div>

          {input.kind === 'simple' ? (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="iin-op">
                  Operator
                </label>
                <select
                  id="iin-op"
                  className={inputClass}
                  value={input.simpleOp}
                  onChange={(e) =>
                    onChange({
                      ...input,
                      simpleOp: e.target.value as CompareOp,
                    })
                  }
                >
                  {OPS.map((o) => (
                    <option key={o} value={o}>
                      x {OP_SYMBOL[o]} a
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="iin-bound">
                  Boundary a
                  <InfoTooltip label="a" text="Right-hand side of x ⊕ a." />
                </label>
                <input
                  id="iin-bound"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.bound ? 'border-rose-400' : ''}`}
                  value={input.bound}
                  placeholder="5"
                  onChange={(e) =>
                    onChange({ ...input, bound: e.target.value })
                  }
                />
                <FieldError message={errors.bound} />
              </div>
            </div>
          ) : null}

          {input.kind === 'compound-and' ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <label className={labelClass} htmlFor="iin-low">
                  Lower
                </label>
                <input
                  id="iin-low"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.low ? 'border-rose-400' : ''}`}
                  value={input.low}
                  onChange={(e) => onChange({ ...input, low: e.target.value })}
                />
                <FieldError message={errors.low} />
              </div>
              <div>
                <label className={labelClass} htmlFor="iin-lowOp">
                  Op
                </label>
                <select
                  id="iin-lowOp"
                  className={inputClass}
                  value={input.lowOp}
                  onChange={(e) =>
                    onChange({
                      ...input,
                      lowOp: e.target.value as CompareOp,
                    })
                  }
                >
                  {BETWEEN_OPS.map((o) => (
                    <option key={o} value={o}>
                      {OP_SYMBOL[o]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="iin-highOp">
                  Op
                </label>
                <select
                  id="iin-highOp"
                  className={inputClass}
                  value={input.highOp}
                  onChange={(e) =>
                    onChange({
                      ...input,
                      highOp: e.target.value as CompareOp,
                    })
                  }
                >
                  {BETWEEN_OPS.map((o) => (
                    <option key={o} value={o}>
                      {OP_SYMBOL[o]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="iin-high">
                  Upper
                </label>
                <input
                  id="iin-high"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.high ? 'border-rose-400' : ''}`}
                  value={input.high}
                  onChange={(e) =>
                    onChange({ ...input, high: e.target.value })
                  }
                />
                <FieldError message={errors.high} />
              </div>
            </div>
          ) : null}

          {input.kind === 'compound-or' ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div>
                <label className={labelClass} htmlFor="iin-leftOp">
                  Left op
                </label>
                <select
                  id="iin-leftOp"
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
                <label className={labelClass} htmlFor="iin-leftBound">
                  Left bound
                </label>
                <input
                  id="iin-leftBound"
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
                <label className={labelClass} htmlFor="iin-rightOp">
                  Right op
                </label>
                <select
                  id="iin-rightOp"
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
                <label className={labelClass} htmlFor="iin-rightBound">
                  Right bound
                </label>
                <input
                  id="iin-rightBound"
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
          ) : null}
        </>
      ) : (
        <div>
          <label className={labelClass} htmlFor="iin-interval">
            Interval notation
            <InfoTooltip
              label="I"
              text="Examples: (2,8], (−∞,5), [3,∞), (−∞,−2) ∪ (3,∞). Use U or ∪ for unions."
            />
          </label>
          <input
            id="iin-interval"
            type="text"
            className={`${inputClass} ${errors.intervalText ? 'border-rose-400' : ''}`}
            value={input.intervalText}
            placeholder="(2,8]"
            onChange={(e) =>
              onChange({ ...input, intervalText: e.target.value })
            }
          />
          <FieldError message={errors.intervalText} />
        </div>
      )}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Fill in the required fields to convert.
        </p>
      ) : null}

      <NumberLineGraph result={result} />

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Interval notation
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.intervalNotation}
            </p>
            <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Inequality
            </p>
            <p className="mt-1 text-base font-medium tabular-nums text-accent">
              {result.inequalityDisplay}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.endpointSummary}
            </p>
          </div>

          <div>
            <button
              type="button"
              className="flex w-full items-center justify-between rounded-lg border border-border px-3 py-2 text-sm font-medium text-accent"
              onClick={() => setStepsOpen((o) => !o)}
              aria-expanded={stepsOpen}
            >
              Show conversion steps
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
    </div>
  );
}
