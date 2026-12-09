'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import type {
  AddSubFractionsInput,
  AddSubFractionsResult,
  AsfFieldErrors,
  FractionFormat,
  FractionOp,
  FractionParts,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-3.5 py-3 text-sm text-accent';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const groupClass =
  'rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';
const cardClass = 'rounded-xl border border-border bg-muted/20 p-3.5 space-y-3';

interface Props {
  input: AddSubFractionsInput;
  errors: AsfFieldErrors;
  result: AddSubFractionsResult | null;
  incomplete: boolean;
  onChange: (next: AddSubFractionsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function FractionCard({
  title,
  parts,
  format,
  errors,
  onChange,
  idPrefix,
}: {
  title: string;
  parts: FractionParts;
  format: FractionFormat;
  errors: { whole?: string; num?: string; den?: string };
  onChange: (next: FractionParts) => void;
  idPrefix: string;
}) {
  return (
    <div className={cardClass}>
      <p className="text-sm font-semibold text-accent">{title}</p>
      {format === 'mixed' ? (
        <div>
          <label className={labelClass} htmlFor={`${idPrefix}-w`}>
            Whole number
          </label>
          <input
            id={`${idPrefix}-w`}
            type="text"
            inputMode="numeric"
            className={`${inputClass} ${errors.whole ? 'border-rose-400' : ''}`}
            value={parts.whole}
            placeholder="0"
            onChange={(e) => onChange({ ...parts, whole: e.target.value })}
          />
          <FieldError message={errors.whole} />
        </div>
      ) : null}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor={`${idPrefix}-n`}>
            Numerator
          </label>
          <input
            id={`${idPrefix}-n`}
            type="text"
            inputMode="numeric"
            className={`${inputClass} ${errors.num ? 'border-rose-400' : ''}`}
            value={parts.numerator}
            placeholder="n"
            onChange={(e) => onChange({ ...parts, numerator: e.target.value })}
          />
          <FieldError message={errors.num} />
        </div>
        <div>
          <label className={labelClass} htmlFor={`${idPrefix}-d`}>
            Denominator
          </label>
          <input
            id={`${idPrefix}-d`}
            type="text"
            inputMode="numeric"
            className={`${inputClass} ${errors.den ? 'border-rose-400' : ''}`}
            value={parts.denominator}
            placeholder="d"
            onChange={(e) =>
              onChange({ ...parts, denominator: e.target.value })
            }
          />
          <FieldError message={errors.den} />
        </div>
      </div>
    </div>
  );
}

export function AddSubFractionsForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Add or subtract two fractions — like or unlike denominators, simple or
        mixed — with automatic LCD and simplification.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">
          a/b ± c/d = (ad ± bc) / bd · then simplify
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <fieldset>
        <legend className={labelClass}>Operation</legend>
        <div className="flex flex-wrap gap-4 text-sm text-accent">
          {(
            [
              ['add', 'Addition'],
              ['subtract', 'Subtraction'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="asf-op"
                checked={input.operation === value}
                onChange={() =>
                  onChange({ ...input, operation: value as FractionOp })
                }
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelClass}>They are in</legend>
        <div className="flex flex-wrap gap-4 text-sm text-accent">
          {(
            [
              ['simple', 'Simple fraction form'],
              ['mixed', 'Mixed number form'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="asf-fmt"
                checked={input.format === value}
                onChange={() =>
                  onChange({ ...input, format: value as FractionFormat })
                }
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <FractionCard
        title="1st fraction"
        parts={input.first}
        format={input.format}
        idPrefix="asf-1"
        errors={{
          whole: errors.firstWhole,
          num: errors.firstNum,
          den: errors.firstDen,
        }}
        onChange={(first) => onChange({ ...input, first })}
      />

      <FractionCard
        title="2nd fraction"
        parts={input.second}
        format={input.format}
        idPrefix="asf-2"
        errors={{
          whole: errors.secondWhole,
          num: errors.secondNum,
          den: errors.secondDen,
        }}
        onChange={(second) => onChange({ ...input, second })}
      />

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={outClass}>
        <p className="text-xs font-medium text-muted-foreground">Result</p>
        {incomplete || !result ? (
          <p className="mt-1 text-sm text-muted-foreground">
            Enter your fractions!
          </p>
        ) : (
          <>
            <p className="mt-1 text-sm text-accent">{result.expression}</p>
            <p className="mt-2 text-xl font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <div className="mt-3 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
          </>
        )}
      </div>

      {result ? (
        <div className="rounded-xl border border-border">
          <button
            type="button"
            className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
            onClick={() => setStepsOpen((v) => !v)}
            aria-expanded={stepsOpen}
          >
            Step-by-step solution
            {stepsOpen ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
          {stepsOpen ? (
            <ol className="space-y-2 border-t border-border px-3.5 py-3 text-sm text-accent">
              {result.steps.map((step, i) => (
                <li key={i} className={groupClass}>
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
