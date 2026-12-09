'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { COMMON_DIVISORS, MODEL_NOTE } from './calculation';
import {
  MODE_LABELS,
  parseMultiDivisors,
  serializeMultiDivisors,
  type DivisibilityInput,
  type DivisibilityMode,
  type DivisibilityResult,
  type DtFieldErrors,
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

interface Props {
  input: DivisibilityInput;
  errors: DtFieldErrors;
  result: DivisibilityResult | null;
  incomplete: boolean;
  onChange: (next: DivisibilityInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

const MODES: DivisibilityMode[] = ['single', 'multiple', 'custom'];

export function DivisibilityTestForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const set = (patch: Partial<DivisibilityInput>) =>
    onChange({ ...input, ...patch });

  const multiSelected = new Set(parseMultiDivisors(input.multiDivisors));

  const toggleMulti = (d: number) => {
    const next = new Set(multiSelected);
    if (next.has(d)) next.delete(d);
    else next.add(d);
    set({ multiDivisors: serializeMultiDivisors([...next]) });
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Test whether an integer is divisible by one or more divisors — with
        digit rules and exact modulo checks.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">n is divisible by d ⟺ n mod d = 0</p>
        <p className="mt-1 text-xs text-muted-foreground">
          Digit rules use |n| · divisor ≠ 0
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <fieldset>
        <legend className={labelClass}>Mode</legend>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-accent">
          {MODES.map((mode) => (
            <label key={mode} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="dt-mode"
                checked={input.mode === mode}
                onChange={() => set({ mode })}
              />
              {MODE_LABELS[mode]}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="dt-n">
          Number
        </label>
        <input
          id="dt-n"
          type="text"
          inputMode="numeric"
          className={`${inputClass} ${errors.n ? 'border-rose-400' : ''}`}
          value={input.n}
          placeholder="Enter an integer"
          onChange={(e) => set({ n: e.target.value })}
        />
        <FieldError message={errors.n} />
      </div>

      {input.mode === 'single' ? (
        <div>
          <label className={labelClass} htmlFor="dt-div">
            Divisor
          </label>
          <select
            id="dt-div"
            className={inputClass}
            value={input.divisor}
            onChange={(e) => set({ divisor: e.target.value })}
          >
            {COMMON_DIVISORS.map((d) => (
              <option key={d} value={String(d)}>
                {d}
              </option>
            ))}
          </select>
          <FieldError message={errors.divisor} />
        </div>
      ) : null}

      {input.mode === 'custom' ? (
        <div>
          <label className={labelClass} htmlFor="dt-custom">
            Custom divisor
          </label>
          <input
            id="dt-custom"
            type="text"
            inputMode="numeric"
            className={`${inputClass} ${errors.customDivisor ? 'border-rose-400' : ''}`}
            value={input.customDivisor}
            placeholder="Enter a nonzero integer"
            onChange={(e) => set({ customDivisor: e.target.value })}
          />
          <FieldError message={errors.customDivisor} />
        </div>
      ) : null}

      {input.mode === 'multiple' ? (
        <fieldset>
          <legend className={labelClass}>Divisors to test</legend>
          <div className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-accent">
            {COMMON_DIVISORS.map((d) => (
              <label key={d} className="inline-flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={multiSelected.has(d)}
                  onChange={() => toggleMulti(d)}
                />
                {d}
              </label>
            ))}
          </div>
          <FieldError message={errors.multiDivisors} />
        </fieldset>
      ) : null}

      {errors.form ? <FieldError message={errors.form} /> : null}

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Enter an integer and choose a divisor to run the test.
        </p>
      ) : null}

      {result ? (
        <div className="space-y-3">
          <div className={outClass}>
            <p className="text-xs font-medium text-muted-foreground">Result</p>
            <p className="mt-1 text-lg font-semibold text-accent">
              {result.primaryResult}
            </p>
            {result.primary ? (
              <p
                className={`mt-2 inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${
                  result.primary.divisible
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {result.primary.divisible ? 'Divisible' : 'Not divisible'}
              </p>
            ) : null}
            <div className="mt-2 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
          </div>

          {result.mode === 'multiple' && result.rows.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-border">
              <table className="w-full min-w-[14rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-left">
                    <th className="px-3 py-2 font-medium">Divisor</th>
                    <th className="px-3 py-2 font-medium">Result</th>
                    <th className="px-3 py-2 font-medium">Remainder</th>
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((r) => (
                    <tr key={r.divisor} className="border-b border-border/60">
                      <td className="px-3 py-1.5 tabular-nums">{r.divisor}</td>
                      <td className="px-3 py-1.5">
                        {r.divisible ? 'Divisible' : 'Not divisible'}
                      </td>
                      <td className="px-3 py-1.5 tabular-nums">{r.remainder}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}

          <div className="rounded-xl border border-border">
            <button
              type="button"
              className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-sm font-medium text-accent"
              onClick={() => setStepsOpen((v) => !v)}
              aria-expanded={stepsOpen}
            >
              Step-by-step calculation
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
        </div>
      ) : null}
    </div>
  );
}
