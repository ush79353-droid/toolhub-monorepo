'use client';

import type { ReactNode } from 'react';
import {
  AREA_UNITS,
  DEPTH_UNITS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  VOLUME_UNITS,
  type AreaSource,
  type AreaUnit,
  type DepthUnit,
  type LengthUnit,
  type RainfallFieldErrors,
  type RainfallInput,
  type RainfallResult,
  type VolumeUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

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
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface Props {
  input: RainfallInput;
  errors: RainfallFieldErrors;
  result: RainfallResult | null;
  sectionOpen: { catchment: boolean; rainfall: boolean };
  onChange: (next: RainfallInput) => void;
  onSectionToggle: (key: 'catchment' | 'rainfall') => void;
}

export function RainfallForm({
  input,
  errors,
  result,
  sectionOpen,
  onChange,
  onSectionToggle,
}: Props) {
  const set = (patch: Partial<RainfallInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Catchment area"
        open={sectionOpen.catchment}
        onToggle={() => onSectionToggle('catchment')}
      >
        <div>
          <label className={labelClass} htmlFor="rf-source">
            Area input
          </label>
          <select
            id="rf-source"
            className={selectClass}
            value={input.areaSource}
            onChange={(e) =>
              set({ areaSource: e.target.value as AreaSource })
            }
          >
            <option value="dimensions">Length × width</option>
            <option value="direct">Advanced: enter area directly</option>
          </select>
        </div>

        {input.areaSource === 'dimensions' ? (
          <>
            <div>
              <label className={labelClass} htmlFor="rf-len">
                Length
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6rem]">
                <input
                  id="rf-len"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.length}
                  onChange={(e) => set({ length: e.target.value })}
                  aria-invalid={Boolean(errors.length)}
                />
                <select
                  className={selectClass}
                  value={input.lengthUnit}
                  aria-label="Length unit"
                  onChange={(e) =>
                    set({ lengthUnit: e.target.value as LengthUnit })
                  }
                >
                  {LENGTH_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.length} />
            </div>
            <div>
              <label className={labelClass} htmlFor="rf-wid">
                Width
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6rem]">
                <input
                  id="rf-wid"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.width}
                  onChange={(e) => set({ width: e.target.value })}
                  aria-invalid={Boolean(errors.width)}
                />
                <select
                  className={selectClass}
                  value={input.widthUnit}
                  aria-label="Width unit"
                  onChange={(e) =>
                    set({ widthUnit: e.target.value as LengthUnit })
                  }
                >
                  {LENGTH_UNITS.map((u) => (
                    <option key={u.value} value={u.value}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>
              <FieldError message={errors.width} />
            </div>
          </>
        ) : (
          <div>
            <label className={labelClass} htmlFor="rf-area">
              Catchment area
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
              <input
                id="rf-area"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.area}
                onChange={(e) => set({ area: e.target.value })}
                aria-invalid={Boolean(errors.area)}
              />
              <select
                className={selectClass}
                value={input.areaUnit}
                aria-label="Area unit"
                onChange={(e) =>
                  set({ areaUnit: e.target.value as AreaUnit })
                }
              >
                {AREA_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.area} />
          </div>
        )}

        {result && input.areaSource === 'dimensions' ? (
          <div className={outClass}>
            <p className="text-xs text-muted-foreground">Catchment area</p>
            <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6.5rem]">
              <p className="text-lg font-semibold tabular-nums text-primary">
                {result.areaFormatted}
              </p>
              <select
                className={selectClass}
                value={input.areaUnit}
                aria-label="Display area unit"
                onChange={(e) =>
                  set({ areaUnit: e.target.value as AreaUnit })
                }
              >
                {AREA_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              A = L × W (normalized to SI before multiply)
            </p>
          </div>
        ) : null}
      </Section>

      <Section
        title="Rainfall depth and volume"
        open={sectionOpen.rainfall}
        onToggle={() => onSectionToggle('rainfall')}
      >
        <div>
          <label className={labelClass} htmlFor="rf-depth">
            Rainfall depth
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6rem]">
            <input
              id="rf-depth"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.depth}
              onChange={(e) => set({ depth: e.target.value })}
              aria-invalid={Boolean(errors.depth)}
            />
            <select
              className={selectClass}
              value={input.depthUnit}
              aria-label="Depth unit"
              onChange={(e) =>
                set({ depthUnit: e.target.value as DepthUnit })
              }
            >
              {DEPTH_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.depth} />
        </div>

        <div>
          <label className={labelClass} htmlFor="rf-vunit">
            Volume unit
          </label>
          <select
            id="rf-vunit"
            className={selectClass}
            value={input.volumeUnit}
            onChange={(e) =>
              set({ volumeUnit: e.target.value as VolumeUnit })
            }
          >
            {VOLUME_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>

        {result ? (
          <div className={outClass}>
            <p className="text-xs text-muted-foreground">Water volume</p>
            <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
              {result.volumeFormatted}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Theoretical rainfall volume (1 mm × 1 m² = 1 L). Not collection
              efficiency.
            </p>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter catchment and rainfall depth to see volume.
            </p>
          </div>
        )}
      </Section>
    </div>
  );
}
