'use client';

import {
  FRAME_RATE_PRESETS,
  GUIDANCE_NOTE,
  type TimecodeMode,
  type TimecodeToFramesFieldErrors,
  type TimecodeToFramesInput,
  type TimecodeToFramesResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const cardClass =
  'rounded-xl border border-border bg-white px-3 py-3 shadow-sm';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-4';

interface Props {
  input: TimecodeToFramesInput;
  errors: TimecodeToFramesFieldErrors;
  result: TimecodeToFramesResult | null;
  onEdit: (patch: Partial<TimecodeToFramesInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function TimecodeToFramesForm({
  input,
  errors,
  result,
  onEdit,
}: Props) {
  const allowsDf = FRAME_RATE_PRESETS.find(
    (r) => r.id === input.rateId,
  )?.dropFrameAllowed;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={cardClass}>
        <h3 className="text-sm font-semibold text-accent">Frame rate</h3>
        <label className={`${labelClass} mt-3`} htmlFor="tf-rate">
          Frame rate
        </label>
        <select
          id="tf-rate"
          className={selectClass}
          value={input.rateId}
          onChange={(e) => onEdit({ rateId: e.target.value })}
        >
          {FRAME_RATE_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        {input.rateId === 'custom' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="tf-cfps">
              Custom fps
            </label>
            <div className="flex gap-2">
              <input
                id="tf-cfps"
                className={inputClass}
                value={input.customFps}
                onChange={(e) => onEdit({ customFps: e.target.value })}
                inputMode="decimal"
              />
              <span className="flex h-11 items-center text-sm text-muted-foreground">
                fps
              </span>
            </div>
            <FieldError message={errors.customFps} />
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">Unit: fps</p>
        )}
        {allowsDf ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="tf-tcm">
              Timecode mode
            </label>
            <select
              id="tf-tcm"
              className={selectClass}
              value={input.tcMode}
              onChange={(e) =>
                onEdit({ tcMode: e.target.value as TimecodeMode })
              }
            >
              <option value="ndf">Non-drop-frame (NDF)</option>
              <option value="df">Drop-frame (DF)</option>
            </select>
          </div>
        ) : null}
      </div>

      <div className={cardClass}>
        <h3 className="text-sm font-semibold text-accent">Timecode</h3>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <label className={labelClass} htmlFor="tf-h">
              Hours
            </label>
            <input
              id="tf-h"
              className={inputClass}
              value={input.hours}
              onChange={(e) => onEdit({ hours: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.hours} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tf-m">
              Minutes
            </label>
            <input
              id="tf-m"
              className={inputClass}
              value={input.minutes}
              onChange={(e) => onEdit({ minutes: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.minutes} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tf-s">
              Seconds
            </label>
            <input
              id="tf-s"
              className={inputClass}
              value={input.seconds}
              onChange={(e) => onEdit({ seconds: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.seconds} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tf-f">
              Frames
            </label>
            <input
              id="tf-f"
              className={inputClass}
              value={input.frames}
              onChange={(e) => onEdit({ frames: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.frames} />
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Format HH:MM:SS:FF · frames must be &lt; fps (nominal)
        </p>
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Frames</h3>
        {result ? (
          <>
            <p className="mt-3 text-3xl font-semibold tabular-nums tracking-tight text-accent">
              {result.totalFrames}{' '}
              <span className="text-base font-medium text-muted-foreground">
                frames
              </span>
            </p>
            <div className="mt-4 grid gap-2 text-sm text-accent sm:grid-cols-2">
              <p>
                <span className="text-muted-foreground">Timecode:</span>{' '}
                <span className="font-semibold tabular-nums">
                  {result.timecode}
                </span>
              </p>
              <p>
                <span className="text-muted-foreground">Frame rate:</span>{' '}
                <span className="font-semibold">{result.fpsLabel}</span>
              </p>
              <p>
                <span className="text-muted-foreground">Mode:</span>{' '}
                <span className="font-semibold">
                  {result.tcMode.toUpperCase()}
                </span>
              </p>
              <p>
                <span className="text-muted-foreground">Zero-based index:</span>{' '}
                <span className="font-semibold tabular-nums">
                  {result.frameIndex}
                </span>
              </p>
              <p>
                <span className="text-muted-foreground">
                  Elapsed (HH:MM:SS):
                </span>{' '}
                <span className="font-semibold tabular-nums">
                  {result.elapsedSecondsNominal} s
                </span>
              </p>
              <p>
                <span className="text-muted-foreground">Exact duration:</span>{' '}
                <span className="font-semibold tabular-nums">
                  {Number(result.durationSecondsExact.toPrecision(8))} s
                </span>
              </p>
            </div>
          </>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter a valid timecode and frame rate to see the total frames.
          </p>
        )}
      </div>
    </div>
  );
}
