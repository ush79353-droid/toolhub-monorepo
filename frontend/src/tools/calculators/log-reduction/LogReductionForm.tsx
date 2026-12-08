'use client';

import type {
  LogReductionFieldErrors,
  LogReductionInput,
  LogReductionResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

const EXPONENTS = Array.from({ length: 21 }, (_, i) => i);

interface Props {
  input: LogReductionInput;
  errors: LogReductionFieldErrors;
  result: LogReductionResult | null;
  onChange: (input: LogReductionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function CfuRow({
  id,
  label,
  mantissa,
  exponent,
  mantissaError,
  exponentError,
  onMantissa,
  onExponent,
}: {
  id: string;
  label: string;
  mantissa: string;
  exponent: string;
  mantissaError?: string;
  exponentError?: string;
  onMantissa: (v: string) => void;
  onExponent: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <div className={shellClass}>
          <input
            id={id}
            className={inputClass}
            inputMode="decimal"
            value={mantissa}
            onChange={(e) => onMantissa(e.target.value)}
            aria-invalid={Boolean(mantissaError)}
            autoComplete="off"
          />
        </div>
        <select
          className={selectClass}
          aria-label={`${label} power of ten`}
          value={exponent}
          onChange={(e) => onExponent(e.target.value)}
        >
          {EXPONENTS.map((e) => (
            <option key={e} value={String(e)}>
              {`×10${String(e).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])}`} CFU
            </option>
          ))}
        </select>
      </div>
      <FieldError message={mantissaError ?? exponentError} />
    </div>
  );
}

export function LogReductionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<LogReductionInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <div className={sectionClass}>
        <CfuRow
          id="lr-init"
          label="Initial CFU amount"
          mantissa={input.initialMantissa}
          exponent={input.initialExponent}
          mantissaError={errors.initialMantissa}
          exponentError={errors.initialExponent}
          onMantissa={(v) => set({ initialMantissa: v })}
          onExponent={(v) => set({ initialExponent: v })}
        />
        <CfuRow
          id="lr-final"
          label="Final CFU amount"
          mantissa={input.finalMantissa}
          exponent={input.finalExponent}
          mantissaError={errors.finalMantissa}
          exponentError={errors.finalExponent}
          onMantissa={(v) => set({ finalMantissa: v })}
          onExponent={(v) => set({ finalExponent: v })}
        />
        <div>
          <p className={labelClass}>Log reduction</p>
          <div className={readClass}>
            {result ? String(result.logReduction) : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Percentage reduction</p>
          <div className={readClass}>
            {result ? `${result.percentageReduction}%` : '—'}
          </div>
        </div>
      </div>
      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
    </div>
  );
}
