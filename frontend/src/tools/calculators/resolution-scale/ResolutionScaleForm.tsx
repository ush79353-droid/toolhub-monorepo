'use client';

import {
  GUIDANCE_NOTE,
  RESOLUTION_PRESETS,
  SCALE_PRESETS,
  type ResolutionPresetId,
  type ResolutionScaleFieldErrors,
  type ResolutionScaleInput,
  type ResolutionScaleResult,
  type ScaleMethod,
  type ScalePresetId,
  type TargetDrive,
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
  input: ResolutionScaleInput;
  errors: ResolutionScaleFieldErrors;
  result: ResolutionScaleResult | null;
  onEdit: (patch: Partial<ResolutionScaleInput>) => void;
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

function Metric({ label, value }: { label: string; value: string }) {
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

export function ResolutionScaleForm({
  input,
  errors,
  result,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Original resolution
        </h3>
        <label className={labelClass} htmlFor="rs-preset">
          Resolution preset
        </label>
        <select
          id="rs-preset"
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
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="rs-w1">
              Original width (px)
            </label>
            <input
              id="rs-w1"
              className={inputClass}
              value={input.originalWidth}
              onChange={(e) => onEdit({ originalWidth: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.originalWidth} />
          </div>
          <div>
            <label className={labelClass} htmlFor="rs-h1">
              Original height (px)
            </label>
            <input
              id="rs-h1"
              className={inputClass}
              value={input.originalHeight}
              onChange={(e) => onEdit({ originalHeight: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.originalHeight} />
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="mb-3 text-sm font-semibold text-accent">
          Resolution scaling
        </h3>
        <label className={labelClass} htmlFor="rs-method">
          Scaling method
        </label>
        <select
          id="rs-method"
          className={selectClass}
          value={input.method}
          onChange={(e) =>
            onEdit({ method: e.target.value as ScaleMethod })
          }
        >
          <option value="percentage">Scale by percentage</option>
          <option value="multiplier">Scale by multiplier</option>
          <option value="target">Specify target width and height</option>
          <option value="custom">Custom horizontal / vertical scaling</option>
        </select>

        <label className="mt-3 flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.maintainAspect}
            onChange={(e) => onEdit({ maintainAspect: e.target.checked })}
          />
          Maintain original aspect ratio
        </label>

        {input.method === 'percentage' || input.method === 'multiplier' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="rs-sp">
              Scale preset
            </label>
            <select
              id="rs-sp"
              className={selectClass}
              value={input.scalePreset}
              onChange={(e) =>
                onEdit({ scalePreset: e.target.value as ScalePresetId })
              }
            >
              {SCALE_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        {input.method === 'percentage' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="rs-up">
              Uniform scale (%)
            </label>
            <input
              id="rs-up"
              className={inputClass}
              value={input.uniformPercent}
              onChange={(e) => onEdit({ uniformPercent: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.uniformPercent} />
          </div>
        ) : null}

        {input.method === 'multiplier' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="rs-sf">
              Scale factor (×)
            </label>
            <input
              id="rs-sf"
              className={inputClass}
              value={input.scaleFactor}
              onChange={(e) => onEdit({ scaleFactor: e.target.value })}
              inputMode="decimal"
              placeholder="e.g. 0.5, 1.5, 2"
            />
            <FieldError message={errors.scaleFactor} />
          </div>
        ) : null}

        {input.method === 'target' ? (
          <div className="mt-3 space-y-3">
            {input.maintainAspect ? (
              <div>
                <label className={labelClass} htmlFor="rs-td">
                  Drive from
                </label>
                <select
                  id="rs-td"
                  className={selectClass}
                  value={input.targetDrive === 'height' ? 'height' : 'width'}
                  onChange={(e) =>
                    onEdit({
                      targetDrive: e.target.value as TargetDrive,
                    })
                  }
                >
                  <option value="width">Target width → height</option>
                  <option value="height">Target height → width</option>
                </select>
              </div>
            ) : null}
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="rs-tw">
                  Target width (px)
                </label>
                <input
                  id="rs-tw"
                  className={
                    input.maintainAspect && input.targetDrive === 'height'
                      ? resultInputClass
                      : inputClass
                  }
                  value={input.targetWidth}
                  onChange={(e) => onEdit({ targetWidth: e.target.value })}
                  inputMode="numeric"
                  readOnly={
                    input.maintainAspect && input.targetDrive === 'height'
                  }
                />
                <FieldError message={errors.targetWidth} />
              </div>
              <div>
                <label className={labelClass} htmlFor="rs-th">
                  Target height (px)
                </label>
                <input
                  id="rs-th"
                  className={
                    input.maintainAspect && input.targetDrive !== 'height'
                      ? resultInputClass
                      : inputClass
                  }
                  value={input.targetHeight}
                  onChange={(e) => onEdit({ targetHeight: e.target.value })}
                  inputMode="numeric"
                  readOnly={
                    input.maintainAspect && input.targetDrive !== 'height'
                  }
                />
                <FieldError message={errors.targetHeight} />
              </div>
            </div>
          </div>
        ) : null}

        {input.method === 'custom' ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="rs-hx">
                Horizontal scale (%)
              </label>
              <input
                id="rs-hx"
                className={inputClass}
                value={input.horizontalPercent}
                onChange={(e) =>
                  onEdit({ horizontalPercent: e.target.value })
                }
                inputMode="decimal"
              />
              <FieldError message={errors.horizontalPercent} />
            </div>
            <div>
              <label className={labelClass} htmlFor="rs-vx">
                Vertical scale (%)
              </label>
              <input
                id="rs-vx"
                className={
                  input.maintainAspect ? resultInputClass : inputClass
                }
                value={input.verticalPercent}
                onChange={(e) => onEdit({ verticalPercent: e.target.value })}
                inputMode="decimal"
                readOnly={input.maintainAspect}
              />
              <FieldError message={errors.verticalPercent} />
            </div>
          </div>
        ) : null}
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Scaled resolution</h3>
        {result ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Metric
              label="Scaled size"
              value={`${result.scaledWidth} × ${result.scaledHeight} px`}
            />
            <Metric
              label="Direction"
              value={`${result.direction} · ${result.uniformity}`}
            />
            <Metric
              label="Horizontal scale"
              value={`${result.horizontalPercent.toFixed(2)}% (${result.horizontalFactor.toFixed(4)}×)`}
            />
            <Metric
              label="Vertical scale"
              value={`${result.verticalPercent.toFixed(2)}% (${result.verticalFactor.toFixed(4)}×)`}
            />
            <Metric
              label="Overall factor"
              value={`${result.overallFactor.toFixed(4)}×`}
            />
            <Metric
              label="Aspect ratio"
              value={`${result.originalAspectLabel} → ${result.scaledAspectLabel}`}
            />
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid inputs to see scaled dimensions.
          </p>
        )}
      </div>

      <Disclosure title="Advanced resolution and pixel calculations" defaultOpen={false}>
        {result ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Metric
              label="Original pixels"
              value={result.originalPixels.toLocaleString()}
            />
            <Metric
              label="Scaled pixels"
              value={result.scaledPixels.toLocaleString()}
            />
            <Metric
              label="Pixel difference"
              value={result.pixelDifference.toLocaleString()}
            />
            <Metric
              label="Pixel % change"
              value={`${result.pixelPercentChange.toFixed(2)}%`}
            />
            <Metric
              label="Area ratio"
              value={`${result.areaRatio.toFixed(4)}×`}
            />
            <Metric
              label="Megapixels"
              value={`${result.originalMegapixels.toFixed(4)} → ${result.scaledMegapixels.toFixed(4)} MP`}
            />
            <Metric
              label="Δ width / height"
              value={`${result.horizontalPixelDiff.toLocaleString()} × ${result.verticalPixelDiff.toLocaleString()} px`}
            />
            <Metric
              label="Aspect Δ (decimal)"
              value={result.aspectDifference.toFixed(6)}
            />
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Advanced pixel metrics appear after a valid scale.
          </p>
        )}
      </Disclosure>

      {result ? (
        <div className={`${outClass} space-y-2`}>
          <h3 className="text-sm font-semibold text-accent">
            Before → after
          </h3>
          <p className="text-sm tabular-nums text-accent">
            <span className="font-semibold">
              {result.originalWidth} × {result.originalHeight}
            </span>
            <span className="mx-2 text-muted-foreground">→</span>
            <span className="font-semibold">
              {result.scaledWidth} × {result.scaledHeight}
            </span>
          </p>
          <p className="text-xs text-muted-foreground">{result.explanation}</p>
        </div>
      ) : null}
    </div>
  );
}
