'use client';

import type { ReactNode } from 'react';
import { formatPercent, formatPp } from './calculation';
import {
  GUIDANCE_NOTE,
  STRATEGY_OPTIONS,
  type DatingTheoryFieldErrors,
  type DatingTheoryInput,
  type DatingTheoryResult,
  type StrategyMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Expandable({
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
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-2">{children}</div> : null}
    </div>
  );
}

interface Props {
  input: DatingTheoryInput;
  errors: DatingTheoryFieldErrors;
  result: DatingTheoryResult | null;
  onChange: (next: DatingTheoryInput) => void;
}

export function DatingTheoryForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DatingTheoryInput>) =>
    onChange({ ...input, ...patch });

  const barWidth = result
    ? Math.min(100, Math.max(0, result.probabilityPercent))
    : 0;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <h3 className="text-sm font-semibold text-accent">
          Describe your future dates
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Models a fixed pool of candidates arriving in random order under the
          classic optimal-stopping (secretary) assumptions.
        </p>
      </div>

      <div>
        <label className={labelClass} htmlFor="dt-n">
          I will be going on… (potential partners)
        </label>
        <input
          id="dt-n"
          type="text"
          inputMode="numeric"
          className={inputClass}
          value={input.candidates}
          onChange={(e) => set({ candidates: e.target.value })}
          aria-invalid={Boolean(errors.candidates)}
        />
        <FieldError message={errors.candidates} />
      </div>

      <div>
        <label className={labelClass} htmlFor="dt-strategy">
          I will settle with… (selection strategy)
        </label>
        <select
          id="dt-strategy"
          className={inputClass}
          value={input.strategy}
          onChange={(e) =>
            set({ strategy: e.target.value as StrategyMode })
          }
        >
          {STRATEGY_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {input.strategy === 'customPercent' ? (
        <div>
          <label className={labelClass} htmlFor="dt-pct">
            Initial rejection percentage
          </label>
          <div className="relative">
            <input
              id="dt-pct"
              type="text"
              inputMode="decimal"
              className={`${inputClass} pr-8`}
              value={input.rejectPercent}
              onChange={(e) => set({ rejectPercent: e.target.value })}
            />
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
              %
            </span>
          </div>
          <FieldError message={errors.rejectPercent} />
        </div>
      ) : null}

      {input.strategy === 'customCount' ? (
        <div>
          <label className={labelClass} htmlFor="dt-r">
            Reject first (count)
          </label>
          <input
            id="dt-r"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.rejectCount}
            onChange={(e) => set({ rejectCount: e.target.value })}
          />
          <FieldError message={errors.rejectCount} />
        </div>
      ) : null}

      {result ? (
        <>
          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Here is your optimal strategy
            </h3>
            <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
              <li>
                Total candidates:{' '}
                <span className="font-medium text-accent">{result.n}</span>
              </li>
              <li>
                Initial candidates to reject:{' '}
                <span className="font-medium text-accent">
                  {result.rejectCount}
                </span>{' '}
                ({result.rejectPercent.toFixed(1)}%)
              </li>
              <li>
                Begin considering after candidate #{' '}
                <span className="font-medium text-accent">
                  {result.selectionStart - 1}
                </span>{' '}
                (start at #{result.selectionStart})
              </li>
              <li>{result.selectionRule}</li>
              <li>
                Theoretical P(select best):{' '}
                <span className="font-semibold text-primary">
                  {formatPercent(result.probability)}
                </span>
              </li>
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">
              Active mode: {result.strategyLabel}. Floor(n/e) optimal r ={' '}
              {result.optimalRejectCount}.
            </p>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Here are the odds of success
            </h3>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-primary">
              {result.probabilityPercent.toFixed(2)}%
            </p>
            <div
              className="mt-2 h-2.5 overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-valuenow={Math.round(barWidth)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full bg-primary transition-[width]"
                style={{ width: `${barWidth}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Chance of selecting the single overall-best candidate under the
              classic model—not relationship success.
            </p>
          </div>

          <Expandable
            title="Probability of choosing the one"
            open={input.oddsOpen}
            onToggle={() => set({ oddsOpen: !input.oddsOpen })}
          >
            <div className={outClass}>
              Selected strategy: {formatPercent(result.probability)}
            </div>
            <div className={outClass}>
              Optimal floor(n/e): {formatPercent(result.optimalProbability)}{' '}
              (r={result.optimalRejectCount})
            </div>
            <div className={outClass}>
              Difference vs optimal: {formatPp(result.probabilityDifferencePp)}
            </div>
            <p className="text-xs text-muted-foreground">
              {result.vsOptimalLabel} “The one” here means the highest-ranked
              candidate in a random permutation—not a romantic guarantee.
            </p>
          </Expandable>

          <Expandable
            title="Compare to the full 37% rule"
            open={input.compareOpen}
            onToggle={() => set({ compareOpen: !input.compareOpen })}
          >
            <div className={outClass}>
              Asymptotic 1/e ≈ {result.asymptoticPercent.toFixed(2)}%
            </div>
            <div className={outClass}>
              Exact P for n={result.n}: {formatPercent(result.probability)}
            </div>
            <div className={outClass}>
              Exact − 1/e: {formatPp(result.vsAsymptoticPp)}
            </div>
            <p className="text-xs text-muted-foreground">
              The familiar ~37% figure is the large-n limit. Finite pools use the
              exact sum formula and can differ.
            </p>
          </Expandable>
        </>
      ) : (
        <div className={outClass}>
          <p className="text-sm text-muted-foreground">
            Enter a valid candidate count to see the stopping strategy.
          </p>
        </div>
      )}
    </div>
  );
}
