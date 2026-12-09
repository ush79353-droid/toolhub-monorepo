'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  formatNum,
  formatPolynomial,
  MODEL_NOTE,
  parseNumber,
} from './calculation';
import {
  DEGREE_OPTIONS,
  resizeCoeffs,
  type RationalZerosInput,
  type RationalZerosResult,
  type RzFieldErrors,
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

interface Props {
  input: RationalZerosInput;
  errors: RzFieldErrors;
  result: RationalZerosResult | null;
  incomplete: boolean;
  onChange: (next: RationalZerosInput) => void;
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
  if (power === 0) return 'Constant term a₀';
  if (power === 1) return 'Coefficient of x';
  return `Coefficient of x${power}`;
}

function livePreview(input: RationalZerosInput): string | null {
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
  if (nums.every((c) => Math.abs(c) < 1e-14)) return null;
  return formatPolynomial(nums);
}

export function RationalZerosForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [synthOpen, setSynthOpen] = useState(false);
  const preview = livePreview(input);
  const powers = Array.from(
    { length: input.degree + 1 },
    (_, i) => input.degree - i,
  );
  const precision = input.precision;

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Find possible rational zeros of a polynomial using the Rational Root
        Theorem. Generate candidates, test roots, and view detailed solutions.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">Rational Root Theorem</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Possible zeros = ± (factors of a₀) / (factors of aₙ)
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="rz-degree">
          Degree of the polynomial
          <InfoTooltip
            label="Degree"
            text="Polynomial degree from 2 to 10. Fields update when you change degree."
          />
        </label>
        <select
          id="rz-degree"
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
              Degree {d}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="mb-2 text-[13px] font-medium text-accent">
          Enter polynomial coefficients
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {powers.map((power) => (
            <div key={power}>
              <label className={labelClass} htmlFor={`rz-c-${power}`}>
                {powerLabel(power)}
              </label>
              <input
                id={`rz-c-${power}`}
                type="text"
                inputMode="decimal"
                className={`${inputClass} ${errors.coeffs || (power === input.degree && errors.leading) ? 'border-rose-400' : ''}`}
                value={input.coeffs[power] ?? ''}
                placeholder={power === input.degree ? 'aₙ' : `a${power}`}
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
      </div>

      {preview ? (
        <p className="text-sm font-medium tabular-nums text-accent">
          P(x) = {preview}
        </p>
      ) : null}

      <div className="rounded-lg border border-border bg-white">
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
          aria-expanded={settingsOpen}
          onClick={() => setSettingsOpen((v) => !v)}
        >
          <span>Calculation settings</span>
          {settingsOpen ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden />
          )}
        </button>
        {settingsOpen ? (
          <div className="space-y-3 border-t border-border px-3 py-3">
            <div>
              <label className={labelClass} htmlFor="rz-precision">
                Decimal precision
              </label>
              <select
                id="rz-precision"
                className={inputClass}
                value={input.precision}
                onChange={(e) =>
                  onChange({ ...input, precision: Number(e.target.value) })
                }
              >
                {[2, 4, 6, 8].map((p) => (
                  <option key={p} value={p}>
                    {p} decimal places
                  </option>
                ))}
              </select>
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="accent-primary"
                checked={input.showSynthetic}
                onChange={(e) =>
                  onChange({ ...input, showSynthetic: e.target.checked })
                }
              />
              Show polynomial / synthetic division
            </label>
          </div>
        ) : null}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Results
        </p>
        {result ? (
          <div className="mt-2 space-y-4 text-sm text-accent">
            <p className="text-lg font-semibold tabular-nums sm:text-xl">
              {result.primaryResult}
            </p>
            <p className="font-medium">P(x) = {result.formattedP}</p>

            {result.identicallyZero ? (
              <p className={calloutClass}>
                The zero polynomial has every number as a root.
              </p>
            ) : null}

            {!result.identicallyZero && !result.constantNonzero ? (
              <>
                <div className="grid gap-1 text-xs sm:grid-cols-2">
                  <p>Leading aₙ = {formatNum(result.leading, precision)}</p>
                  <p>Constant a₀ = {formatNum(result.constant, precision)}</p>
                  <p>
                    Factors of |a₀|:{' '}
                    {result.factorP.join(', ') || '—'}
                  </p>
                  <p>
                    Factors of |aₙ|:{' '}
                    {result.factorQ.join(', ') || '—'}
                  </p>
                </div>

                {result.zeroMultiplicity > 0 ? (
                  <p className="text-xs">
                    x = 0 is a root with multiplicity{' '}
                    {result.zeroMultiplicity}.
                  </p>
                ) : null}

                <div>
                  <p className="text-xs font-semibold uppercase text-muted-foreground">
                    Possible rational zeros
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {result.candidates.length ? (
                      result.candidates.map((c) => (
                        <span
                          key={c}
                          className="rounded-full border border-border bg-white px-2.5 py-0.5 text-xs tabular-nums"
                        >
                          {c}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        none
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase text-muted-foreground">
                    Actual rational zeros
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {result.actualRoots.length ? (
                      result.actualRoots.map((r, i) => (
                        <span
                          key={`${r}-${i}`}
                          className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-medium tabular-nums text-accent"
                        >
                          {r}
                          {result.multiplicities[i]! > 1
                            ? ` (×${result.multiplicities[i]})`
                            : ''}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        No rational zeros
                      </span>
                    )}
                  </div>
                </div>

                {result.tests.length > 0 ? (
                  <div className="overflow-x-auto">
                    <p className="mb-1 text-xs font-semibold uppercase text-muted-foreground">
                      Verify rational zeros
                    </p>
                    <table className="w-full min-w-[280px] border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-border text-left text-xs text-muted-foreground">
                          <th className="py-1.5 pr-2">Candidate</th>
                          <th className="py-1.5 pr-2 text-right">P(r)</th>
                          <th className="py-1.5">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.tests.map((t) => (
                          <tr
                            key={`${t.p}/${t.q}`}
                            className="border-b border-border/60"
                          >
                            <td className="py-1.5 pr-2 tabular-nums">
                              {t.display}
                            </td>
                            <td className="py-1.5 pr-2 text-right tabular-nums">
                              {formatNum(t.pr, precision)}
                            </td>
                            <td className="py-1.5">
                              <span
                                className={
                                  t.isRoot
                                    ? 'text-xs font-medium text-emerald-700'
                                    : 'text-xs text-muted-foreground'
                                }
                              >
                                {t.isRoot ? 'Root' : 'Not a root'}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}

                {result.factoredForm ? (
                  <div className={formulaClass}>
                    <p className="text-xs font-medium text-muted-foreground">
                      Factored form
                    </p>
                    <p className="mt-1 font-medium tabular-nums">
                      P(x) = {result.factoredForm}
                    </p>
                  </div>
                ) : null}
              </>
            ) : null}

            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? 'Enter coefficients to find possible rational zeros.'
              : 'Fix the highlighted inputs to calculate.'}
          </p>
        )}
      </div>

      {result && result.syntheticSteps.length > 0 ? (
        <div className="rounded-lg border border-border bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-medium text-accent"
            aria-expanded={synthOpen}
            onClick={() => setSynthOpen((v) => !v)}
          >
            <span>Synthetic division</span>
            {synthOpen ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden />
            )}
          </button>
          {synthOpen ? (
            <div className="space-y-3 border-t border-border px-3 py-2 text-xs text-muted-foreground">
              {result.syntheticSteps.map((s, idx) => (
                <div key={`${s.root}-${idx}`}>
                  <p className="font-medium text-accent">
                    Divide by (x − {s.root})
                  </p>
                  <p>Coeffs: {s.row.map((v) => formatNum(v, precision)).join(', ')}</p>
                  <p>
                    Brought down:{' '}
                    {s.brought.map((v) => formatNum(v, precision)).join(', ')}
                  </p>
                  <p>Remainder: {formatNum(s.remainder, precision)}</p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}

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
