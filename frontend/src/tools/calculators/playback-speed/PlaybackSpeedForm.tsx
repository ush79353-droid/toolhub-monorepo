'use client';

import {
  DISCLAIMER,
  MODEL_NOTE,
  SPEED_PRESETS,
  type PlaybackSpeedFieldErrors,
  type PlaybackSpeedInput,
  type PlaybackSpeedResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';
const unitClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: PlaybackSpeedInput;
  errors: PlaybackSpeedFieldErrors;
  result: PlaybackSpeedResult | null;
  onChange: (next: PlaybackSpeedInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function presetSelectValue(speed: string): string {
  const n = Number(speed.trim());
  if (!Number.isFinite(n)) return 'custom';
  const match = SPEED_PRESETS.find((p) => p === n);
  return match != null ? String(match) : 'custom';
}

export function PlaybackSpeedForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PlaybackSpeedInput>) =>
    onChange({ ...input, ...patch });

  const presetValue = presetSelectValue(input.playbackSpeed);

  return (
    <div className="space-y-5">
      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Original media
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Enter the media duration and playback speed (for example 1.5×).
          </p>
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <span className={labelClass}>Media duration</span>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="sr-only" htmlFor="pbs-hours">
                    Hours
                  </label>
                  <div className="relative">
                    <input
                      id="pbs-hours"
                      type="text"
                      inputMode="numeric"
                      className={`${inputClass} pr-10 ${
                        errors.hours ? 'border-rose-400' : ''
                      }`}
                      value={input.hours}
                      placeholder="0"
                      onChange={(e) => set({ hours: e.target.value })}
                      aria-invalid={Boolean(errors.hours)}
                    />
                    <span className={unitClass}>h</span>
                  </div>
                </div>
                <div>
                  <label className="sr-only" htmlFor="pbs-minutes">
                    Minutes
                  </label>
                  <div className="relative">
                    <input
                      id="pbs-minutes"
                      type="text"
                      inputMode="numeric"
                      className={`${inputClass} pr-10 ${
                        errors.minutes ? 'border-rose-400' : ''
                      }`}
                      value={input.minutes}
                      placeholder="0"
                      onChange={(e) => set({ minutes: e.target.value })}
                      aria-invalid={Boolean(errors.minutes)}
                    />
                    <span className={unitClass}>m</span>
                  </div>
                </div>
                <div>
                  <label className="sr-only" htmlFor="pbs-seconds">
                    Seconds
                  </label>
                  <div className="relative">
                    <input
                      id="pbs-seconds"
                      type="text"
                      inputMode="numeric"
                      className={`${inputClass} pr-10 ${
                        errors.seconds ? 'border-rose-400' : ''
                      }`}
                      value={input.seconds}
                      placeholder="0"
                      onChange={(e) => set({ seconds: e.target.value })}
                      aria-invalid={Boolean(errors.seconds)}
                    />
                    <span className={unitClass}>s</span>
                  </div>
                </div>
              </div>
              <FieldError
                message={
                  errors.duration ||
                  errors.hours ||
                  errors.minutes ||
                  errors.seconds
                }
              />
            </div>

            <div>
              <label className={labelClass} htmlFor="pbs-speed-preset">
                Playback speed
              </label>
              <select
                id="pbs-speed-preset"
                className={selectClass}
                value={presetValue}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === 'custom') return;
                  set({ playbackSpeed: v });
                }}
              >
                {SPEED_PRESETS.map((p) => (
                  <option key={p} value={String(p)}>
                    {p}×
                  </option>
                ))}
                <option value="custom">Custom</option>
              </select>
              <div className="relative mt-2">
                <label className="sr-only" htmlFor="pbs-speed">
                  Custom playback speed
                </label>
                <input
                  id="pbs-speed"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-10 ${
                    errors.playbackSpeed ? 'border-rose-400' : ''
                  }`}
                  value={input.playbackSpeed}
                  placeholder="1"
                  onChange={(e) => set({ playbackSpeed: e.target.value })}
                  aria-invalid={Boolean(errors.playbackSpeed)}
                />
                <span className={unitClass}>×</span>
              </div>
              <FieldError message={errors.playbackSpeed} />
            </div>
          </div>
        </div>
      </div>

      <div className={cardClass} aria-live="polite">
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Listening time
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Results update automatically as you change duration or speed.
          </p>
        </div>
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="pbs-new">
                New duration
              </label>
              <input
                id="pbs-new"
                type="text"
                className={outputClass}
                value={result?.formattedNew ?? ''}
                placeholder="—"
                readOnly
                tabIndex={0}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="pbs-delta">
                {result?.deltaLabel ?? 'Time saved'}
              </label>
              <input
                id="pbs-delta"
                type="text"
                className={outputClass}
                value={
                  result
                    ? result.deltaKind === 'none'
                      ? 'None'
                      : result.formattedDelta
                    : ''
                }
                placeholder="—"
                readOnly
                tabIndex={0}
              />
            </div>
            {result ? (
              <p className="text-sm text-muted-foreground">
                Original {result.formattedOriginal} at {result.playbackSpeed}× →{' '}
                <strong className="text-accent">{result.formattedNew}</strong>
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Enter a positive media duration to see new listening time.
              </p>
            )}
          </div>
        </div>
        <div
          className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-sm text-sky-950"
          role="note"
        >
          New duration = original ÷ speed. Faster than 1× saves time; slower
          than 1× needs additional time.
        </div>
        {result ? (
          <>
            <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
            <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
