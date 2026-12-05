'use client';

import {
  GUIDANCE_NOTE,
  type KdFieldErrors,
  type KdInput,
  type KdResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const readOnlyClass =
  'h-11 w-full rounded-lg border border-primary/30 bg-primary/5 px-3 text-sm font-semibold tabular-nums text-accent';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: KdInput;
  errors: KdFieldErrors;
  result: KdResult | null;
  onChange: (next: KdInput) => void;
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

export function KdForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<KdInput>) =>
    onChange({ ...input, ...partial });

  const diffLabel =
    result == null
      ? '—'
      : result.killDeathDifference >= 0
        ? `+${result.killDeathDifference}`
        : String(result.killDeathDifference);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Combat stats</h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="kd-kills">
              Kills
            </label>
            <input
              id="kd-kills"
              className={inputClass}
              value={input.kills}
              onChange={(e) => patch({ kills: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.kills} />
          </div>
          <div>
            <label className={labelClass} htmlFor="kd-deaths">
              Deaths
            </label>
            <input
              id="kd-deaths"
              className={inputClass}
              value={input.deaths}
              onChange={(e) => patch({ deaths: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.deaths} />
          </div>
          <div>
            <label className={labelClass} htmlFor="kd-ratio">
              KD ratio
            </label>
            <input
              id="kd-ratio"
              className={readOnlyClass}
              value={result?.kd.display ?? '—'}
              readOnly
              tabIndex={-1}
              aria-live="polite"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="kd-assists">
              Assists
            </label>
            <input
              id="kd-assists"
              className={inputClass}
              value={input.assists}
              onChange={(e) => patch({ assists: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.assists} />
          </div>
          <div>
            <label className={labelClass} htmlFor="kd-kda">
              KDA ratio
            </label>
            <input
              id="kd-kda"
              className={readOnlyClass}
              value={result?.kda.display ?? '—'}
              readOnly
              tabIndex={-1}
              aria-live="polite"
            />
          </div>
        </div>
      </div>

      {result ? (
        <>
          <div className={outClass}>
            <h3 className="text-sm font-semibold text-accent">
              Your gaming statistics
            </h3>
            <div className="mt-3">
              <Stat label="Total kills" value={String(result.kills)} />
              <Stat label="Total deaths" value={String(result.deaths)} />
              <Stat label="Total assists" value={String(result.assists)} />
              <Stat label="KD ratio" value={result.kd.display} />
              <Stat label="KDA ratio" value={result.kda.display} />
              <Stat label="Kill/death difference" value={diffLabel} />
              <Stat
                label="Total contributions"
                value={String(result.totalContributions)}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.interpretation}
            </p>
          </div>

          <div className={sectionClass}>
            <h3 className="text-sm font-semibold text-accent">
              Performance notes
            </h3>
            <p className="mt-2 text-sm text-accent">{result.kdBandLabel}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Standards vary by game and mode—this is a neutral description, not
              a universal grade.
            </p>
            <div className="mt-3">
              <label className={labelClass} htmlFor="kd-target">
                Target KD (optional)
              </label>
              <input
                id="kd-target"
                className={inputClass}
                value={input.targetKd}
                onChange={(e) => patch({ targetKd: e.target.value })}
                inputMode="decimal"
                placeholder="e.g. 3"
              />
              <p className="mt-1 text-xs text-muted-foreground">
                Additional kills needed if deaths stay unchanged.
              </p>
              <FieldError message={errors.targetKd} />
              {result.additionalKillsNeeded != null ? (
                <p className="mt-2 text-sm font-medium tabular-nums text-accent">
                  Additional kills needed: {result.additionalKillsNeeded}
                </p>
              ) : input.targetKd.trim() !== '' &&
                result.deaths === 0 ? (
                <p className="mt-2 text-xs text-muted-foreground">
                  Target KD needs a non-zero death count for a finite estimate.
                </p>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
