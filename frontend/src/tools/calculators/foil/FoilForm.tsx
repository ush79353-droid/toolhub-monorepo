'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  MODE_LABELS,
  MODEL_NOTE,
  formatLinearBinomial,
  parseNumber,
} from './calculation';
import {
  type FoilFieldErrors,
  type FoilInput,
  type FoilMode,
  type FoilResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-3.5 py-3 text-sm text-accent';

const MODES: FoilMode[] = ['linear', 'general', 'reverse'];

interface Props {
  input: FoilInput;
  errors: FoilFieldErrors;
  result: FoilResult | null;
  incomplete: boolean;
  onChange: (next: FoilInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FoilForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  const aN = parseNumber(input.a);
  const bN = parseNumber(input.b);
  const cN = parseNumber(input.c);
  const dN = parseNumber(input.d);
  const linearPreview =
    aN != null && bN != null && cN != null && dN != null
      ? `(${formatLinearBinomial(aN, bN)})(${formatLinearBinomial(cN, dN)})`
      : '(ax + b)(cx + d)';

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs font-medium text-accent">Calculator mode</p>
        <div className="grid grid-cols-1 gap-2">
          {MODES.map((mode) => (
            <label
              key={mode}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="foil-mode"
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
          {input.mode === 'linear'
            ? '(ax + b)(cx + d)'
            : input.mode === 'general'
              ? '(term₁ + term₂)(term₃ + term₄)'
              : 'ax² + bx + c → (px + q)(rx + s)'}
        </p>
        <p className="mt-1 overflow-x-auto text-xs text-muted-foreground">
          {input.mode === 'linear'
            ? `Live: ${linearPreview}`
            : input.mode === 'general'
              ? `Live: (${input.expr1 || '…'})(${input.expr2 || '…'})`
              : `Live: reverse FOIL on trinomial`}
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      {input.mode === 'linear' ? (
        <>
          <div>
            <p className="mb-2 text-sm font-medium text-accent">
              First binomial (ax + b)
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass} htmlFor="foil-a">
                  a
                  <InfoTooltip label="a" text="Coefficient of x in the first binomial." />
                </label>
                <input
                  id="foil-a"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
                  value={input.a}
                  placeholder="a"
                  onChange={(e) => onChange({ ...input, a: e.target.value })}
                />
                <FieldError message={errors.a} />
              </div>
              <div>
                <label className={labelClass} htmlFor="foil-b">
                  b
                  <InfoTooltip label="b" text="Constant in the first binomial." />
                </label>
                <input
                  id="foil-b"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
                  value={input.b}
                  placeholder="b"
                  onChange={(e) => onChange({ ...input, b: e.target.value })}
                />
                <FieldError message={errors.b} />
              </div>
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-accent">
              Second binomial (cx + d)
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelClass} htmlFor="foil-c">
                  c
                  <InfoTooltip label="c" text="Coefficient of x in the second binomial." />
                </label>
                <input
                  id="foil-c"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.c ? 'border-rose-400' : ''}`}
                  value={input.c}
                  placeholder="c"
                  onChange={(e) => onChange({ ...input, c: e.target.value })}
                />
                <FieldError message={errors.c} />
              </div>
              <div>
                <label className={labelClass} htmlFor="foil-d">
                  d
                  <InfoTooltip label="d" text="Constant in the second binomial." />
                </label>
                <input
                  id="foil-d"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.d ? 'border-rose-400' : ''}`}
                  value={input.d}
                  placeholder="d"
                  onChange={(e) => onChange({ ...input, d: e.target.value })}
                />
                <FieldError message={errors.d} />
              </div>
            </div>
          </div>
        </>
      ) : null}

      {input.mode === 'general' ? (
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="foil-e1">
              First binomial
              <InfoTooltip
                label="First"
                text="Exactly two terms, e.g. 2x+3y or x-4."
              />
            </label>
            <input
              id="foil-e1"
              type="text"
              className={`${inputClass} ${errors.expr1 ? 'border-rose-400' : ''}`}
              value={input.expr1}
              placeholder="e.g. 2x+3y"
              onChange={(e) => onChange({ ...input, expr1: e.target.value })}
            />
            <FieldError message={errors.expr1} />
          </div>
          <div>
            <label className={labelClass} htmlFor="foil-e2">
              Second binomial
              <InfoTooltip
                label="Second"
                text="Exactly two terms, e.g. 4x−y."
              />
            </label>
            <input
              id="foil-e2"
              type="text"
              className={`${inputClass} ${errors.expr2 ? 'border-rose-400' : ''}`}
              value={input.expr2}
              placeholder="e.g. 4x-y"
              onChange={(e) => onChange({ ...input, expr2: e.target.value })}
            />
            <FieldError message={errors.expr2} />
          </div>
        </div>
      ) : null}

      {input.mode === 'reverse' ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {(
            [
              ['revA', 'a', 'Leading coefficient'],
              ['revB', 'b', 'Linear coefficient'],
              ['revC', 'c', 'Constant'],
            ] as const
          ).map(([key, label, tip]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`foil-${key}`}>
                {label}
                <InfoTooltip label={label} text={tip} />
              </label>
              <input
                id={`foil-${key}`}
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors[key] ? 'border-rose-400' : ''}`}
                value={input[key]}
                placeholder={label}
                onChange={(e) => onChange({ ...input, [key]: e.target.value })}
              />
              <FieldError message={errors[key]} />
            </div>
          ))}
        </div>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {input.mode === 'reverse' ? 'Factored form' : 'Expanded polynomial'}
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="overflow-x-auto font-medium">{result.productDisplay}</p>
            <p className="text-lg font-semibold tabular-nums overflow-x-auto">
              {result.primaryResult}
            </p>
            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter the required inputs to calculate.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result && input.mode !== 'reverse' ? (
        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[280px] text-left text-xs text-accent">
            <thead className="bg-muted/40 text-muted-foreground">
              <tr>
                <th className="px-3 py-2 font-medium">FOIL</th>
                <th className="px-3 py-2 font-medium">Calculation</th>
                <th className="px-3 py-2 font-medium">Result</th>
              </tr>
            </thead>
            <tbody>
              {result.breakdown.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="px-3 py-1.5 font-medium">{row.label}</td>
                  <td className="px-3 py-1.5 tabular-nums">{row.calculation}</td>
                  <td className="px-3 py-1.5 tabular-nums">{row.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      {result ? (
        <div className={calloutClass}>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Verification
          </p>
          <p className="mt-1">{result.verificationNote}</p>
          {result.combinedBeforeSimplify && input.mode !== 'reverse' ? (
            <p className="mt-1 text-xs text-muted-foreground overflow-x-auto">
              Before simplify: {result.combinedBeforeSimplify}
            </p>
          ) : null}
        </div>
      ) : null}

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            onClick={() => setStepsOpen((o) => !o)}
            aria-expanded={stepsOpen}
          >
            Step-by-step solution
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
