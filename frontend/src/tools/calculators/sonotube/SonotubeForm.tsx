'use client';

import {
  SONOTUBE_DIAMETER_IN,
  type SonotubeFieldErrors,
  type SonotubeInput,
  type SonotubeResult,
} from './types';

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
  input: SonotubeInput;
  errors: SonotubeFieldErrors;
  result: SonotubeResult | null;
  onChange: (input: SonotubeInput) => void;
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
      <label className={labelClass} htmlFor={`sono-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`sono-${id}`}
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

export function SonotubeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<SonotubeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Cylindrical Sonotube concrete volume with premixed bags (ρ = 2,400
        kg/m³) or a simple 1:2:3 mix. Not footing design.
      </p>

      <div>
        <label className={labelClass} htmlFor="sono-dia">
          Sonotube size
        </label>
        <select
          id="sono-dia"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent"
          value={input.diameterIn}
          onChange={(e) => set({ diameterIn: e.target.value })}
        >
          {SONOTUBE_DIAMETER_IN.map((d) => (
            <option key={d} value={String(d)}>
              {d} in ({(d * 2.54).toFixed(2)} cm)
            </option>
          ))}
        </select>
        {errors.diameterIn ? (
          <p className="mt-1 text-xs text-rose-600">{errors.diameterIn}</p>
        ) : null}
      </div>
      <Field
        id="heightM"
        label="Height"
        unit="m"
        value={input.heightM}
        error={errors.heightM}
        onChange={(heightM) => set({ heightM })}
      />
      <Field
        id="quantity"
        label="Quantity"
        unit="—"
        value={input.quantity}
        error={errors.quantity}
        onChange={(quantity) => set({ quantity })}
      />

      <div>
        <p className={labelClass}>Concrete mix</p>
        <div className="flex flex-col gap-2 text-[13px] text-accent">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="sono-mix"
              checked={input.mixMode === 'premixed'}
              onChange={() => set({ mixMode: 'premixed' })}
            />
            I&apos;ll get pre-mixed concrete bags
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="sono-mix"
              checked={input.mixMode === 'mixOwn'}
              onChange={() => set({ mixMode: 'mixOwn' })}
            />
            I&apos;ll mix my own concrete (1:2:3)
          </label>
        </div>
      </div>

      <Field
        id="wastePct"
        label="Waste"
        unit="%"
        value={input.wastePct}
        error={errors.wastePct}
        onChange={(wastePct) => set({ wastePct })}
      />

      {input.mixMode === 'premixed' ? (
        <>
          <Field
            id="densityKgM3"
            label="Concrete density"
            unit="kg/m³"
            value={input.densityKgM3}
            error={errors.densityKgM3}
            onChange={(densityKgM3) => set({ densityKgM3 })}
          />
          <Field
            id="bagKg"
            label="Bag size"
            unit="kg"
            value={input.bagKg}
            error={errors.bagKg}
            onChange={(bagKg) => set({ bagKg })}
          />
          <Field
            id="pricePerBagPkr"
            label="Price per bag"
            unit="PKR"
            value={input.pricePerBagPkr}
            error={errors.pricePerBagPkr}
            onChange={(pricePerBagPkr) => set({ pricePerBagPkr })}
          />
        </>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Volume</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.volumeM3} m³` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Volume with waste</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.volumeWithWasteM3} m³` : '—'}
          </span>
        </div>
        {input.mixMode === 'premixed' ? (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Weight</span>
              <span className="tabular-nums text-accent">
                {result?.weightKg != null ? `${result.weightKg} kg` : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Bags needed</span>
              <span className="tabular-nums text-accent">
                {result?.bags ?? '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Total cost</span>
              <span className="tabular-nums text-accent">
                {result?.totalCostPkr != null
                  ? `${result.totalCostPkr} PKR`
                  : '—'}
              </span>
            </div>
          </>
        ) : (
          <>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Cement</span>
              <span className="tabular-nums text-accent">
                {result?.cementM3 != null ? `${result.cementM3} m³` : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Sand</span>
              <span className="tabular-nums text-accent">
                {result?.sandM3 != null ? `${result.sandM3} m³` : '—'}
              </span>
            </div>
            <div className={resultRowClass}>
              <span className="text-sm text-muted-foreground">Gravel</span>
              <span className="tabular-nums text-accent">
                {result?.gravelM3 != null ? `${result.gravelM3} m³` : '—'}
              </span>
            </div>
          </>
        )}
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
