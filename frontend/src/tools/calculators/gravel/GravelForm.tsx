'use client';

import { Button } from '@/components/ui/button';
import {
  areaLabel as areaLbl,
  depthLabel as depthLbl,
  modeLabel,
  previewAreaM2,
} from './calculation';
import { DENSITY_PROFILES, type AreaMode, type DensityProfileId } from './types';
import type { GravelFieldErrors, GravelInput, GravelResult } from './types';
import {
  AREA_OPTIONS,
  DEPTH_OPTIONS,
  LENGTH_OPTIONS,
  PRICE_OPTIONS,
  densityKgM3ToLbFt3,
  formatNum,
  type AreaUnit,
  type DepthUnit,
  type LengthUnit,
  type PriceUnit,
} from './units';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

interface Props {
  input: GravelInput;
  errors: GravelFieldErrors;
  result: GravelResult | null;
  onChange: (next: GravelInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

export function GravelForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<GravelInput>) => onChange({ ...input, ...patch });
  const preview = previewAreaM2(input);
  const selectedProfile =
    DENSITY_PROFILES.find((p) => p.id === input.densityProfile) ??
    DENSITY_PROFILES[0]!;
  const showCustom = selectedProfile.id === 'custom';
  const assumedDensity =
    selectedProfile.densityKgM3 ??
    (Number.isFinite(Number(input.customDensityKgM3))
      ? Number(input.customDensityKgM3)
      : null);

