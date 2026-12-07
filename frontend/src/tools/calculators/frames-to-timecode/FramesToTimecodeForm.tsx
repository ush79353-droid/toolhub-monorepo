'use client';

import {
  FRAME_RATE_PRESETS,
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  TC_MODE_OPTIONS,
  type CalcMode,
  type FramesToTimecodeFieldErrors,
  type FramesToTimecodeInput,
  type FramesToTimecodeResult,
  type TimecodeMode,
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
  input: FramesToTimecodeInput;
  errors: FramesToTimecodeFieldErrors;
  result: FramesToTimecodeResult | null;
  onChange: (next: FramesToTimecodeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FramesToTimecodeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<FramesToTimecodeInput>) =>
    onChange({ ...input, ...partial });

  const rateAllowsDf = FRAME_RATE_PRESETS.find(
    (r) => r.id === input.rateId,
  )?.dropFrameAllowed;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tc-mode">
          Calculation mode
        </label>
        <select
          id="tc-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => patch({ mode: e.target.value as CalcMode })}
        >
          {MODE_OPTIONS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {input.mode === 'frames-to-tc' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="tc-frames">
            Frames
          </label>
          <input
            id="tc-frames"
            className={inputClass}
            value={input.frames}
            onChange={(e) => patch({ frames: e.target.value })}
            inputMode="numeric"
            placeholder="e.g. 1000"
          />
          <FieldError message={errors.frames} />
        </div>
      ) : (
        <div className={sectionClass}>
          <p className={labelClass}>Timecode</p>
          <div className="grid grid-cols-4 gap-2">
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="tc-h">
                HH
              </label>
              <input
                id="tc-h"
                className={inputClass}
                value={input.hours}
                onChange={(e) => patch({ hours: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.hours} />
            </div>
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="tc-m">
                MM
              </label>
              <input
                id="tc-m"
                className={inputClass}
                value={input.minutes}
                onChange={(e) => patch({ minutes: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.minutes} />
            </div>
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="tc-s">
                SS
              </label>
              <input
                id="tc-s"
                className={inputClass}
                value={input.seconds}
                onChange={(e) => patch({ seconds: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.seconds} />
            </div>
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="tc-ff">
                FF
              </label>
              <input
                id="tc-ff"
                className={inputClass}
                value={input.tcFrames}
                onChange={(e) => patch({ tcFrames: e.target.value })}
                inputMode="numeric"
              />
              <FieldError message={errors.tcFrames} />
            </div>
          </div>
        </div>
      )}

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tc-rate">
          Frame rate
        </label>
        <select
          id="tc-rate"
          className={selectClass}
          value={input.rateId}
          onChange={(e) => {
            const rateId = e.target.value;
            const next: Partial<FramesToTimecodeInput> = { rateId };
            if (
              rateId !== '29.97' &&
              rateId !== '59.94' &&
              input.tcMode === 'df'
            ) {
              next.tcMode = 'ndf';
            }
            patch(next);
          }}
        >
          {FRAME_RATE_PRESETS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
        {input.rateId === 'custom' ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="tc-custom">
              Custom fps
            </label>
            <input
              id="tc-custom"
              className={inputClass}
              value={input.customFps}
              onChange={(e) => patch({ customFps: e.target.value })}
              inputMode="decimal"
            />
            <FieldError message={errors.customFps} />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="tc-df">
          Timecode mode
        </label>
        <select
          id="tc-df"
          className={selectClass}
          value={input.tcMode}
          onChange={(e) =>
            patch({ tcMode: e.target.value as TimecodeMode })
          }
        >
          {TC_MODE_OPTIONS.map((m) => (
            <option
              key={m.id}
              value={m.id}
              disabled={m.id === 'df' && !rateAllowsDf}
            >
              {m.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.tcMode} />
        <p className="mt-1 text-xs text-muted-foreground">
          DF skips timecode labels only (29.97 / 59.94). It does not remove
          video frames.
        </p>
      </div>

      <div className={`${outClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">Timecode</p>
        <div>
          <p className="text-xs text-muted-foreground">HH:MM:SS:FF</p>
          <input
            className={`${resultInputClass} text-base font-semibold tracking-wide`}
            readOnly
            disabled
            value={result?.timecode ?? ''}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Time in hours</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? Number(result.hoursTotal.toPrecision(8)).toLocaleString()
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Time in minutes</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? Number(result.minutesTotal.toPrecision(8)).toLocaleString()
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Time in seconds</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? Number(result.secondsTotal.toPrecision(10)).toLocaleString()
                  : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Excess frames</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? String(result.excessFrames) : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total frames</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? result.frames.toLocaleString() : ''}
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Milliseconds (frac.)</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result
                  ? Number(result.milliseconds.toPrecision(6)).toLocaleString()
                  : ''
              }
            />
          </div>
        </div>
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
      </div>
    </div>
  );
}
