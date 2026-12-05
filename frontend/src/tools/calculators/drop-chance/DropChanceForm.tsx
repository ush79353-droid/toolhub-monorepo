'use client';

import {
  convertOneInNToProbability,
  convertPercentageToProbability,
  convertProbabilityToOneInN,
  convertProbabilityToPercent,
  formatProbabilityPercent,
} from './calculation';
import {
  GUIDANCE_NOTE,
  type ChanceMode,
  type DcFieldErrors,
  type DropChanceInput,
  type DropChanceResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm text-muted-foreground';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: DropChanceInput;
  errors: DcFieldErrors;
  result: DropChanceResult | null;
  onChange: (next: DropChanceInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

export function DropChanceForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<DropChanceInput>) =>
    onChange({ ...input, ...partial });

  const switchMode = (mode: ChanceMode) => {
    if (mode === input.chanceMode) return;
    if (mode === 'one-in-n') {
      const pct = Number(input.percent.trim().replace(/,/g, ''));
      if (Number.isFinite(pct) && pct > 0 && pct <= 100) {
        const p = convertPercentageToProbability(pct);
        const n = convertProbabilityToOneInN(p);
        patch({
          chanceMode: mode,
          oneInN: n != null ? String(Number(n.toFixed(6))) : input.oneInN,
        });
        return;
      }
    } else {
      const n = Number(input.oneInN.trim().replace(/,/g, ''));
      if (Number.isFinite(n) && n > 0) {
        const p = convertOneInNToProbability(n);
        const pct = convertProbabilityToPercent(p);
        patch({
          chanceMode: mode,
          percent: String(Number(pct.toFixed(6))),
        });
        return;
      }
    }
    patch({ chanceMode: mode });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Enter item&apos;s drop chance
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">
          Probability of receiving the item in one attempt.
        </p>
        <div className="mt-3 space-y-2 text-sm text-accent">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={input.chanceMode === 'percent'}
              onChange={() => switchMode('percent')}
            />
            Percentage (%)
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={input.chanceMode === 'one-in-n'}
              onChange={() => switchMode('one-in-n')}
            />
            1 in N
          </label>
        </div>
        <div className="mt-3">
          {input.chanceMode === 'percent' ? (
            <div>
              <label className={labelClass} htmlFor="dc-pct">
                Drop chance
              </label>
              <div className="grid grid-cols-[1fr_3.5rem] gap-2">
                <input
                  id="dc-pct"
                  className={inputClass}
                  value={input.percent}
                  onChange={(e) => patch({ percent: e.target.value })}
                  inputMode="decimal"
                />
                <div className={unitClass}>%</div>
              </div>
              <FieldError message={errors.percent} />
            </div>
          ) : (
            <div>
              <label className={labelClass} htmlFor="dc-onin">
                Chance
              </label>
              <div className="grid grid-cols-[auto_1fr] items-center gap-2">
                <span className="text-sm text-muted-foreground">1 in</span>
                <input
                  id="dc-onin"
                  className={inputClass}
                  value={input.oneInN}
                  onChange={(e) => patch({ oneInN: e.target.value })}
                  inputMode="decimal"
                />
              </div>
              <FieldError message={errors.oneInN} />
            </div>
          )}
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Chance for item to drop at least once
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="dc-runs">
              Runs
            </label>
            <input
              id="dc-runs"
              className={inputClass}
              value={input.runs}
              onChange={(e) => patch({ runs: e.target.value })}
              inputMode="numeric"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Number of independent attempts.
            </p>
            <FieldError message={errors.runs} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dc-target">
              Target cumulative chance (optional)
            </label>
            <div className="grid grid-cols-[1fr_3.5rem] gap-2">
              <input
                id="dc-target"
                className={inputClass}
                value={input.targetPercent}
                onChange={(e) => patch({ targetPercent: e.target.value })}
                inputMode="decimal"
                placeholder="e.g. 50"
              />
              <div className={unitClass}>%</div>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Computes minimum runs to reach this probability.
            </p>
            <FieldError message={errors.targetPercent} />
          </div>
        </div>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">
          Chance of getting the item at least once
        </h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Enter a valid drop chance and number of runs to see results.
          </p>
        ) : (
          <>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-accent">
              {formatProbabilityPercent(result.atLeastOneProbability)}%
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.explanation}
            </p>
            <div className="mt-3">
              <p className="mb-1 text-xs font-medium text-accent">
                Calculation details
              </p>
              <Stat
                label="Item drop chance"
                value={`${formatProbabilityPercent(result.p)}%${
                  result.oneInNDisplay != null
                    ? ` (1 in ${Number(result.oneInNDisplay.toFixed(2))})`
                    : ''
                }`}
              />
              <Stat label="Number of runs" value={String(result.runs)} />
              <Stat
                label="Chance of no drop"
                value={`${formatProbabilityPercent(result.noDropProbability)}%`}
              />
              <Stat
                label="Chance of at least one"
                value={`${formatProbabilityPercent(result.atLeastOneProbability)}%`}
              />
              <Stat
                label="Exactly one (binomial)"
                value={`${formatProbabilityPercent(result.exactlyOneProbability)}%`}
              />
              <Stat
                label="Expected drops"
                value={result.expectedDrops.toFixed(4)}
              />
              {result.requiredRuns != null ? (
                <Stat
                  label={`Runs for ${formatProbabilityPercent((result.targetPercent ?? 0) / 100)}% target`}
                  value={String(result.requiredRuns)}
                />
              ) : null}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              P(≥1) = 1 − (1 − p)^n · Expected = n × p (average, not a
              guarantee).
            </p>
          </>
        )}
      </div>
    </div>
  );
}