  return (
    <div className={panelClass}>
      <div className="rounded-lg border border-sky-200/80 bg-sky-50/90 px-3.5 py-2.5 text-center text-xs leading-relaxed text-sky-950/90">
        <p>Modify the values and click the Calculate button to use</p>
        <p className="mt-1 text-base leading-none text-sky-700" aria-hidden>
          ↓
        </p>
      </div>

      <fieldset>
        <legend className={labelClass}>Area to Cover</legend>
        <div className="flex flex-col gap-2 text-sm text-accent">
          {(
            [
              ['total', 'Use Total Area'],
              ['rectangle', 'Rectangle'],
              ['circle', 'Circle'],
            ] as const
          ).map(([mode, label]) => (
            <label key={mode} className="flex items-center gap-2">
              <input
                type="radio"
                name="gravel-area-mode"
                checked={input.mode === mode}
                onChange={() => set({ mode: mode as AreaMode })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {input.mode === 'total' ? (
        <div>
          <label className={labelClass} htmlFor="gravel-area">
            Total Area
          </label>
          <div className="flex gap-2">
            <input
              id="gravel-area"
              className={inputClass}
              inputMode="decimal"
              value={input.totalArea}
              onChange={(e) => set({ totalArea: e.target.value })}
            />
            <select
              className={`${selectClass} min-w-[5.5rem] shrink-0`}
              value={input.totalAreaUnit}
              aria-label="Area unit"
              onChange={(e) =>
                set({ totalAreaUnit: e.target.value as AreaUnit })
              }
            >
              {AREA_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.totalArea} />
        </div>
      ) : null}

      {input.mode === 'rectangle' ? (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="gravel-len">
                Length
              </label>
              <div className="flex gap-2">
                <input
                  id="gravel-len"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.length}
                  onChange={(e) => set({ length: e.target.value })}
                />
                <select
                  className={`${selectClass} w-[4.5rem] shrink-0`}
                  value={input.lengthUnit}
                  aria-label="Length unit"
                  onChange={(e) =>
                    set({ lengthUnit: e.target.value as LengthUnit })
                  }
                >
                  {LENGTH_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.length} />
            </div>
            <div>
              <label className={labelClass} htmlFor="gravel-wid">
                Width
              </label>
              <div className="flex gap-2">
                <input
                  id="gravel-wid"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.width}
                  onChange={(e) => set({ width: e.target.value })}
                />
                <select
                  className={`${selectClass} w-[4.5rem] shrink-0`}
                  value={input.widthUnit}
                  aria-label="Width unit"
                  onChange={(e) =>
                    set({ widthUnit: e.target.value as LengthUnit })
                  }
                >
                  {LENGTH_OPTIONS.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.width} />
            </div>
          </div>
          {preview != null ? (
            <p className="text-xs text-muted-foreground">
              Calculated area preview:{' '}
              <span className="font-medium text-accent">
                {formatNum(preview, 4)} m²
              </span>
            </p>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'circle' ? (
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="gravel-dia">
              Diameter
            </label>
            <div className="flex gap-2">
              <input
                id="gravel-dia"
                className={inputClass}
                inputMode="decimal"
                value={input.diameter}
                onChange={(e) => set({ diameter: e.target.value })}
              />
              <select
                className={`${selectClass} w-[4.5rem] shrink-0`}
                value={input.diameterUnit}
                aria-label="Diameter unit"
                onChange={(e) =>
                  set({ diameterUnit: e.target.value as LengthUnit })
                }
              >
                {LENGTH_OPTIONS.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.diameter} />
          </div>
          {preview != null ? (
            <p className="text-xs text-muted-foreground">
              Calculated area preview:{' '}
              <span className="font-medium text-accent">
                {formatNum(preview, 4)} m²
              </span>
            </p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="gravel-depth">
          Depth of Gravel
        </label>
        <div className="flex gap-2">
          <input
            id="gravel-depth"
            className={inputClass}
            inputMode="decimal"
            value={input.depth}
            onChange={(e) => set({ depth: e.target.value })}
          />
          <select
            className={`${selectClass} w-[4.5rem] shrink-0`}
            value={input.depthUnit}
            aria-label="Depth unit"
            onChange={(e) => set({ depthUnit: e.target.value as DepthUnit })}
          >
            {DEPTH_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.depth} />
      </div>

      <div>
        <label className={labelClass} htmlFor="gravel-density">
          Gravel Density
        </label>
        <select
          id="gravel-density"
          className={selectClass}
          value={input.densityProfile}
          onChange={(e) =>
            set({ densityProfile: e.target.value as DensityProfileId })
          }
        >
          {DENSITY_PROFILES.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
              {p.densityKgM3 != null
                ? ` — ${p.densityKgM3} kg/m³`
                : ''}
            </option>
          ))}
        </select>
        {showCustom ? (
          <div className="mt-2 flex gap-2">
            <input
              className={inputClass}
              inputMode="decimal"
              value={input.customDensityKgM3}
              aria-label="Custom density kg per cubic meter"
              placeholder="kg/m³"
              onChange={(e) => set({ customDensityKgM3: e.target.value })}
            />
            <span className="flex shrink-0 items-center text-xs text-muted-foreground">
              kg/m³
            </span>
          </div>
        ) : null}
        {assumedDensity != null && assumedDensity > 0 ? (
          <p className="mt-1.5 text-xs text-muted-foreground">
            Assumed density:{' '}
            <span className="font-medium text-accent">
              {formatNum(assumedDensity, 2)} kg/m³
            </span>
            {' · '}
            {formatNum(densityKgM3ToLbFt3(assumedDensity), 2)} lb/ft³
          </p>
        ) : null}
        <p className="mt-1 text-xs text-muted-foreground">{selectedProfile.note}</p>
        <FieldError message={errors.density} />
      </div>

      <div>
        <label className={labelClass} htmlFor="gravel-price">
          Price (optional)
        </label>
        <div className="flex gap-2">
          <input
            id="gravel-price"
            className={inputClass}
            inputMode="decimal"
            value={input.price}
            placeholder="—"
            onChange={(e) => set({ price: e.target.value })}
          />
          <select
            className={`${selectClass} min-w-[8rem] shrink-0`}
            value={input.priceUnit}
            aria-label="Price unit"
            onChange={(e) => set({ priceUnit: e.target.value as PriceUnit })}
          >
            {PRICE_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.price} />
      </div>

      <FieldError message={errors.form} />
      <div className="flex flex-wrap gap-2">
        <Button type="button" className={btnGreen} onClick={onCalculate}>
          Calculate
        </Button>
        <Button type="button" variant="outline" onClick={onClear}>
          Clear
        </Button>
      </div>

      {result ? (
        <div
          className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
          aria-live="polite"
        >
          <p className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
            Calculated Result
          </p>
          <p className="mt-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {result.primaryLabel}
          </p>
          <p className="mt-1 text-2xl font-semibold text-accent">
            {result.primaryValue}
          </p>

          <h3 className="mt-4 text-sm font-semibold text-accent">Volume</h3>
          <dl className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Required volume</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.volumeM3, 4)} m³
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Cubic feet</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.volumeFt3, 4)} ft³
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Cubic yards</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.volumeYd3, 4)} yd³
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Liters</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.volumeL, 2)} L
              </dd>
            </div>
          </dl>

          <h3 className="mt-4 text-sm font-semibold text-accent">Weight</h3>
          <dl className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Estimated weight</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.weightKg, 2)} kg
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Metric tonnes</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.weightTonne, 4)} t
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">US short tons</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.weightShortTon, 4)} ton
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Pounds</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.weightLb, 2)} lb
              </dd>
            </div>
          </dl>

          <h3 className="mt-4 text-sm font-semibold text-accent">
            Calculation details
          </h3>
          <dl className="mt-2 grid gap-1.5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Area method</dt>
              <dd className="font-medium text-accent">
                {modeLabel(result.mode)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Coverage area</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.areaDisplay, 4)} {areaLbl(result.areaUnit)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Gravel depth</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.depthDisplay, 4)} {depthLbl(result.depthUnit)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Gravel type</dt>
              <dd className="font-medium text-accent">{result.densityLabel}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-muted-foreground">Assumed density</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.densityKgM3, 2)} kg/m³ (
                {formatNum(result.densityLbFt3, 2)} lb/ft³)
              </dd>
            </div>
          </dl>

          {result.costLabel ? (
            <>
              <h3 className="mt-4 text-sm font-semibold text-accent">
                Estimated cost
              </h3>
              <p className="mt-1 text-sm font-medium text-accent">
                {result.costLabel}
              </p>
            </>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
