'use client';

import type { ReactNode } from 'react';
import {
  formatVolume,
  reexpressLength,
  volumeUnitLabel,
} from './calculation';
import {
  LENGTH_UNIT_OPTIONS,
  VOLUME_UNIT_OPTIONS,
  type LengthUnit,
  type VolumeUnit,
  type WellVolumeFieldErrors,
  type WellVolumeInput,
  type WellVolumeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: WellVolumeInput;
  errors: WellVolumeFieldErrors;
  result: WellVolumeResult | null;
  onChange: (next: WellVolumeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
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
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

function formatLen(n: number): string {
  const r = Math.round(n * 1e6) / 1e6;
  if (Number.isInteger(r)) return String(r);
  return String(r);
}

export function WellVolumeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<WellVolumeInput>) =>
    onChange({ ...input, ...patch });

  const changeLengthUnit = (
    valueKey: 'diameter' | 'totalDepth' | 'staticWaterDepth',
    unitKey: 'diameterUnit' | 'totalDepthUnit' | 'staticWaterDepthUnit',
    next: LengthUnit
  ) => {
    const prev = input[unitKey];
    if (prev === next) return;
    const raw = input[valueKey].trim();
    const n = Number(raw);
    if (raw && Number.isFinite(n)) {
      set({
        [valueKey]: formatLen(reexpressLength(n, prev, next)),
        [unitKey]: next,
      } as Partial<WellVolumeInput>);
    } else {
      set({ [unitKey]: next } as Partial<WellVolumeInput>);
    }
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Well dimensions"
        open={input.dimensionsOpen}
        onToggle={() => set({ dimensionsOpen: !input.dimensionsOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="wv-d">
            Well diameter
          </label>
          <div className="flex gap-2">
            <input
              id="wv-d"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.diameter}
              onChange={(e) => set({ diameter: e.target.value })}
              aria-invalid={Boolean(errors.diameter)}
            />
            <select
              className={`${inputClass} max-w-[5.5rem]`}
              value={input.diameterUnit}
              aria-label="Diameter unit"
              onChange={(e) =>
                changeLengthUnit(
                  'diameter',
                  'diameterUnit',
                  e.target.value as LengthUnit
                )
              }
            >
              {LENGTH_UNIT_OPTIONS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.diameter} />
        </div>

        <div>
          <label className={labelClass} htmlFor="wv-ht">
            Total well depth
          </label>
          <div className="flex gap-2">
            <input
              id="wv-ht"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.totalDepth}
              onChange={(e) => set({ totalDepth: e.target.value })}
              aria-invalid={Boolean(errors.totalDepth)}
            />
            <select
              className={`${inputClass} max-w-[5.5rem]`}
              value={input.totalDepthUnit}
              aria-label="Total depth unit"
              onChange={(e) =>
                changeLengthUnit(
                  'totalDepth',
                  'totalDepthUnit',
                  e.target.value as LengthUnit
                )
              }
            >
              {LENGTH_UNIT_OPTIONS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.totalDepth} />
        </div>

        <div>
          <label className={labelClass} htmlFor="wv-hs">
            Static water depth
          </label>
          <div className="flex gap-2">
            <input
              id="wv-hs"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.staticWaterDepth}
              onChange={(e) => set({ staticWaterDepth: e.target.value })}
              aria-invalid={Boolean(errors.staticWaterDepth)}
            />
            <select
              className={`${inputClass} max-w-[5.5rem]`}
              value={input.staticWaterDepthUnit}
              aria-label="Static water depth unit"
              onChange={(e) =>
                changeLengthUnit(
                  'staticWaterDepth',
                  'staticWaterDepthUnit',
                  e.target.value as LengthUnit
                )
              }
            >
              {LENGTH_UNIT_OPTIONS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.staticWaterDepth} />
          <p className={hintClass}>
            Distance from surface to the water level. Water column = total depth
            − static depth.
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="wv-unit">
            Result volume unit
          </label>
          <select
            id="wv-unit"
            className={inputClass}
            value={input.resultUnit}
            onChange={(e) =>
              set({ resultUnit: e.target.value as VolumeUnit })
            }
          >
            {VOLUME_UNIT_OPTIONS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </Section>

      <Section
        title="Well volume"
        open={input.volumeOpen}
        onToggle={() => set({ volumeOpen: !input.volumeOpen })}
      >
        <div>
          <p className={labelClass}>Well volume (water)</p>
          <div className={outClass} aria-live="polite">
            {result
              ? formatVolume(
                  result.wellWaterVolumeDisplay,
                  result.resultUnit
                )
              : '—'}
          </div>
          <p className={hintClass}>
            Water in the column below the static level.
          </p>
        </div>
        <div>
          <p className={labelClass}>Three well volumes</p>
          <div className={outClass} aria-live="polite">
            {result
              ? formatVolume(
                  result.threeWellVolumesDisplay,
                  result.resultUnit
                )
              : '—'}
          </div>
          <p className={hintClass}>
            3 × water volume — often used when planning flush or treatment
            volumes (not a dose).
          </p>
        </div>
        <div>
          <p className={labelClass}>Total well volume (geometric)</p>
          <div className={outClass} aria-live="polite">
            {result
              ? formatVolume(
                  result.totalGeometricVolumeDisplay,
                  result.resultUnit
                )
              : '—'}
          </div>
          <p className={hintClass}>
            Full borehole cylinder to total depth — not the water currently
            stored.
          </p>
        </div>
        {result ? (
          <ul className="space-y-1 text-xs text-muted-foreground">
            <li>
              Water column height: {result.waterColumnHeightMeters} m
            </li>
            <li>
              Cross-section: {result.crossSectionAreaM2} m²
            </li>
            <li>
              Water equivalents: {result.liters} L · {result.usGallons} US gal
              ({volumeUnitLabel('m3')}: {result.wellWaterVolumeM3})
            </li>
          </ul>
        ) : null}
      </Section>
    </div>
  );
}
