'use client';

import type { ReactNode } from 'react';
import {
  GUIDANCE_NOTE,
  TIME_UNITS,
  type AlFieldErrors,
  type AmdahlInput,
  type AmdahlResult,
  type ParallelPortion,
  type TimeUnit,
} from './types';
import { formatPercent, formatSpeedup, formatTimeValue } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: AmdahlInput;
  errors: AlFieldErrors;
  result: AmdahlResult | null;
  onChange: (next: AmdahlInput) => void;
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
        <div className="space-y-3.5 border-t border-border px-3.5 pb-3.5 pt-3 sm:px-4">
          {children}
        </div>
      ) : null}
    </div>
  );
}

export function AmdahlsLawForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<AmdahlInput>) =>
    onChange({ ...input, ...partial });

  const updatePortion = (index: number, partial: Partial<ParallelPortion>) => {
    const next = input.portions.map((row, i) =>
      i === index ? { ...row, ...partial } : row
    );
    patch({ portions: next });
  };

  const addPortion = () => {
    patch({
      portions: [...input.portions, { p: '0.1', n: '2' }],
    });
  };

  const removePortion = (index: number) => {
    if (input.portions.length <= 1) return;
    patch({ portions: input.portions.filter((_, i) => i !== index) });
  };

  const sequentialDisplay =
    result != null
      ? String(result.sequentialFraction)
      : input.parallelFraction.trim() === ''
        ? ''
        : '—';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="al-p">
          Task proportion (P)
        </label>
        <input
          id="al-p"
          className={inputClass}
          value={input.parallelFraction}
          onChange={(e) => patch({ parallelFraction: e.target.value })}
          inputMode="decimal"
          placeholder="0.9"
          aria-describedby="al-p-hint"
        />
        <p id="al-p-hint" className="mt-1 text-xs text-muted-foreground">
          Fraction of original execution that can be parallelized (0–1, or %).
        </p>
        <FieldError message={errors.parallelFraction} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="al-s">
          Sequential proportion (S)
        </label>
        <input
          id="al-s"
          className={resultInputClass}
          value={sequentialDisplay}
          readOnly
          disabled
          aria-describedby="al-s-hint"
        />
        <p id="al-s-hint" className="mt-1 text-xs text-muted-foreground">
          S = 1 − P. Kept in sync with the task proportion.
        </p>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="al-n">
          Number of tasks
        </label>
        <input
          id="al-n"
          className={inputClass}
          value={input.processors}
          onChange={(e) => patch({ processors: e.target.value })}
          inputMode="numeric"
          placeholder="2"
          aria-describedby="al-n-hint"
        />
        <p id="al-n-hint" className="mt-1 text-xs text-muted-foreground">
          Processors or cores available for parallel execution (integer ≥ 1).
        </p>
        <FieldError message={errors.processors} />
      </div>

      <div className={outClass}>
        <label className={labelClass} htmlFor="al-speedup">
          Speedup (S)
        </label>
        <input
          id="al-speedup"
          className={resultInputClass}
          value={result?.displaySpeedup ?? ''}
          readOnly
          disabled
        />
        <p className="mt-1 text-xs text-muted-foreground">
          S(N) = 1 / ((1 − P) + P / N)
        </p>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="al-t0">
          Original time
        </label>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <input
            id="al-t0"
            className={inputClass}
            value={input.originalTime}
            onChange={(e) => patch({ originalTime: e.target.value })}
            inputMode="decimal"
            placeholder="1"
          />
          <select
            className={selectClass}
            value={input.timeUnit}
            onChange={(e) =>
              patch({ timeUnit: e.target.value as TimeUnit })
            }
            aria-label="Time unit"
          >
            {TIME_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.originalTime} />
      </div>

      <div className={outClass}>
        <label className={labelClass} htmlFor="al-tnew">
          Improved time
        </label>
        <input
          id="al-tnew"
          className={resultInputClass}
          value={
            result
              ? formatTimeValue(result.improvedTime, result.timeUnit)
              : ''
          }
          readOnly
          disabled
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Original time ÷ speedup (same unit).
        </p>
      </div>

      <div className={outClass}>
        <label className={labelClass} htmlFor="al-red">
          Time percentage change
        </label>
        <input
          id="al-red"
          className={resultInputClass}
          value={result?.displayTimeReduction ?? ''}
          readOnly
          disabled
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Time reduction = ((T₀ − Tnew) / T₀) × 100
        </p>
      </div>

      <Accordion
        title="Further properties"
        open={input.furtherOpen}
        onToggle={() => patch({ furtherOpen: !input.furtherOpen })}
      >
        {result ? (
          <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">
                Sequential fraction
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.sequentialFraction}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Parallel fraction
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.parallelFraction}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Theoretical speedup
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.displaySpeedup}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Maximum theoretical speedup
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.displayMaxSpeedup}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Number of processors
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.processors}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Execution time after parallelization
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.displayImprovedTime}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Percentage time reduction
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.displayTimeReduction}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">
                Performance improvement
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.displayPerfImprovement}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter valid inputs to see further properties.
          </p>
        )}

        <label className="mt-2 flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.seqOptEnabled}
            onChange={(e) => patch({ seqOptEnabled: e.target.checked })}
          />
          Sequential optimization (factor K)
        </label>
        {input.seqOptEnabled ? (
          <div>
            <label className={labelClass} htmlFor="al-k">
              Optimization factor K
            </label>
            <input
              id="al-k"
              className={inputClass}
              value={input.seqOptFactor}
              onChange={(e) => patch({ seqOptFactor: e.target.value })}
              inputMode="decimal"
              placeholder="2"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Tnew = T₀ × ((1 − P)/K + P/N). K &gt; 1 speeds up the sequential
              part.
            </p>
            <FieldError message={errors.seqOptFactor} />
            {result?.seqOptEnabled &&
            result.seqOptImprovedTime != null &&
            result.seqOptSpeedup != null ? (
              <p className="mt-2 text-sm text-accent">
                Optimized time:{' '}
                <span className="font-semibold tabular-nums">
                  {formatTimeValue(
                    result.seqOptImprovedTime,
                    result.timeUnit
                  )}
                </span>
                {' · '}
                Overall speedup:{' '}
                <span className="font-semibold tabular-nums">
                  {formatSpeedup(result.seqOptSpeedup)}
                </span>
                {' · '}
                Perf. improvement:{' '}
                <span className="font-semibold tabular-nums">
                  {formatPercent(
                    calculatePerfFromSpeedup(result.seqOptSpeedup)
                  )}
                </span>
              </p>
            ) : null}
          </div>
        ) : null}
      </Accordion>

      <Accordion
        title="Parallel programs"
        open={input.parallelOpen}
        onToggle={() => patch({ parallelOpen: !input.parallelOpen })}
      >
        <p className="text-xs text-muted-foreground">
          Model multiple parallelizable subtasks with their own processor
          counts. This is separate from the main processor field above. Assumes
          Sf + Σ Pᵢ = 1 and S = 1 / (Sf + Σ Pᵢ/Nᵢ).
        </p>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.multiEnabled}
            onChange={(e) => patch({ multiEnabled: e.target.checked })}
          />
          Enable multi-portion model
        </label>
        {input.multiEnabled ? (
          <div className="space-y-3">
            {input.portions.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-[1fr_1fr_auto] gap-2 rounded-lg border border-border bg-white p-2"
              >
                <div>
                  <label
                    className="mb-1 block text-xs text-muted-foreground"
                    htmlFor={`al-mp-p-${i}`}
                  >
                    Portion P{i + 1}
                  </label>
                  <input
                    id={`al-mp-p-${i}`}
                    className={inputClass}
                    value={row.p}
                    onChange={(e) => updatePortion(i, { p: e.target.value })}
                    inputMode="decimal"
                  />
                </div>
                <div>
                  <label
                    className="mb-1 block text-xs text-muted-foreground"
                    htmlFor={`al-mp-n-${i}`}
                  >
                    Processors N{i + 1}
                  </label>
                  <input
                    id={`al-mp-n-${i}`}
                    className={inputClass}
                    value={row.n}
                    onChange={(e) => updatePortion(i, { n: e.target.value })}
                    inputMode="numeric"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    className="h-11 rounded-lg border border-border px-2 text-xs text-muted-foreground hover:bg-muted/40"
                    onClick={() => removePortion(i)}
                    disabled={input.portions.length <= 1}
                    aria-label={`Remove portion ${i + 1}`}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              className="text-sm font-medium text-primary underline-offset-2 hover:underline"
              onClick={addPortion}
            >
              + Add portion
            </button>
            <FieldError message={errors.portions} />
            {result?.multiEnabled && result.multiSpeedup != null ? (
              <p className="text-sm text-accent">
                Multi-portion speedup:{' '}
                <span className="font-semibold tabular-nums">
                  {formatSpeedup(result.multiSpeedup)}
                </span>
                {' · '}
                Residual sequential:{' '}
                <span className="font-semibold tabular-nums">
                  {result.multiSequentialFraction}
                </span>
              </p>
            ) : null}
          </div>
        ) : null}
      </Accordion>
    </div>
  );
}

function calculatePerfFromSpeedup(speedup: number): number {
  return (speedup - 1) * 100;
}
