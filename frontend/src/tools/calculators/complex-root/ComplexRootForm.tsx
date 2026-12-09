'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { MODEL_NOTE } from './calculation';
import { ComplexRootPlaneChart } from './ComplexRootPlaneChart';
import {
  MAX_ROOT_DEGREE,
  PRECISION_OPTIONS,
  type AngleUnit,
  type ComplexRootFieldErrors,
  type ComplexRootInput,
  type ComplexRootResult,
  type DecimalPrecision,
  type InputForm,
  type OutputForm,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';

interface Props {
  input: ComplexRootInput;
  errors: ComplexRootFieldErrors;
  result: ComplexRootResult | null;
  incomplete: boolean;
  onChange: (next: ComplexRootInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ExpandSection({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-border bg-white">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-medium text-accent"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        {open ? (
          <ChevronUp className="h-4 w-4" aria-hidden />
        ) : (
          <ChevronDown className="h-4 w-4" aria-hidden />
        )}
      </button>
      {open ? <div className="border-t border-border px-3 py-3">{children}</div> : null}
    </div>
  );
}

export function ComplexRootForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [complexOpen, setComplexOpen] = useState(true);
  const [listOpen, setListOpen] = useState(true);
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <ExpandSection
        title="Complex numbers"
        open={complexOpen}
        onToggle={() => setComplexOpen((v) => !v)}
      >
        <p className="mb-2 text-xs font-medium text-accent">I have a number in</p>
        <div className="flex flex-wrap gap-4">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="cr-input-form"
              className="accent-primary"
              checked={input.inputForm === 'cartesian'}
              onChange={() =>
                onChange({ ...input, inputForm: 'cartesian' as InputForm })
              }
            />
            Cartesian form (a + bi)
          </label>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="cr-input-form"
              className="accent-primary"
              checked={input.inputForm === 'polar'}
              onChange={() =>
                onChange({ ...input, inputForm: 'polar' as InputForm })
              }
            />
            Polar form (r∠θ)
          </label>
        </div>

        {input.inputForm === 'cartesian' ? (
          <>
            <div className={`mt-3 ${formulaClass}`}>z = a + bi</div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="cr-a">
                  a
                  <InfoTooltip label="a" text="Real component of z." />
                </label>
                <input
                  id="cr-a"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.a ? 'border-rose-400' : ''}`}
                  value={input.a}
                  placeholder="a"
                  aria-invalid={Boolean(errors.a)}
                  onChange={(e) => onChange({ ...input, a: e.target.value })}
                />
                <FieldError message={errors.a} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cr-b">
                  b
                  <InfoTooltip label="b" text="Imaginary coefficient of z." />
                </label>
                <input
                  id="cr-b"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.b ? 'border-rose-400' : ''}`}
                  value={input.b}
                  placeholder="b"
                  aria-invalid={Boolean(errors.b)}
                  onChange={(e) => onChange({ ...input, b: e.target.value })}
                />
                <FieldError message={errors.b} />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className={`mt-3 ${formulaClass}`}>z = r∠θ</div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="cr-r">
                  r
                  <InfoTooltip label="r" text="Magnitude |z| (nonnegative)." />
                </label>
                <input
                  id="cr-r"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.r ? 'border-rose-400' : ''}`}
                  value={input.r}
                  placeholder="r"
                  aria-invalid={Boolean(errors.r)}
                  onChange={(e) => onChange({ ...input, r: e.target.value })}
                />
                <FieldError message={errors.r} />
              </div>
              <div>
                <label className={labelClass} htmlFor="cr-theta">
                  θ
                  <InfoTooltip label="θ" text="Argument of z." />
                </label>
                <input
                  id="cr-theta"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} ${errors.theta ? 'border-rose-400' : ''}`}
                  value={input.theta}
                  placeholder="θ"
                  aria-invalid={Boolean(errors.theta)}
                  onChange={(e) =>
                    onChange({ ...input, theta: e.target.value })
                  }
                />
                <FieldError message={errors.theta} />
              </div>
            </div>
            <div className="mt-3">
              <label className={labelClass} htmlFor="cr-angle">
                Angle unit
              </label>
              <select
                id="cr-angle"
                className={inputClass}
                value={input.angleUnit}
                onChange={(e) =>
                  onChange({
                    ...input,
                    angleUnit: e.target.value as AngleUnit,
                  })
                }
              >
                <option value="degrees">Degrees</option>
                <option value="radians">Radians</option>
              </select>
            </div>
          </>
        )}

        <div className="mt-4">
          <label className={labelClass} htmlFor="cr-n">
            I need
            <InfoTooltip
              label="Root degree"
              text={`Positive integer n from 1 to ${MAX_ROOT_DEGREE}.`}
            />
          </label>
          <div className="flex items-center gap-2">
            <input
              id="cr-n"
              type="text"
              inputMode="numeric"
              className={`${inputClass} max-w-[8rem] ${errors.n ? 'border-rose-400' : ''}`}
              value={input.n}
              placeholder="n"
              aria-invalid={Boolean(errors.n)}
              onChange={(e) => onChange({ ...input, n: e.target.value })}
            />
            <span className="text-sm text-muted-foreground">th roots</span>
          </div>
          <FieldError message={errors.n} />
        </div>

        <p className="mb-2 mt-4 text-xs font-medium text-accent">
          I want output in
        </p>
        <div className="flex flex-col gap-2">
          {(
            [
              ['cartesian', 'Cartesian form (a + bi)'],
              ['polar', 'Polar form (r∠θ)'],
              ['both', 'Both forms'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="cr-output"
                className="accent-primary"
                checked={input.outputForm === value}
                onChange={() =>
                  onChange({ ...input, outputForm: value as OutputForm })
                }
              />
              {label}
            </label>
          ))}
        </div>

        <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 accent-primary"
            checked={input.setPrecision}
            onChange={(e) =>
              onChange({ ...input, setPrecision: e.target.checked })
            }
          />
          I want to set output precision
        </label>
        {input.setPrecision ? (
          <div className="mt-2">
            <label className={labelClass} htmlFor="cr-precision">
              Precision
            </label>
            <select
              id="cr-precision"
              className={inputClass}
              value={input.precision}
              onChange={(e) =>
                onChange({
                  ...input,
                  precision: Number(e.target.value) as DecimalPrecision,
                })
              }
            >
              {PRECISION_OPTIONS.map((p) => (
                <option key={p} value={p}>
                  {p} decimal place{p === 1 ? '' : 's'}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </ExpandSection>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <ExpandSection
        title="List of roots"
        open={listOpen}
        onToggle={() => setListOpen((v) => !v)}
      >
        <div className={outClass} aria-live="polite">
          {result ? (
            <div className="space-y-3 text-sm text-accent">
              <p className="text-xs text-muted-foreground">
                z = {result.zFormatted}
                {result.zPolarFormatted
                  ? ` · ${result.zPolarFormatted}`
                  : ''}{' '}
                · n = {result.n}
              </p>
              {result.isZero ? (
                <p className="font-semibold">
                  Unique root: 0 (multiplicity {result.multiplicity})
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[240px] border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-border text-left text-xs text-muted-foreground">
                        <th className="py-1.5 pr-2 font-medium">Root</th>
                        {input.outputForm !== 'polar' ? (
                          <th className="py-1.5 pr-2 font-medium">Cartesian</th>
                        ) : null}
                        {input.outputForm !== 'cartesian' ? (
                          <th className="py-1.5 font-medium">Polar</th>
                        ) : null}
                      </tr>
                    </thead>
                    <tbody>
                      {result.roots.map((w) => (
                        <tr key={w.k} className="border-b border-border/60">
                          <td className="py-1.5 pr-2 tabular-nums">w{w.k}</td>
                          {input.outputForm !== 'polar' ? (
                            <td className="py-1.5 pr-2 font-medium tabular-nums">
                              {w.cartesianFormatted}
                            </td>
                          ) : null}
                          {input.outputForm !== 'cartesian' ? (
                            <td className="py-1.5 tabular-nums">
                              {w.polarFormatted}
                            </td>
                          ) : null}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              <p className="text-sm">{result.explanation}</p>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {incomplete
                ? 'Fill in all the parameters above to see the list of complex roots.'
                : 'Fix the highlighted inputs to calculate.'}
            </p>
          )}
        </div>

        {result && !result.isZero ? (
          <div className="mt-3">
            <ComplexRootPlaneChart
              zRe={result.zRe}
              zIm={result.zIm}
              rootMagnitude={result.rootMagnitude}
              roots={result.roots}
            />
          </div>
        ) : null}

        {result ? (
          <div className="mt-3 rounded-lg border border-border bg-white">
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
      </ExpandSection>
    </div>
  );
}
