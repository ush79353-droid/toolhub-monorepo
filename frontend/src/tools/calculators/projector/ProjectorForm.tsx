'use client';

import {
  distanceFromInches,
  formatMeasure,
  fromInches,
  inchesToFeet,
} from './calculation';
import {
  AMBIENT_PRESETS,
  ASPECT_PRESETS,
  GUIDANCE_NOTE,
  RESOLUTION_PRESETS,
  type AmbientPreset,
  type AspectPresetId,
  type DistanceUnit,
  type LengthUnit,
  type MountPosition,
  type ProjectorFieldErrors,
  type ProjectorInput,
  type ProjectorResult,
  type ResolutionPresetId,
  type ScreenDrive,
  type ThrowDrive,
  type ViewingStandard,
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
  input: ProjectorInput;
  errors: ProjectorFieldErrors;
  result: ProjectorResult | null;
  onEdit: (patch: Partial<ProjectorInput>) => void;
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

function Metric({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className="mt-0.5 text-sm font-semibold tabular-nums text-accent">
        {value}
      </p>
    </div>
  );
}

export function ProjectorForm({ input, errors, result, onEdit }: Props) {
  const distUnit = input.distanceUnit;
  const showCustomRes = input.resolutionPreset === 'custom';
  const showCustomAspect = input.aspectPreset === 'custom';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Screen properties
        </h3>

        <label className={labelClass} htmlFor="pj-res">
          Resolution
        </label>
        <select
          id="pj-res"
          className={selectClass}
          value={input.resolutionPreset}
          onChange={(e) =>
            onEdit({
              resolutionPreset: e.target.value as ResolutionPresetId,
            })
          }
        >
          {RESOLUTION_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>

        {showCustomRes ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pj-rw">
                Horizontal resolution
              </label>
              <input
                id="pj-rw"
                className={inputClass}
                value={input.customWidthPx}
                onChange={(e) => onEdit({ customWidthPx: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.customWidthPx} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pj-rh">
                Vertical resolution
              </label>
              <input
                id="pj-rh"
                className={inputClass}
                value={input.customHeightPx}
                onChange={(e) => onEdit({ customHeightPx: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.customHeightPx} />
            </div>
          </div>
        ) : null}

        <div className="mt-3">
          <label className={labelClass} htmlFor="pj-ar">
            Aspect ratio
          </label>
          <select
            id="pj-ar"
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

        {showCustomAspect ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="pj-aa">
                Aspect a
              </label>
              <input
                id="pj-aa"
                className={inputClass}
                value={input.customAspectA}
                onChange={(e) => onEdit({ customAspectA: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.customAspectA} />
            </div>
            <div>
              <label className={labelClass} htmlFor="pj-ab">
                Aspect b
              </label>
              <input
                id="pj-ab"
                className={inputClass}
                value={input.customAspectB}
                onChange={(e) => onEdit({ customAspectB: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.customAspectB} />
            </div>
          </div>
        ) : null}

        <div className="mt-3">
          <label className={labelClass} htmlFor="pj-drive">
            Drive screen size from
          </label>
          <select
            id="pj-drive"
            className={selectClass}
            value={input.screenDrive}
            onChange={(e) =>
              onEdit({ screenDrive: e.target.value as ScreenDrive })
            }
          >
            <option value="diagonal">Diagonal</option>
            <option value="width">Width</option>
            <option value="height">Height</option>
          </select>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="pj-diag">
              Screen diagonal
            </label>
            <div className="flex gap-2">
              <input
                id="pj-diag"
                className={
                  input.screenDrive === 'diagonal' ? inputClass : resultInputClass
                }
                value={input.diagonal}
                onChange={(e) => onEdit({ diagonal: e.target.value })}
                inputMode="decimal"
                readOnly={input.screenDrive !== 'diagonal'}
              />
              <select
                aria-label="Diagonal unit"
                className={`${selectClass} max-w-[5.5rem]`}
                value={input.diagonalUnit}
                onChange={(e) =>
                  onEdit({ diagonalUnit: e.target.value as LengthUnit })
                }
              >
                <option value="in">in</option>
                <option value="cm">cm</option>
              </select>
            </div>
            <FieldError message={errors.diagonal} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pj-size-unit">
              Width / height unit
            </label>
            <select
              id="pj-size-unit"
              className={selectClass}
              value={input.sizeUnit}
              onChange={(e) =>
                onEdit({ sizeUnit: e.target.value as LengthUnit })
              }
            >
              <option value="in">inches</option>
              <option value="cm">cm</option>
            </select>
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="pj-w">
              Screen width
            </label>
            <input
              id="pj-w"
              className={
                input.screenDrive === 'width' ? inputClass : resultInputClass
              }
              value={input.width}
              onChange={(e) => onEdit({ width: e.target.value })}
              inputMode="decimal"
              readOnly={input.screenDrive !== 'width'}
            />
            <FieldError message={errors.width} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pj-h">
              Screen height
            </label>
            <input
              id="pj-h"
              className={
                input.screenDrive === 'height' ? inputClass : resultInputClass
              }
              value={input.height}
              onChange={(e) => onEdit({ height: e.target.value })}
              inputMode="decimal"
              readOnly={input.screenDrive !== 'height'}
            />
            <FieldError message={errors.height} />
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Viewing distances
        </h3>
        <label className={labelClass} htmlFor="pj-std">
          Recommendation standard
        </label>
        <select
          id="pj-std"
          className={selectClass}
          value={input.viewingStandard}
          onChange={(e) =>
            onEdit({ viewingStandard: e.target.value as ViewingStandard })
          }
        >
          <option value="thx">THX-style (~36° horizontal)</option>
          <option value="smpte">SMPTE-style (~30° horizontal)</option>
          <option value="custom">Custom viewing angle</option>
        </select>

        {input.viewingStandard === 'custom' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="pj-angle">
              Custom horizontal viewing angle (°)
            </label>
            <input
              id="pj-angle"
              className={inputClass}
              value={input.customViewAngleDeg}
              onChange={(e) =>
                onEdit({ customViewAngleDeg: e.target.value })
              }
              inputMode="decimal"
            />
            <FieldError message={errors.customViewAngleDeg} />
          </div>
        ) : null}

        <div className="mt-3">
          <label className={labelClass} htmlFor="pj-du">
            Distance unit
          </label>
          <select
            id="pj-du"
            className={selectClass}
            value={input.distanceUnit}
            onChange={(e) =>
              onEdit({ distanceUnit: e.target.value as DistanceUnit })
            }
          >
            <option value="ft">feet</option>
            <option value="m">meters</option>
          </select>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="pj-min-d">
              Minimum viewing distance
            </label>
            <input
              id="pj-min-d"
              className={resultInputClass}
              readOnly
              value={
                result
                  ? distanceFromInches(
                      result.minDistanceIn,
                      distUnit,
                    ).toFixed(2)
                  : ''
              }
            />
            <p className="mt-1 text-[11px] text-muted-foreground">
              ~40° HFOV reference
            </p>
          </div>
          <div>
            <label className={labelClass} htmlFor="pj-max-d">
              Maximum viewing distance
            </label>
            <input
              id="pj-max-d"
              className={resultInputClass}
              readOnly
              value={
                result
                  ? distanceFromInches(
                      result.maxDistanceIn,
                      distUnit,
                    ).toFixed(2)
                  : ''
              }
            />
            <p className="mt-1 text-[11px] text-muted-foreground">
              ~20° HFOV reference
            </p>
          </div>
          <div>
            <label className={labelClass} htmlFor="pj-ideal-d">
              Ideal viewing distance
            </label>
            <input
              id="pj-ideal-d"
              className={resultInputClass}
              readOnly
              value={
                result
                  ? distanceFromInches(
                      result.idealDistanceIn,
                      distUnit,
                    ).toFixed(2)
                  : ''
              }
            />
            <p className="mt-1 text-[11px] text-muted-foreground">
              Selected standard
            </p>
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Recommended distance depends on screen size, resolution, viewing
          angle, and preference — not a single universal rule.
        </p>
      </div>

      <Disclosure title="Other recommendations" defaultOpen={false}>
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showAltRecommendations}
            onChange={(e) =>
              onEdit({ showAltRecommendations: e.target.checked })
            }
          />
          Show alternative recommendations
        </label>
        {result ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Metric
              label="Recommended seating"
              value={`${distanceFromInches(result.idealDistanceIn, distUnit).toFixed(2)} ${distUnit}`}
            />
            <Metric
              label="Screen viewing angle (H)"
              value={`${result.horizontalFovAtIdealDeg.toFixed(1)}°`}
            />
            <Metric
              label="Vertical viewing angle"
              value={`${result.verticalFovAtIdealDeg.toFixed(1)}°`}
            />
            <Metric
              label="Screen size"
              value={`${fromInches(result.diagonalIn, input.diagonalUnit).toFixed(1)} ${input.diagonalUnit} diag`}
            />
            <Metric
              label="Resolution suitability"
              value={`${result.widthPx}×${result.heightPx}`}
            />
            <Metric
              label="Recommended dimensions"
              value={`${formatMeasure(result.widthIn, 'in')} × ${formatMeasure(result.heightIn, 'in')}`}
            />
            {input.showAltRecommendations ? (
              <>
                <Metric
                  label="THX-style (~36°)"
                  value={`${distanceFromInches(result.thxDistanceIn, distUnit).toFixed(2)} ${distUnit}`}
                />
                <Metric
                  label="SMPTE-style (~30°)"
                  value={`${distanceFromInches(result.smpteDistanceIn, distUnit).toFixed(2)} ${distUnit}`}
                />
                <Metric
                  label="Pixel density"
                  value={`${result.ppiX.toFixed(1)} × ${result.ppiY.toFixed(1)} PPI`}
                />
              </>
            ) : null}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Enter valid screen inputs to see recommendations.
          </p>
        )}
      </Disclosure>

      <Disclosure title="Viewing brightness" defaultOpen={false}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="pj-lm">
              Projector brightness (ANSI lm)
            </label>
            <input
              id="pj-lm"
              className={inputClass}
              value={input.lumens}
              onChange={(e) => onEdit({ lumens: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.lumens} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pj-gain">
              Screen gain
            </label>
            <input
              id="pj-gain"
              className={inputClass}
              value={input.screenGain}
              onChange={(e) => onEdit({ screenGain: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.screenGain} />
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="pj-amb">
            Ambient light condition
          </label>
          <select
            id="pj-amb"
            className={selectClass}
            value={input.ambient}
            onChange={(e) =>
              onEdit({ ambient: e.target.value as AmbientPreset })
            }
          >
            {AMBIENT_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="pj-dfl">
            Desired screen brightness (fL, optional)
          </label>
          <input
            id="pj-dfl"
            className={inputClass}
            value={input.desiredFl}
            onChange={(e) => onEdit({ desiredFl: e.target.value })}
            inputMode="decimal"
            placeholder="Uses ambient target if empty"
          />
          <FieldError message={errors.desiredFl} />
        </div>
        {result ? (
          <div className={`${outClass} grid gap-3 sm:grid-cols-2`}>
            <Metric
              label="Screen area"
              value={`${result.areaFt2.toFixed(2)} ft²`}
            />
            <Metric
              label="Brightness"
              value={`${result.screenFl.toFixed(1)} fL · ${result.screenCdM2.toFixed(0)} cd/m²`}
            />
            <Metric label="Suitability" value={result.brightnessLabel} />
            <Metric
              label="Recommended projector brightness"
              value={
                result.recommendedLumens != null
                  ? `${result.recommendedLumens.toFixed(0)} lm`
                  : '—'
              }
            />
          </div>
        ) : null}
      </Disclosure>

      <Disclosure title="Throw ratio and distance" defaultOpen={false}>
        <label className={labelClass} htmlFor="pj-tdrive">
          Solve for
        </label>
        <select
          id="pj-tdrive"
          className={selectClass}
          value={input.throwDrive}
          onChange={(e) =>
            onEdit({ throwDrive: e.target.value as ThrowDrive })
          }
        >
          <option value="ratio">Enter ratio → distance</option>
          <option value="distance">Enter distance → ratio</option>
          <option value="width">Enter image width → distance/ratio</option>
        </select>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="pj-tr">
              Throw ratio
            </label>
            <input
              id="pj-tr"
              className={
                input.throwDrive === 'distance' && !input.throwRatio
                  ? resultInputClass
                  : input.throwDrive === 'ratio'
                    ? inputClass
                    : inputClass
              }
              value={input.throwRatio}
              onChange={(e) => onEdit({ throwRatio: e.target.value })}
              inputMode="decimal"
              readOnly={input.throwDrive === 'distance'}
            />
            <FieldError message={errors.throwRatio} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pj-td">
              Projector-to-screen distance
            </label>
            <div className="flex gap-2">
              <input
                id="pj-td"
                className={
                  input.throwDrive === 'distance' ? inputClass : resultInputClass
                }
                value={input.throwDistance}
                onChange={(e) => onEdit({ throwDistance: e.target.value })}
                inputMode="decimal"
                readOnly={input.throwDrive !== 'distance'}
              />
              <select
                aria-label="Throw distance unit"
                className={`${selectClass} max-w-[5.5rem]`}
                value={input.throwDistanceUnit}
                onChange={(e) =>
                  onEdit({
                    throwDistanceUnit: e.target.value as LengthUnit,
                  })
                }
              >
                <option value="in">in</option>
                <option value="cm">cm</option>
              </select>
            </div>
            <FieldError message={errors.throwDistance} />
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="pj-tw">
            Screen / image width
          </label>
          <div className="flex gap-2">
            <input
              id="pj-tw"
              className={
                input.throwDrive === 'width' ? inputClass : resultInputClass
              }
              value={input.throwWidth}
              onChange={(e) => onEdit({ throwWidth: e.target.value })}
              inputMode="decimal"
              readOnly={input.throwDrive !== 'width'}
            />
            <select
              aria-label="Throw width unit"
              className={`${selectClass} max-w-[5.5rem]`}
              value={input.throwWidthUnit}
              onChange={(e) =>
                onEdit({ throwWidthUnit: e.target.value as LengthUnit })
              }
            >
              <option value="in">in</option>
              <option value="cm">cm</option>
            </select>
          </div>
          <FieldError message={errors.throwWidth} />
        </div>
        {result ? (
          <div className={`${outClass} space-y-2 text-sm text-accent`}>
            <p>
              Min / max illustrative band:{' '}
              <span className="font-semibold tabular-nums">
                {formatMeasure(result.throwMinIn ?? NaN, 'in')} –{' '}
                {formatMeasure(result.throwMaxIn ?? NaN, 'in')}
              </span>{' '}
              (±10% around solved distance — not a lens map)
            </p>
            <p className="text-xs text-muted-foreground">
              {result.throwPositionNote}
            </p>
          </div>
        ) : null}
      </Disclosure>

      <Disclosure title="Projector offset" defaultOpen={false}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="pj-off">
              Offset (%)
            </label>
            <input
              id="pj-off"
              className={inputClass}
              value={input.offsetPct}
              onChange={(e) => onEdit({ offsetPct: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.offsetPct} />
          </div>
          <div>
            <label className={labelClass} htmlFor="pj-mount">
              Mounting position
            </label>
            <select
              id="pj-mount"
              className={selectClass}
              value={input.mountPosition}
              onChange={(e) =>
                onEdit({ mountPosition: e.target.value as MountPosition })
              }
            >
              <option value="ceiling">Ceiling</option>
              <option value="table">Table / shelf</option>
              <option value="rear">Rear projection</option>
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="pj-ls">
            Optional lens shift (%)
          </label>
          <input
            id="pj-ls"
            className={inputClass}
            value={input.lensShiftPct}
            onChange={(e) => onEdit({ lensShiftPct: e.target.value })}
            inputMode="decimal"
          />
          <FieldError message={errors.lensShiftPct} />
        </div>
        {result ? (
          <div className={`${outClass} space-y-2`}>
            <Metric
              label="Vertical offset distance"
              value={formatMeasure(result.offsetDistanceIn, 'in')}
            />
            <Metric
              label="Lens-shift distance"
              value={formatMeasure(result.lensShiftDistanceIn, 'in')}
            />
            <p className="text-xs text-muted-foreground">{result.mountNote}</p>
            <p className="text-xs text-muted-foreground">
              Offset specs vary by manufacturer and model — confirm whether %
              is measured from the screen edge or image center.
            </p>
          </div>
        ) : null}
      </Disclosure>

      {result ? (
        <div className={outClass}>
          <h3 className="text-sm font-semibold text-accent">Results summary</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Metric
              label="Screen"
              value={`${result.diagonalIn.toFixed(1)}" · ${result.aspectLabel}`}
            />
            <Metric
              label="W × H"
              value={`${result.widthIn.toFixed(2)} × ${result.heightIn.toFixed(2)} in`}
            />
            <Metric
              label="Ideal seat"
              value={`${inchesToFeet(result.idealDistanceIn).toFixed(2)} ft`}
            />
            <Metric
              label="Brightness"
              value={`${result.screenFl.toFixed(1)} fL (${result.brightnessLabel})`}
            />
            <Metric
              label="Throw"
              value={`${result.throwRatio.toFixed(3)} · ${inchesToFeet(result.throwDistanceIn).toFixed(2)} ft`}
            />
            <Metric
              label="Offset"
              value={`${result.offsetPct}% → ${result.offsetDistanceIn.toFixed(2)} in`}
            />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            {result.seatingNote}
          </p>
        </div>
      ) : null}
    </div>
  );
}
