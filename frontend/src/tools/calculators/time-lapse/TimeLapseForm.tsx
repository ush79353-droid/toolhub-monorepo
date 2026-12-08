'use client';

import {
  formatDurationLabel,
  formatMemoryLabel,
  fromSeconds,
} from './calculation';
import {
  FPS_PRESETS,
  GUIDANCE_NOTE,
  type ClipTimeUnit,
  type FpsPresetId,
  type StorageUnit,
  type TimeLapseFieldErrors,
  type TimeLapseInput,
  type TimeLapseResult,
  type TimeUnit,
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
  input: TimeLapseInput;
  errors: TimeLapseFieldErrors;
  result: TimeLapseResult | null;
  onEdit: (patch: Partial<TimeLapseInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function TimeLapseForm({ input, errors, result, onEdit }: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tl-clip">
          Clip length
        </label>
        <div className="flex gap-2">
          <input
            id="tl-clip"
            className={inputClass}
            value={input.clipLength}
            onChange={(e) => onEdit({ clipLength: e.target.value })}
            inputMode="decimal"
          />
          <select
            aria-label="Clip length unit"
            className={`${selectClass} max-w-[6.5rem]`}
            value={input.clipUnit}
            onChange={(e) =>
              onEdit({ clipUnit: e.target.value as ClipTimeUnit })
            }
          >
            <option value="s">sec</option>
            <option value="min">min</option>
            <option value="h">hours</option>
          </select>
        </div>
        <FieldError message={errors.clipLength} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tl-rec">
          Total recording time
        </label>
        <div className="flex gap-2">
          <input
            id="tl-rec"
            className={inputClass}
            value={input.recordingTime}
            onChange={(e) => onEdit({ recordingTime: e.target.value })}
            inputMode="decimal"
          />
          <select
            aria-label="Recording time unit"
            className={`${selectClass} max-w-[6.5rem]`}
            value={input.recordingUnit}
            onChange={(e) =>
              onEdit({ recordingUnit: e.target.value as TimeUnit })
            }
          >
            <option value="s">sec</option>
            <option value="min">min</option>
            <option value="h">hours</option>
            <option value="d">days</option>
          </select>
        </div>
        <FieldError message={errors.recordingTime} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tl-fps">
          Frames per second
        </label>
        <select
          id="tl-fps"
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

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tl-img">
          Image size
        </label>
        <div className="flex gap-2">
          <input
            id="tl-img"
            className={inputClass}
            value={input.imageSize}
            onChange={(e) => onEdit({ imageSize: e.target.value })}
            inputMode="decimal"
          />
          <select
            aria-label="Image size unit"
            className={`${selectClass} max-w-[6.5rem]`}
            value={input.imageUnit}
            onChange={(e) =>
              onEdit({ imageUnit: e.target.value as StorageUnit })
            }
          >
            <option value="KB">KB</option>
            <option value="MB">MB</option>
            <option value="GB">GB</option>
          </select>
        </div>
        <FieldError message={errors.imageSize} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tl-int">
          Capture interval
        </label>
        <input
          id="tl-int"
          className={resultInputClass}
          readOnly
          value={
            result
              ? Number(result.captureIntervalSeconds.toPrecision(6)).toString()
              : ''
          }
        />
        <p className="mt-1 text-xs text-muted-foreground">
          seconds between photos
          {result
            ? ` · ${formatDurationLabel(result.captureIntervalSeconds)}`
            : ''}
        </p>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tl-photos">
          Number of photos
        </label>
        <input
          id="tl-photos"
          className={resultInputClass}
          readOnly
          value={result ? String(result.photoCount) : ''}
        />
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Memory usage</h3>
        {result ? (
          <div className="mt-3 space-y-2 text-sm text-accent">
            <p className="text-2xl font-semibold tabular-nums">
              {formatMemoryLabel(result.memoryBytes)}
            </p>
            <p className="text-xs text-muted-foreground">
              Clip {formatDurationLabel(result.clipSeconds)} · Recording{' '}
              {formatDurationLabel(result.recordingSeconds)} · {result.fps} fps
              · Interval{' '}
              {fromSeconds(result.captureIntervalSeconds, 's').toPrecision(4)} s
              · {result.photoCount} photos
            </p>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter valid planning inputs to estimate storage.
          </p>
        )}
      </div>
    </div>
  );
}
