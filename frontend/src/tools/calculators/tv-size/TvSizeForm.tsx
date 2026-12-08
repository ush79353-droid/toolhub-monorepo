'use client';

import {
  formatDistance,
  formatDualDistance,
  formatMetersCm,
} from './calculation';
import {
  ASPECT_PRESETS,
  GUIDANCE_NOTE,
  RESOLUTION_PRESETS,
  type AspectPresetId,
  type DiagonalUnit,
  type DistanceDisplayUnit,
  type ResolutionId,
  type TvSizeFieldErrors,
  type TvSizeInput,
  type TvSizeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: TvSizeInput;
  errors: TvSizeFieldErrors;
  result: TvSizeResult | null;
  onEdit: (patch: Partial<TvSizeInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Disclosure({
  title,
  defaultOpen,
  children,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details className={sectionClass} open={defaultOpen}>
      <summary className="cursor-pointer text-sm font-semibold text-accent">
        {title}
      </summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  );
}

export function TvSizeForm({ input, errors, result, onEdit }: Props) {
  const unit = input.distanceUnit;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <Disclosure title="TV parameters" defaultOpen>
        <div>
          <label className={labelClass} htmlFor="tvs-res">
            Resolution
          </label>
          <select
            id="tvs-res"
            className={selectClass}
            value={input.resolution}
            onChange={(e) =>
              onEdit({ resolution: e.target.value as ResolutionId })
            }
          >
            {RESOLUTION_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="tvs-diag">
            Screen diagonal length
          </label>
          <div className="flex gap-2">
            <input
              id="tvs-diag"
              className={inputClass}
              value={input.screenSize}
              onChange={(e) => onEdit({ screenSize: e.target.value })}
              inputMode="decimal"
            />
            <select
              aria-label="Diagonal unit"
              className={`${selectClass} max-w-[5.5rem]`}
              value={input.screenUnit}
              onChange={(e) =>
                onEdit({ screenUnit: e.target.value as DiagonalUnit })
              }
            >
              <option value="in">in</option>
              <option value="cm">cm</option>
            </select>
          </div>
          <FieldError message={errors.screenSize} />
        </div>

        <label className="flex items-start gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="mt-1"
            checked={input.showWidthAngle}
            onChange={(e) => onEdit({ showWidthAngle: e.target.checked })}
          />
          <span>Display screen width and viewing angle</span>
        </label>

        {input.showWidthAngle ? (
          <div className="space-y-3 rounded-lg border border-border bg-white/70 px-3 py-3">
            <div>
              <label className={labelClass} htmlFor="tvs-ar">
                Screen aspect ratio
              </label>
              <select
                id="tvs-ar"
                className={selectClass}
                value={input.aspectPreset}
                onChange={(e) =>
                  onEdit({ aspectPreset: e.target.value as AspectPresetId })
                }
              >
                {ASPECT_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="tvs-angle">
                Viewing angle
              </label>
              <div className="flex gap-2">
                <input
                  id="tvs-angle"
                  className={inputClass}
                  value={input.viewingAngleDeg}
                  onChange={(e) => onEdit({ viewingAngleDeg: e.target.value })}
                  inputMode="decimal"
                />
                <span className="flex h-11 items-center text-sm text-muted-foreground">
                  °
                </span>
              </div>
              <FieldError message={errors.viewingAngleDeg} />
            </div>
            <div>
              <label className={labelClass} htmlFor="tvs-w">
                Screen width
              </label>
              <input
                id="tvs-w"
                className={resultInputClass}
                readOnly
                value={result ? formatMetersCm(result.widthM) : ''}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="tvs-h">
                Screen height
              </label>
              <input
                id="tvs-h"
                className={resultInputClass}
                readOnly
                value={result ? formatMetersCm(result.heightM) : ''}
              />
            </div>
          </div>
        ) : null}
      </Disclosure>

      <Disclosure title="Viewing parameters" defaultOpen>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">Distance unit</span>
          <select
            aria-label="Distance display unit"
            className={`${selectClass} max-w-[5.5rem]`}
            value={input.distanceUnit}
            onChange={(e) =>
              onEdit({ distanceUnit: e.target.value as DistanceDisplayUnit })
            }
          >
            <option value="m">m</option>
            <option value="ft">ft</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="tvs-dopt">
            Optimal distance
          </label>
          <input
            id="tvs-dopt"
            className={resultInputClass}
            readOnly
            value={
              result ? formatDistance(result.optimalDistanceM, unit) : ''
            }
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="tvs-dmin">
            Minimal distance
          </label>
          <input
            id="tvs-dmin"
            className={resultInputClass}
            readOnly
            value={
              result ? formatDistance(result.minimalDistanceM, unit) : ''
            }
          />
          <p className="mt-1 text-xs text-muted-foreground">
            1′ visual-acuity pixel-visibility distance (not a comfort seat).
          </p>
        </div>
      </Disclosure>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Technical details</h3>
        {result ? (
          <div className="mt-3 space-y-1.5 text-sm text-accent">
            <p>
              PPI:{' '}
              <span className="font-semibold tabular-nums">
                {result.ppi.toFixed(1)}
              </span>
            </p>
            <p>
              Pixels:{' '}
              <span className="font-semibold tabular-nums">
                {result.horizontalPx} × {result.verticalPx}
              </span>
            </p>
            <p className="text-xs text-muted-foreground">
              Dopt {formatDualDistance(result.optimalDistanceM)} · Dmin{' '}
              {formatDualDistance(result.minimalDistanceM)}
            </p>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter a valid diagonal and viewing angle to see results.
          </p>
        )}
      </div>
    </div>
  );
}
