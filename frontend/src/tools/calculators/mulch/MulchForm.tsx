'use client';

import { Button } from '@/components/ui/button';
import { previewAreaM2 } from './calculation';
import type {
  AreaMode,
  MulchFieldErrors,
  MulchInput,
  MulchResult,
} from './types';
import { areaLabel as areaLbl, depthLabel as depthLbl } from './calculation';
import {
  AREA_OPTIONS,
  DEPTH_OPTIONS,
  LENGTH_OPTIONS,
  VOLUME_OPTIONS,
  formatNum,
  type AreaUnit,
  type DepthUnit,
  type LengthUnit,
  type VolumeUnit,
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
  input: MulchInput;
  errors: MulchFieldErrors;
  result: MulchResult | null;
  onChange: (next: MulchInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}

export function MulchForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: Props) {
  const set = (patch: Partial<MulchInput>) => onChange({ ...input, ...patch });
  const preview = previewAreaM2(input);

  return (
    <div className={panelClass}>
      <div className="rounded-lg border border-sky-200/80 bg-sky-50/90 px-3.5 py-2.5 text-xs leading-relaxed text-sky-950/90">
        Modify the values and click the Calculate button to use
      </div>

      <fieldset>
        <legend className={labelClass}>Area to cover</legend>
        <div className="flex flex-col gap-2 text-sm text-accent">
          {([
            ['total', 'Use Total Area'],
            ['dimensions', 'Use Dimensions'],
          ] as const).map(([mode, label]) => (
            <label key={mode} className="flex items-center gap-2">
              <input
                type="radio"
                name="mulch-area-mode"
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
          <label className={labelClass} htmlFor="mulch-area">
            Total area
          </label>
          <div className="flex gap-2">
            <input
              id="mulch-area"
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
      ) : (
        <div className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="mulch-len">
                Length
              </label>
              <div className="flex gap-2">
                <input
                  id="mulch-len"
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
              <label className={labelClass} htmlFor="mulch-wid">
                Width
              </label>
              <div className="flex gap-2">
                <input
                  id="mulch-wid"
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
      )}

      <div>
        <label className={labelClass} htmlFor="mulch-depth">
          Mulch layer depth
        </label>
        <div className="flex gap-2">
          <input
            id="mulch-depth"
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
        <label className={labelClass} htmlFor="mulch-price">
          Price (optional)
        </label>
        <div className="flex gap-2">
          <input
            id="mulch-price"
            className={inputClass}
            inputMode="decimal"
            value={input.price}
            placeholder="—"
            onChange={(e) => set({ price: e.target.value })}
          />
          <select
            className={`${selectClass} min-w-[6rem] shrink-0`}
            value={input.priceUnit}
            aria-label="Price volume unit"
            onChange={(e) => set({ priceUnit: e.target.value as VolumeUnit })}
          >
            {VOLUME_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                /{o.label}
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
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {result.primaryLabel}
          </p>
          <p className="mt-1 text-2xl font-semibold text-accent">
            {result.primaryValue}
          </p>
          <dl className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Coverage area</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.areaDisplay, 4)} {areaLbl(result.areaUnit)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Mulch depth</dt>
              <dd className="font-medium text-accent">
                {formatNum(result.depthDisplay, 4)} {depthLbl(result.depthUnit)}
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
            {result.costLabel ? (
              <div>
                <dt className="text-muted-foreground">Estimated cost</dt>
                <dd className="font-medium text-accent">{result.costLabel}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      ) : null}
    </div>
  );
}
