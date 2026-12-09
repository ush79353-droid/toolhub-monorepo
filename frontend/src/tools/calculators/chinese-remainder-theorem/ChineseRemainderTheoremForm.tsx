'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { MODEL_NOTE } from './calculation';
import {
  MAX_CONGRUENCES,
  MIN_CONGRUENCES,
  resizeRows,
  type CrtFieldErrors,
  type CrtInput,
  type CrtResult,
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
const successClass =
  'inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800';
const failClass =
  'inline-flex rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-medium text-rose-800';

interface Props {
  input: CrtInput;
  errors: CrtFieldErrors;
  result: CrtResult | null;
  incomplete: boolean;
  onChange: (next: CrtInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ChineseRemainderTheoremForm({
  input,
  errors,
  result,
  incomplete,
  onChange,
}: Props) {
  const [stepsOpen, setStepsOpen] = useState(true);
  const count = Number(input.count) || MIN_CONGRUENCES;
  const rows = input.rows.slice(0, count);

  const setCount = (raw: string) => {
    const n = Number(raw);
    if (Number.isInteger(n) && n >= MIN_CONGRUENCES && n <= MAX_CONGRUENCES) {
      onChange({
        count: raw,
        rows: resizeRows(input.rows, n),
      });
      return;
    }
    onChange({ ...input, count: raw });
  };

  const updateRow = (
    id: string,
    patch: Partial<(typeof input.rows)[number]>,
  ) => {
    onChange({
      ...input,
      rows: input.rows.map((r) => (r.id === id ? { ...r, ...patch } : r)),
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-accent">
        Solve a system of simultaneous congruences x ≡ aᵢ (mod mᵢ) with classical
        or generalized Chinese Remainder Theorem.
      </p>
      <div className={formulaClass}>
        <p className="font-medium">
          x ≡ Σ aᵢ Mᵢ yᵢ (mod M) · M = Π mᵢ · yᵢ = Mᵢ⁻¹ (mod mᵢ)
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Generalized: compatible iff gcd(m,n) | (b−a); unique mod LCM
        </p>
      </div>
      <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="crt-count">
          Number of congruences
        </label>
        <select
          id="crt-count"
          className={inputClass}
          value={input.count}
          onChange={(e) => setCount(e.target.value)}
          aria-invalid={Boolean(errors.count)}
        >
          {Array.from(
            { length: MAX_CONGRUENCES - MIN_CONGRUENCES + 1 },
            (_, i) => {
              const n = MIN_CONGRUENCES + i;
              return (
                <option key={n} value={String(n)}>
                  {n}
                </option>
              );
            },
          )}
        </select>
        <FieldError message={errors.count} />
      </div>

      <div className="space-y-3">
        {rows.map((row, index) => (
          <div
            key={row.id}
            className="rounded-xl border border-border bg-muted/20 p-3"
          >
            <p className="mb-2 text-sm font-medium text-accent">
              x ≡ a<sub>{index + 1}</sub> (mod m<sub>{index + 1}</sub>)
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label
                  className={labelClass}
                  htmlFor={`crt-a-${row.id}`}
                >
                  Remainder (a<sub>{index + 1}</sub>)
                </label>
                <input
                  id={`crt-a-${row.id}`}
                  type="text"
                  inputMode="numeric"
                  className={inputClass}
                  value={row.remainder}
                  placeholder="a"
                  onChange={(e) =>
                    updateRow(row.id, { remainder: e.target.value })
                  }
                />
              </div>
              <div>
                <label
                  className={labelClass}
                  htmlFor={`crt-m-${row.id}`}
                >
                  Modulus (m<sub>{index + 1}</sub>)
                </label>
                <input
                  id={`crt-m-${row.id}`}
                  type="text"
                  inputMode="numeric"
                  className={inputClass}
                  value={row.modulus}
                  placeholder="m"
                  onChange={(e) =>
                    updateRow(row.id, { modulus: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <FieldError message={errors.rows} />
      <FieldError message={errors.form} />

      {incomplete ? (
        <p className="text-sm text-muted-foreground">
          Please enter all required remainder and modulus values.
        </p>
      ) : null}

      <div className={outClass}>
        <p className="text-xs font-medium text-muted-foreground">Result</p>
        {!result || incomplete ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter congruences to solve the system.
          </p>
        ) : result.compatible ? (
          <>
            <p className="mt-2">
              <span className={successClass}>Compatible</span>
            </p>
            <p className="mt-2 text-lg font-semibold tabular-nums text-accent">
              {result.primaryResult}
            </p>
            <p className="mt-1 text-sm tabular-nums text-accent">
              {result.generalSolution}
            </p>
            <div className="mt-3 space-y-1 text-sm text-accent">
              {result.secondaryLines.map((line) => (
                <p key={line} className="tabular-nums">
                  {line}
                </p>
              ))}
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {result.explanation}
            </p>
            {result.verification.length > 0 ? (
              <div className="mt-3 space-y-1 text-sm">
                <p className="font-medium text-accent">Verification</p>
                {result.verification.map((v) => (
                  <p
                    key={v.congruence}
                    className={`tabular-nums ${v.ok ? 'text-accent' : 'text-destructive'}`}
                  >
                    {v.remainder} {v.ok ? '✓' : '✗'}
                  </p>
                ))}
              </div>
            ) : null}
          </>
        ) : (
          <>
            <p className="mt-2">
              <span className={failClass}>Incompatible</span>
            </p>
            <p className="mt-2 text-sm text-destructive">
              {result.incongruentMessage ?? result.explanation}
            </p>
          </>
        )}
      </div>

      {result && !incomplete ? (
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
