'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  formatEq2,
  formatEq3,
  METHOD_LABELS,
  MODEL_NOTE,
  parseNumber,
} from './calculation';
import { SystemGraph } from './SystemGraph';
import {
  resizeCoeffs,
  type SoeFieldErrors,
  type SolveMethod,
  type SystemOfEquationsInput,
  type SystemOfEquationsResult,
  type SystemSize,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

const METHODS = Object.keys(METHOD_LABELS) as SolveMethod[];
const PRECISIONS = [0, 1, 2, 3, 4, 6, 8, 10, 12];

interface Props {
  input: SystemOfEquationsInput;
  errors: SoeFieldErrors;
  result: SystemOfEquationsResult | null;
  incomplete: boolean;
  onChange: (next: SystemOfEquationsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Coeff({
  id,
  label,
  tip,
  value,
  onChange,
}: {
  id: string;
  label: string;
  tip: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
        <InfoTooltip label={label} text={tip} />
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        className={inputClass}
        value={value}
        placeholder="0"
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function setCoeff(
  input: SystemOfEquationsInput,
  index: number,
  value: string,
): SystemOfEquationsInput {
  const next = [...input.coeffs];
  next[index] = value;
  return { ...input, coeffs: next };
}

function preview2(c: string[], p: number): string | null {
  const nums = c.slice(0, 6).map(parseNumber);
  if (nums.some((n) => n == null)) return null;
  return `${formatEq2(nums[0]!, nums[1]!, nums[2]!, p)} · ${formatEq2(nums[3]!, nums[4]!, nums[5]!, p)}`;
}

function preview3(c: string[], p: number): string | null {
  const nums = c.slice(0, 12).map(parseNumber);
  if (nums.some((n) => n == null)) return null;
  return [
    formatEq3(nums[0]!, nums[1]!, nums[2]!, nums[3]!, p),
    formatEq3(nums[4]!, nums[5]!, nums[6]!, nums[7]!, p),
    formatEq3(nums[8]!, nums[9]!, nums[10]!, nums[11]!, p),
  ].join(' · ');
}

export function SystemOfEquationsForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const preview =
    input.size === 2
      ? preview2(input.coeffs, input.precision)
      : preview3(input.coeffs, input.precision);

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Solve systems of linear equations with multiple variables. Enter your
        equations and find the values of unknown variables with detailed
        step-by-step solutions.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">
          {input.size === 2
            ? 'a₁x + b₁y = c₁ · a₂x + b₂y = c₂'
            : 'a₁x + b₁y + c₁z = d₁ · …'}
        </p>
        {preview ? (
          <p className="mt-1 text-xs tabular-nums text-muted-foreground">
            {preview}
          </p>
        ) : null}
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div className="rounded-lg border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
          aria-expanded={advancedOpen}
          onClick={() => setAdvancedOpen((v) => !v)}
        >
          <span>Advanced system settings</span>
          {advancedOpen ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden />
          )}
        </button>
        {advancedOpen ? (
          <div className="space-y-3 border-t border-border px-3 py-3">
            <div>
              <label className={labelClass} htmlFor="soe-size">
                Number of variables
              </label>
              <select
                id="soe-size"
                className={inputClass}
                value={input.size}
                onChange={(e) => {
                  const size = Number(e.target.value) as SystemSize;
                  onChange({
                    ...input,
                    size,
                    coeffs: resizeCoeffs(input.coeffs, size),
                  });
                }}
              >
                <option value={2}>2 variables (x, y)</option>
                <option value={3}>3 variables (x, y, z)</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="soe-method">
                Solution method
              </label>
              <select
                id="soe-method"
                className={inputClass}
                value={input.method}
                onChange={(e) =>
                  onChange({
                    ...input,
                    method: e.target.value as SolveMethod,
                  })
                }
              >
                {METHODS.map((m) => (
                  <option key={m} value={m}>
                    {METHOD_LABELS[m]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="soe-precision">
                Calculation precision
              </label>
              <select
                id="soe-precision"
                className={inputClass}
                value={input.precision}
                onChange={(e) =>
                  onChange({
                    ...input,
                    precision: Number(e.target.value),
                  })
                }
              >
                {PRECISIONS.map((p) => (
                  <option key={p} value={p}>
                    {p} decimal place{p === 1 ? '' : 's'}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}
      </div>

      {input.size === 2 ? (
        <>
          <div>
            <p className="mb-2 text-sm font-medium text-accent">
              First equation
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Coeff
                id="soe-a1"
                label="a₁"
                tip="Coefficient of x"
                value={input.coeffs[0] ?? ''}
                onChange={(v) => onChange(setCoeff(input, 0, v))}
              />
              <Coeff
                id="soe-b1"
                label="b₁"
                tip="Coefficient of y"
                value={input.coeffs[1] ?? ''}
                onChange={(v) => onChange(setCoeff(input, 1, v))}
              />
              <Coeff
                id="soe-c1"
                label="c₁"
                tip="Constant term"
                value={input.coeffs[2] ?? ''}
                onChange={(v) => onChange(setCoeff(input, 2, v))}
              />
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-accent">
              Second equation
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Coeff
                id="soe-a2"
                label="a₂"
                tip="Coefficient of x"
                value={input.coeffs[3] ?? ''}
                onChange={(v) => onChange(setCoeff(input, 3, v))}
              />
              <Coeff
                id="soe-b2"
                label="b₂"
                tip="Coefficient of y"
                value={input.coeffs[4] ?? ''}
                onChange={(v) => onChange(setCoeff(input, 4, v))}
              />
              <Coeff
                id="soe-c2"
                label="c₂"
                tip="Constant term"
                value={input.coeffs[5] ?? ''}
                onChange={(v) => onChange(setCoeff(input, 5, v))}
              />
            </div>
          </div>
        </>
      ) : (
        [0, 1, 2].map((row) => {
          const base = row * 4;
          return (
            <div key={row}>
              <p className="mb-2 text-sm font-medium text-accent">
                Equation {row + 1}
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <Coeff
                  id={`soe-r${row}-a`}
                  label="a"
                  tip="Coefficient of x"
                  value={input.coeffs[base] ?? ''}
                  onChange={(v) => onChange(setCoeff(input, base, v))}
                />
                <Coeff
                  id={`soe-r${row}-b`}
                  label="b"
                  tip="Coefficient of y"
                  value={input.coeffs[base + 1] ?? ''}
                  onChange={(v) => onChange(setCoeff(input, base + 1, v))}
                />
                <Coeff
                  id={`soe-r${row}-c`}
                  label="c"
                  tip="Coefficient of z"
                  value={input.coeffs[base + 2] ?? ''}
                  onChange={(v) => onChange(setCoeff(input, base + 2, v))}
                />
                <Coeff
                  id={`soe-r${row}-d`}
                  label="d"
                  tip="Constant term"
                  value={input.coeffs[base + 3] ?? ''}
                  onChange={(v) => onChange(setCoeff(input, base + 3, v))}
                />
              </div>
            </div>
          );
        })
      )}

      <FieldError message={errors.coeffs} />
      <FieldError message={errors.form} />

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Result
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="text-xs text-muted-foreground">
              {result.kindLabel} · {result.methodLabel}
            </p>
            <p className="text-lg font-semibold tabular-nums sm:text-xl">
              {result.primaryResult}
            </p>
            {result.equations.map((eq) => (
              <p key={eq} className="text-xs text-muted-foreground">
                {eq}
              </p>
            ))}
            {result.determinant != null ? (
              <p className="text-xs text-muted-foreground">
                D = {result.determinant}
              </p>
            ) : null}
            {result.rankA != null ? (
              <p className="text-xs text-muted-foreground">
                rank(A) = {result.rankA}, rank([A|B]) = {result.rankAug}
              </p>
            ) : null}
            {result.verification ? (
              <p className="text-xs text-muted-foreground">
                {result.verification}
              </p>
            ) : null}
            <p>{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter all coefficients to solve the system.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      <SystemGraph result={result} />

      {result ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            aria-expanded={stepsOpen}
            onClick={() => setStepsOpen((v) => !v)}
          >
            <span>Step-by-step solution</span>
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
