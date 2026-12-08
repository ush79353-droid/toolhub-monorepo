'use client';

import {
  COLOR_DEPTH_OPTIONS,
  FPS_PRESETS,
  GUIDANCE_NOTE,
  type ColorDepthId,
  type FpsPresetId,
  type FrameSizeUnit,
  type TotalSizeUnit,
  type VideoFrameSizeFieldErrors,
  type VideoFrameSizeInput,
  type VideoFrameSizeResult,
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
  input: VideoFrameSizeInput;
  errors: VideoFrameSizeFieldErrors;
  result: VideoFrameSizeResult | null;
  onEdit: (patch: Partial<VideoFrameSizeInput>) => void;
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

export function VideoFrameSizeForm({
  input,
  errors,
  result,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <Disclosure title="Resolution" defaultOpen>
        <div>
          <label className={labelClass} htmlFor="vfr-w">
            Horizontal pixels
          </label>
          <div className="flex gap-2">
            <input
              id="vfr-w"
              className={inputClass}
              value={input.width}
              onChange={(e) => onEdit({ width: e.target.value })}
              inputMode="numeric"
            />
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              px
            </span>
          </div>
          <FieldError message={errors.width} />
        </div>
        <div>
          <label className={labelClass} htmlFor="vfr-h">
            Vertical pixels
          </label>
          <div className="flex gap-2">
            <input
              id="vfr-h"
              className={inputClass}
              value={input.height}
              onChange={(e) => onEdit({ height: e.target.value })}
              inputMode="numeric"
            />
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              px
            </span>
          </div>
          <FieldError message={errors.height} />
        </div>
      </Disclosure>

      <Disclosure title="Video characteristics" defaultOpen>
        <div>
          <p className={labelClass}>Video length</p>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="mb-1 block text-[11px] text-muted-foreground" htmlFor="vfr-hrs">
                Hours
              </label>
              <input
                id="vfr-hrs"
                className={inputClass}
                value={input.hours}
                onChange={(e) => onEdit({ hours: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.hours} />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-muted-foreground" htmlFor="vfr-min">
                Minutes
              </label>
              <input
                id="vfr-min"
                className={inputClass}
                value={input.minutes}
                onChange={(e) => onEdit({ minutes: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.minutes} />
            </div>
            <div>
              <label className="mb-1 block text-[11px] text-muted-foreground" htmlFor="vfr-sec">
                Seconds
              </label>
              <input
                id="vfr-sec"
                className={inputClass}
                value={input.seconds}
                onChange={(e) => onEdit({ seconds: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.seconds} />
            </div>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="vfr-cd">
            Color depth
          </label>
          <select
            id="vfr-cd"
            className={selectClass}
            value={input.colorDepth}
            onChange={(e) =>
              onEdit({ colorDepth: e.target.value as ColorDepthId })
            }
          >
            {COLOR_DEPTH_OPTIONS.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="vfr-fps">
            Frame rate
          </label>
          <select
            id="vfr-fps"
            className={selectClass}
            value={input.fpsPreset}
            onChange={(e) =>
              onEdit({ fpsPreset: e.target.value as FpsPresetId })
            }
          >
            {FPS_PRESETS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          {input.fpsPreset === 'custom' ? (
            <div className="mt-3">
              <input
                className={inputClass}
                value={input.customFps}
                onChange={(e) => onEdit({ customFps: e.target.value })}
                inputMode="decimal"
                aria-label="Custom FPS"
              />
              <FieldError message={errors.customFps} />
            </div>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="vfr-frame">
            One frame size
          </label>
          <div className="flex gap-2">
            <input
              id="vfr-frame"
              className={resultInputClass}
              readOnly
              value={result ? result.frameDisplay : ''}
            />
            <select
              aria-label="Frame size unit"
              className={`${selectClass} max-w-[5.5rem]`}
              value={input.frameSizeUnit}
              onChange={(e) =>
                onEdit({ frameSizeUnit: e.target.value as FrameSizeUnit })
              }
            >
              <option value="KB">KB</option>
              <option value="KiB">KiB</option>
              <option value="MB">MB</option>
              <option value="MiB">MiB</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="vfr-total">
            Total file size
          </label>
          <div className="flex gap-2">
            <input
              id="vfr-total"
              className={resultInputClass}
              readOnly
              value={result ? result.totalDisplay : ''}
            />
            <select
              aria-label="Total size unit"
              className={`${selectClass} max-w-[5.5rem]`}
              value={input.totalSizeUnit}
              onChange={(e) =>
                onEdit({ totalSizeUnit: e.target.value as TotalSizeUnit })
              }
            >
              <option value="MB">MB</option>
              <option value="MiB">MiB</option>
              <option value="GB">GB</option>
              <option value="GiB">GiB</option>
            </select>
          </div>
        </div>
      </Disclosure>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Uncompressed summary</h3>
        {result ? (
          <div className="mt-3 space-y-1.5 text-sm text-accent">
            <p>
              Pixels:{' '}
              <span className="font-semibold tabular-nums">
                {result.pixelCount.toLocaleString('en-US')}
              </span>
            </p>
            <p>
              Frames:{' '}
              <span className="font-semibold tabular-nums">
                {result.totalFrames.toLocaleString('en-US')}
              </span>{' '}
              <span className="text-xs text-muted-foreground">
                ({result.durationSeconds}s · {result.fps} fps)
              </span>
            </p>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid resolution and duration to calculate.
          </p>
        )}
      </div>
    </div>
  );
}
