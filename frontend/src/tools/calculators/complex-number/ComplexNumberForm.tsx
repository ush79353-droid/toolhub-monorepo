'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  formatAngle,
  formatComplex,
  formatDec,
  modulus,
  MODEL_NOTE,
  parseNumber,
} from './calculation';
import {
  BINARY_OPERATIONS,
  OPERATION_LABELS,
  PRECISION_OPTIONS,
  UNARY_OPERATIONS,
  type AngleUnit,
  type ComplexNumberFieldErrors,
  type ComplexNumberInput,
  type ComplexNumberResult,
  type ComplexOperation,
  type DecimalPrecision,
  isBinaryOperation,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const mutedBox =
  'rounded-lg border border-border bg-muted/30 px-3 py-2 text-xs tabular-nums text-muted-foreground';

interface Props {
  input: ComplexNumberInput;
  errors: ComplexNumberFieldErrors;
  result: ComplexNumberResult | null;
  incomplete: boolean;
  onChange: (next: ComplexNumberInput) => void;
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

function livePolar(
  reRaw: string,
  imRaw: string,
  precision: DecimalPrecision,
  angleUnit: AngleUnit,
): { mod: string; arg: string; cart: string } | null {
  const reEmpty = !reRaw.trim();
  const imEmpty = !imRaw.trim();
  if (reEmpty && imEmpty) return null;
  const re = reEmpty ? 0 : parseNumber(reRaw);
  const im = imEmpty ? 0 : parseNumber(imRaw);
  if (re == null || im == null) return null;
  const m = modulus({ re, im });
  const th =
    Math.abs(re) < 1e-14 && Math.abs(im) < 1e-14
      ? null
      : Math.atan2(im, re);
  return {
    mod: formatDec(m, precision),
    arg: th == null ? 'undefined' : formatAngle(th, angleUnit, precision),
    cart: formatComplex(re, im, precision),
  };
}

export function ComplexNumberForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [z1Open, setZ1Open] = useState(true);
  const [z2Open, setZ2Open] = useState(true);
  const [opsOpen, setOpsOpen] = useState(true);
  const [stepsOpen, setStepsOpen] = useState(true);

  const binary = isBinaryOperation(input.operation);
  const z1Polar = livePolar(input.a, input.b, input.precision, input.angleUnit);
  const z2Polar = livePolar(input.c, input.d, input.precision, input.angleUnit);

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <ExpandSection
        title="First number (z₁)"
        open={z1Open}
        onToggle={() => setZ1Open((v) => !v)}
      >
        <div className={formulaClass}>z₁ = a + bi</div>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="cn-a">
              Real part (a)
              <InfoTooltip label="Real part a" text="Real component of z₁." />
            </label>
            <input
              id="cn-a"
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
            <label className={labelClass} htmlFor="cn-b">
              Imaginary part (b)
              <InfoTooltip
                label="Imaginary part b"
                text="Coefficient of i in z₁ = a + bi."
              />
            </label>
            <input
              id="cn-b"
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
        {z1Polar ? (
          <div className={`mt-3 grid gap-2 sm:grid-cols-3 ${mutedBox}`}>
            <p>z₁ = {z1Polar.cart}</p>
            <p>|z₁| = {z1Polar.mod}</p>
            <p>arg = {z1Polar.arg}</p>
          </div>
        ) : null}
      </ExpandSection>

      <ExpandSection
        title="Second number (z₂)"
        open={z2Open}
        onToggle={() => setZ2Open((v) => !v)}
      >
        <div className={formulaClass}>z₂ = c + di</div>
        {!binary ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Not required for the selected unary operation.
          </p>
        ) : null}
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="cn-c">
              Real part (c)
              <InfoTooltip label="Real part c" text="Real component of z₂." />
            </label>
            <input
              id="cn-c"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.c ? 'border-rose-400' : ''}`}
              value={input.c}
              placeholder="c"
              disabled={!binary}
              aria-invalid={Boolean(errors.c)}
              onChange={(e) => onChange({ ...input, c: e.target.value })}
            />
            <FieldError message={errors.c} />
          </div>
          <div>
            <label className={labelClass} htmlFor="cn-d">
              Imaginary part (d)
              <InfoTooltip
                label="Imaginary part d"
                text="Coefficient of i in z₂ = c + di."
              />
            </label>
            <input
              id="cn-d"
              type="text"
              inputMode="decimal"
              className={`${inputClass} ${errors.d ? 'border-rose-400' : ''}`}
              value={input.d}
              placeholder="d"
              disabled={!binary}
              aria-invalid={Boolean(errors.d)}
              onChange={(e) => onChange({ ...input, d: e.target.value })}
            />
            <FieldError message={errors.d} />
          </div>
        </div>
        {binary && z2Polar ? (
          <div className={`mt-3 grid gap-2 sm:grid-cols-3 ${mutedBox}`}>
            <p>z₂ = {z2Polar.cart}</p>
            <p>|z₂| = {z2Polar.mod}</p>
            <p>arg = {z2Polar.arg}</p>
          </div>
        ) : null}
      </ExpandSection>

      <ExpandSection
        title="Operations and settings"
        open={opsOpen}
        onToggle={() => setOpsOpen((v) => !v)}
      >
        <p className="mb-2 text-xs font-medium text-accent">Basic operations</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {BINARY_OPERATIONS.map((op) => (
            <label
              key={op}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="cn-op"
                className="accent-primary"
                checked={input.operation === op}
                onChange={() =>
                  onChange({ ...input, operation: op as ComplexOperation })
                }
              />
              {OPERATION_LABELS[op]}
            </label>
          ))}
        </div>

        <p className="mb-2 mt-4 text-xs font-medium text-accent">
          Advanced (on z₁)
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {UNARY_OPERATIONS.map((op) => (
            <label
              key={op}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="cn-op"
                className="accent-primary"
                checked={input.operation === op}
                onChange={() =>
                  onChange({ ...input, operation: op as ComplexOperation })
                }
              />
              {OPERATION_LABELS[op]}
            </label>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="cn-precision">
              Precision
            </label>
            <select
              id="cn-precision"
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
          <div>
            <label className={labelClass} htmlFor="cn-angle">
              Angle unit
            </label>
            <select
              id="cn-angle"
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
        </div>
      </ExpandSection>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass} aria-live="polite">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Result
        </p>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            <p className="text-xs text-muted-foreground">
              {result.operationLabel}
            </p>
            <p>
              z₁ ={' '}
              <span className="font-semibold tabular-nums">
                {result.z1Formatted}
              </span>
            </p>
            {result.z2Formatted ? (
              <p>
                z₂ ={' '}
                <span className="font-semibold tabular-nums">
                  {result.z2Formatted}
                </span>
              </p>
            ) : null}
            <p className="text-lg font-semibold tabular-nums">
              {result.resultFormatted}
            </p>
            {!result.isScalar ? (
              <div className="grid gap-1 text-xs sm:grid-cols-2">
                <p>Real part: {formatDec(result.resultReal, input.precision)}</p>
                <p>
                  Imaginary part:{' '}
                  {formatDec(result.resultImag, input.precision)}
                </p>
                <p>|result| = {result.modulusFormatted}</p>
                <p>arg = {result.argumentFormatted}</p>
              </div>
            ) : null}
            {!result.isScalar ? (
              <p className="text-xs text-muted-foreground">
                Polar: {result.polarFormatted}
              </p>
            ) : null}
            <p className="text-sm">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            {incomplete
              ? binary
                ? 'Enter z₁ and z₂ components to calculate.'
                : 'Enter z₁ components to calculate.'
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
    </div>
  );
}
