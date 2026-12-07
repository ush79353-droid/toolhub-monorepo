'use client';

import type {
  AnnealingTemperatureFieldErrors,
  AnnealingTemperatureInput,
  AnnealingTemperatureResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: AnnealingTemperatureInput;
  errors: AnnealingTemperatureFieldErrors;
  result: AnnealingTemperatureResult | null;
  onChange: (input: AnnealingTemperatureInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function AnnealingTemperatureForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AnnealingTemperatureInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Uses the less-stable primer Tm with Rychlik/Omni Ta* = 0.3·Tmᵖ +
        0.7·Tmᵗ − 14.9 (°C).
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="ann-primer">
            Primer melting temperature
          </label>
          <div className={shellClass}>
            <input
              id="ann-primer"
              className={inputClass}
              inputMode="decimal"
              value={input.primerTmC}
              onChange={(e) => set({ primerTmC: e.target.value })}
              aria-invalid={Boolean(errors.primerTmC)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              °C
            </span>
          </div>
          <FieldError message={errors.primerTmC} />
        </div>

        <div>
          <label className={labelClass} htmlFor="ann-target">
            Target melting temperature
          </label>
          <div className={shellClass}>
            <input
              id="ann-target"
              className={inputClass}
              inputMode="decimal"
              value={input.targetTmC}
              onChange={(e) => set({ targetTmC: e.target.value })}
              aria-invalid={Boolean(errors.targetTmC)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              °C
            </span>
          </div>
          <FieldError message={errors.targetTmC} />
        </div>

        <div>
          <p className={labelClass}>Annealing temperature (Tₐ)</p>
          <div className={readClass}>
            {result ? `${result.annealingTemperatureC.toFixed(2)} °C` : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
