'use client';

import type { ReactNode } from 'react';
import {
  FORMAT_OPTIONS,
  FORMAT_SPECS,
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  type FloatingPointInput,
  type FloatingPointResult,
  type FpFieldErrors,
  type FpFormat,
  type FpMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 font-mono text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: FloatingPointInput;
  errors: FpFieldErrors;
  result: FloatingPointResult | null;
  onChange: (next: FloatingPointInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Accordion({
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
    <div className="rounded-xl border border-border bg-muted/15">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 px-3.5 py-3 text-left text-[13px] font-semibold text-accent sm:px-4"
        aria-expanded={open}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span
          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-white text-xs transition-transform ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden
        >
          ▾
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

function BitVisualizer({ result }: { result: FloatingPointResult }) {
  const { spec, signBit, exponentBits, fractionBits } = result;
  return (
    <div className="space-y-2">
      <p className="text-[13px] font-semibold text-accent">
        IEEE 754 bit layout
      </p>
      <div className="flex flex-wrap gap-1 font-mono text-[11px] leading-none sm:text-xs">
        <span
          className="rounded bg-rose-100 px-1.5 py-2 text-rose-900"
          title="Sign"
        >
          {signBit}
        </span>
        <span
          className="rounded bg-amber-100 px-1.5 py-2 text-amber-950 break-all"
          title="Exponent"
        >
          {exponentBits}
        </span>
        <span
          className="rounded bg-sky-100 px-1.5 py-2 text-sky-950 break-all"
          title="Fraction"
        >
          {fractionBits}
        </span>
      </div>
      <ul className="space-y-0.5 text-xs text-muted-foreground">
        <li>
          <span className="inline-block h-2 w-2 rounded-sm bg-rose-300" /> Sign:{' '}
          {spec.signBits} bit
        </li>
        <li>
          <span className="inline-block h-2 w-2 rounded-sm bg-amber-300" />{' '}
          Exponent: {spec.expBits} bits (bias {spec.bias})
        </li>
        <li>
          <span className="inline-block h-2 w-2 rounded-sm bg-sky-300" />{' '}
          Fraction: {spec.fracBits} bits
        </li>
        <li>Total: {spec.totalBits} bits</li>
      </ul>
    </div>
  );
}

export function FloatingPointForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<FloatingPointInput>) =>
    onChange({ ...input, ...partial });
  const spec = FORMAT_SPECS[input.format];
  const binaryMode = input.mode === 'binary-to-decimal';
  const showPrecision =
    input.precisionOpen || input.mode === 'precision';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="fp-mode">
          Calculation mode
        </label>
        <select
          id="fp-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => {
            const mode = e.target.value as FpMode;
            patch({
              mode,
              precisionOpen: mode === 'precision' ? true : input.precisionOpen,
            });
          }}
        >
          {MODE_OPTIONS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="fp-format">
          Floating-point format
        </label>
        <select
          id="fp-format"
          className={selectClass}
          value={input.format}
          onChange={(e) => patch({ format: e.target.value as FpFormat })}
        >
          {FORMAT_OPTIONS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
        <p className="mt-2 text-xs text-muted-foreground">
          {spec.totalBits} bits · sign {spec.signBits} · exp {spec.expBits} ·
          frac {spec.fracBits} · bias {spec.bias} · ~{spec.decimalDigits}{' '}
          decimal digits
        </p>
      </div>

      {binaryMode ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="fp-bin">
            Binary bit pattern ({spec.totalBits} bits)
          </label>
          <input
            id="fp-bin"
            type="text"
            className={`${inputClass} font-mono`}
            value={input.binaryText}
            placeholder={'0'.repeat(Math.min(spec.totalBits, 32))}
            onChange={(e) => patch({ binaryText: e.target.value })}
            aria-invalid={Boolean(errors.binaryText)}
          />
          <FieldError message={errors.binaryText} />
        </div>
      ) : (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="fp-num">
            Enter number
          </label>
          <input
            id="fp-num"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.decimalText}
            placeholder="12.5 or 1.25e-4"
            onChange={(e) => patch({ decimalText: e.target.value })}
            aria-invalid={Boolean(errors.decimalText)}
          />
          <FieldError message={errors.decimalText} />
        </div>
      )}

      <div className={outClass}>
        <p className="mb-3 text-[13px] font-semibold text-accent">Results</p>
        <div className="space-y-3">
          <ResultRow
            id="fp-out-dec"
            label="Decimal value"
            value={result?.displayOriginal ?? result?.displayRepresented ?? '—'}
          />
          <ResultRow
            id="fp-out-rep"
            label="Approximated / represented value"
            value={result?.displayRepresented ?? '—'}
          />
          <ResultRow
            id="fp-out-bits"
            label="Binary representation"
            value={result?.displayBitsGrouped ?? '—'}
            mono
          />
          <ResultRow
            id="fp-out-sign"
            label="Sign bit"
            value={result?.signBit ?? '—'}
          />
          <ResultRow
            id="fp-out-exp"
            label="Exponent bits / decoded"
            value={
              result
                ? `${result.exponentBits} (stored ${result.storedExponent}${
                    result.actualExponent != null
                      ? `, E=${result.actualExponent}`
                      : ''
                  })`
                : '—'
            }
            mono
          />
          <ResultRow
            id="fp-out-frac"
            label="Fraction / significand"
            value={
              result
                ? `${result.fractionBits} · ${result.significand}`
                : '—'
            }
            mono
          />
          <ResultRow
            id="fp-out-hex"
            label="Hexadecimal"
            value={result?.displayHex ?? '—'}
            mono
          />
          <ResultRow
            id="fp-out-class"
            label="Classification"
            value={result?.displayClass ?? '—'}
          />
          <ResultRow
            id="fp-out-err"
            label="Rounding error (original − represented)"
            value={result?.displayError ?? '—'}
          />
        </div>
        {result ? (
          <div className="mt-4 border-t border-primary/15 pt-3">
            <BitVisualizer result={result} />
          </div>
        ) : null}
      </div>

      <Accordion
        title="Precision and floating-point analysis"
        open={showPrecision}
        onToggle={() => patch({ precisionOpen: !input.precisionOpen })}
      >
        <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          <SpecItem label="Format" value={spec.label} />
          <SpecItem
            label="Machine epsilon"
            value={spec.machineEpsilon.toExponential(6)}
          />
          <SpecItem
            label="≈ Decimal digits"
            value={String(spec.decimalDigits)}
          />
          <SpecItem
            label="Min positive normal"
            value={spec.minNormal.toExponential(6)}
          />
          <SpecItem
            label="Min positive subnormal"
            value={spec.minSubnormal.toExponential(6)}
          />
          <SpecItem
            label="Max finite"
            value={spec.maxFinite.toExponential(6)}
          />
          <SpecItem
            label="Absolute error"
            value={result?.displayError ?? '—'}
          />
          <SpecItem
            label="Relative error"
            value={result?.displayRelError ?? '—'}
          />
        </dl>
      </Accordion>
    </div>
  );
}

function ResultRow({
  id,
  label,
  value,
  mono,
}: {
  id: string;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        readOnly
        className={`${resultInputClass} ${mono ? 'break-all' : ''}`}
        value={value}
      />
    </div>
  );
}

function SpecItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-white px-3 py-2">
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 break-all font-mono text-sm text-accent">
        {value}
      </dd>
    </div>
  );
}
