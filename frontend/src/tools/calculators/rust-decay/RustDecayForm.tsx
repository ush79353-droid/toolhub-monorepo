'use client';

import {
  GUIDANCE_NOTE,
  RUST_MATERIALS,
  type RdFieldErrors,
  type RustDecayInput,
  type RustDecayResult,
  type RustMaterialId,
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
  input: RustDecayInput;
  errors: RdFieldErrors;
  result: RustDecayResult | null;
  onChange: (next: RustDecayInput) => void;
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

export function RustDecayForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<RustDecayInput>) =>
    onChange({ ...input, ...partial });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Material</legend>
          <div className="mt-1 space-y-2 text-sm text-accent">
            {RUST_MATERIALS.map((m) => (
              <label key={m.id} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="rd-material"
                  checked={input.materialId === m.id}
                  onChange={() =>
                    patch({ materialId: m.id as RustMaterialId })
                  }
                />
                <span>
                  {m.label}
                  <span className="text-muted-foreground">
                    {' '}
                    ({m.fullDecayHours}h full)
                  </span>
                </span>
              </label>
            ))}
          </div>
          <FieldError message={errors.materialId} />
        </fieldset>

        <div className="mt-4">
          <label className={labelClass} htmlFor="rd-health">
            Health
          </label>
          <div className="grid grid-cols-[1fr_3rem] gap-2">
            <input
              id="rd-health"
              className={inputClass}
              value={input.health}
              onChange={(e) => patch({ health: e.target.value })}
              inputMode="decimal"
            />
            <div className={unitClass}>%</div>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Current structure health (0–100%).
          </p>
          <FieldError message={errors.health} />
        </div>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Decay Time</h3>
        {!result ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Select a material and enter health to estimate remaining decay.
          </p>
        ) : (
          <>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-accent">
              {result.formattedDuration}
            </p>
            <div className="mt-3">
              <Stat label="Material" value={result.materialLabel} />
              <Stat
                label="Health"
                value={`${result.healthPercent}%`}
              />
              <Stat
                label="Configured full duration"
                value={`${result.fullDecayHours} hours`}
              />
              <Stat
                label="Estimated remaining"
                value={result.formattedDuration}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Proportional estimate: remaining = full × health%. Not a live
              server timer.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
