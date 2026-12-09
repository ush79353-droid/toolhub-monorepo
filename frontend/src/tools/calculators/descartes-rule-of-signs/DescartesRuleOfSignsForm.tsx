'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { formatPolynomial, MODEL_NOTE, parseNumber } from './calculation';
import {
  DEGREE_OPTIONS,
  resizeCoeffs,
  type DescartesRuleOfSignsFieldErrors,
  type DescartesRuleOfSignsInput,
  type DescartesRuleOfSignsResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: DescartesRuleOfSignsInput;
  errors: DescartesRuleOfSignsFieldErrors;
  result: DescartesRuleOfSignsResult | null;
  incomplete: boolean;
  onChange: (next: DescartesRuleOfSignsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function powerLabel(power: number): string {
  if (power === 0) return 'x⁰ (constant)';
  if (power === 1) return 'x¹';
  return `x${power}`;
}

function livePreview(input: DescartesRuleOfSignsInput): string | null {
  const nums: number[] = [];
  for (let i = 0; i <= input.degree; i++) {
    const raw = input.coeffs[i] ?? '';
    if (!raw.trim()) nums.push(0);
    else {
      const n = parseNumber(raw);
      if (n == null) return null;
      nums.push(n);
    }
  }
  if (nums.every((c) => c === 0)) return null;
  return formatPolynomial(nums);
}

export function DescartesRuleOfSignsForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const preview = livePreview(input);
  // Show highest power first
  const powers = Array.from({ length: input.degree + 1 }, (_, i) => input.degree - i);

  return (
    <div className="space-y-4">
      <div className={formulaClass}>
        <p className="font-medium">Descartes&apos; Rule of Signs</p>
        <p className="mt-1 text-xs text-muted-foreground">
          P(x) = aₙxⁿ + … + a₁x + a₀ — enter the coefficients:
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="dr-degree">
          Degree
          <InfoTooltip label="Degree" text="Polynomial degree from 1 to 10." />
        </label>
        <select
          id="dr-degree"
          className={inputClass}
          value={input.degree}
          onChange={(e) => {
            const degree = Number(e.target.value);
            onChange({
              ...input,
              degree,
              coeffs: resizeCoeffs(input.coeffs, degree),
            });
          }}
        >
          {DEGREE_OPTIONS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {powers.map((power) => (
          <div key={power}>
            <label className={labelClass} htmlFor={`dr-c-${power}`}>
              {powerLabel(power)}
            </label>
            <input
              id={`dr-c-${power}`}
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.coeffs || (power === input.degree && errors.leading) ? 'border-rose-400' : ''}`}
              value={input.coeffs[power] ?? ''}
              placeholder={`a${power === 0 ? '₀' : power}`}
              onChange={(e) => {
                const next = [...input.coeffs];
                next[power] = e.target.value;
                onChange({ ...input, coeffs: next });
              }}
            />
          </div>
        ))}
      </div>
      <FieldError message={errors.coeffs} />
      <FieldError message={errors.leading} />

      {preview ? (
        <p className="text-sm font-medium tabular-nums text-accent">
          P(x) = {preview}
        </p>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <div className="mt-2 space-y-3 text-sm text-accent">
            <p className="font-medium">P(x) = {result.formattedP}</p>

            <div>
              <p className="text-xs font-semibold uppercase text-muted-foreground">
                Positive real roots
              </p>
              <p>Sign changes in P(x): {result.positiveSignChanges}</p>
              <p>
                Possible counts:{' '}
                {result.possiblePositive.join(' or ')}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-muted-foreground">
                Negative real roots
              </p>
              <p className="text-xs text-muted-foreground">
                P(−x) = {result.formattedNegP}
              </p>
              <p>Sign changes in P(−x): {result.negativeSignChanges}</p>
              <p>
                Possible counts:{' '}
                {result.possibleNegative.join(' or ')}
              </p>
            </div>

            {result.zeroMultiplicity > 0 ? (
              <p>
                Root x = 0 has multiplicity {result.zeroMultiplicity}.
              </p>
            ) : null}

            <div className="overflow-x-auto">
              <p className="mb-1 text-xs font-semibold uppercase text-muted-foreground">
                Possible combinations
              </p>
              <table className="w-full min-w-[260px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs text-muted-foreground">
                    <th className="py-1.5 pr-2">+</th>
                    <th className="py-1.5 pr-2">−</th>
                    {result.zeroMultiplicity > 0 ? (
                      <th className="py-1.5 pr-2">0</th>
                    ) : null}
                    <th className="py-1.5">Total real</th>
                  </tr>
                </thead>
                <tbody>
                  {result.combinations.map((row) => (
                    <tr
                      key={`${row.positive}-${row.negative}`}
                      className="border-b border-border/60"
                    >
                      <td className="py-1.5 pr-2 tabular-nums">
                        {row.positive}
                      </td>
                      <td className="py-1.5 pr-2 tabular-nums">
                        {row.negative}
                      </td>
                      {result.zeroMultiplicity > 0 ? (
                        <td className="py-1.5 pr-2 tabular-nums">
                          {row.zero}
                        </td>
                      ) : null}
                      <td className="py-1.5 tabular-nums">{row.totalReal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid gap-1 text-xs sm:grid-cols-2">
              <p>Degree: {result.degree}</p>
              <p>Max real roots: {result.maxReal}</p>
              <p>Min non-real roots: {result.minNonReal}</p>
            </div>
            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter coefficients to apply Descartes’ Rule of Signs.'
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
