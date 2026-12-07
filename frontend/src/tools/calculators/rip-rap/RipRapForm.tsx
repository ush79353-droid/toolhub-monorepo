'use client';

import type { RipRapFieldErrors, RipRapInput, RipRapResult } from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: RipRapInput;
  errors: RipRapFieldErrors;
  result: RipRapResult | null;
  onChange: (input: RipRapInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`rr-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`rr-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function RipRapForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<RipRapInput>) => onChange({ ...input, ...patch });
  const showSize = input.mode === 'd50' || input.mode === 'both';
  const showVol = input.mode === 'volume' || input.mode === 'both';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Isbash D50 sizing and optional rip rap volume/weight. Preliminary only —
        not hydraulic design.
      </p>

      <div>
        <p className={labelClass}>I want to find the…</p>
        <div className="flex flex-col gap-2 text-[13px] text-accent">
          {(
            [
              ['d50', 'Average rock diameter (D50)'],
              ['volume', 'Rip rap volume'],
              ['both', 'Both'],
            ] as const
          ).map(([id, label]) => (
            <label key={id} className="flex items-center gap-2">
              <input
                type="radio"
                name="rr-mode"
                checked={input.mode === id}
                onChange={() => set({ mode: id })}
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      {showSize ? (
        <>
          <p className="text-[13px] font-semibold text-accent">
            Rip rap specifications
          </p>
          <Field
            id="velocityMs"
            label="Water velocity (V)"
            unit="m/s"
            value={input.velocityMs}
            error={errors.velocityMs}
            onChange={(velocityMs) => set({ velocityMs })}
          />
          <div>
            <label className={labelClass} htmlFor="rr-isbash">
              Isbash constant (C)
            </label>
            <select
              id="rr-isbash"
              className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
              value={input.isbash}
              onChange={(e) =>
                set({ isbash: e.target.value as RipRapInput['isbash'] })
              }
            >
              <option value="high">Highly turbulent (0.86)</option>
              <option value="low">Low turbulence (1.2)</option>
            </select>
          </div>
          <Field
            id="gravityMs2"
            label="Gravitational acceleration (g)"
            unit="m/s²"
            value={input.gravityMs2}
            error={errors.gravityMs2}
            onChange={(gravityMs2) => set({ gravityMs2 })}
          />
          <Field
            id="specificGravity"
            label="Specific gravity (S)"
            unit="—"
            value={input.specificGravity}
            error={errors.specificGravity}
            onChange={(specificGravity) => set({ specificGravity })}
          />
          <Field
            id="d50Cm"
            label="Average rock diameter (D50)"
            unit="cm"
            value={input.d50Cm}
            error={errors.d50Cm}
            onChange={(d50Cm) => set({ d50Cm })}
          />
        </>
      ) : null}

      {showVol ? (
        <>
          <p className="text-[13px] font-semibold text-accent">Rip rap volume</p>
          <Field
            id="areaM2"
            label="Area"
            unit="m²"
            value={input.areaM2}
            error={errors.areaM2}
            onChange={(areaM2) => set({ areaM2 })}
          />
          <Field
            id="depthM"
            label="Depth"
            unit="m"
            value={input.depthM}
            error={errors.depthM}
            onChange={(depthM) => set({ depthM })}
          />
          <Field
            id="densityKgM3"
            label="Rock density"
            unit="kg/m³"
            value={input.densityKgM3}
            error={errors.densityKgM3}
            onChange={(densityKgM3) => set({ densityKgM3 })}
          />
          <Field
            id="wastePct"
            label="Wastage"
            unit="%"
            value={input.wastePct}
            error={errors.wastePct}
            onChange={(wastePct) => set({ wastePct })}
          />
        </>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        {showSize ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">D50</span>
              <span className="text-base font-semibold tabular-nums text-accent">
                {result?.d50Cm != null ? `${result.d50Cm} cm` : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Velocity</span>
              <span className="tabular-nums text-accent">
                {result?.velocityMs != null ? `${result.velocityMs} m/s` : '—'}
              </span>
            </div>
          </>
        ) : null}
        {showVol ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Volume</span>
              <span className="tabular-nums text-accent">
                {result?.volumeM3 != null ? `${result.volumeM3} m³` : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Weight</span>
              <span className="tabular-nums text-accent">
                {result?.weightKg != null ? `${result.weightKg} kg` : '—'}
              </span>
            </div>
          </>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
