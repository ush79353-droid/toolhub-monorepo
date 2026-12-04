'use client';

import type { ReactNode } from 'react';
import { convertInputFormat } from './calculation';
import type {
  AmPm,
  ClockFieldErrors,
  ClockFormInput,
  ClockFormat,
  DurationFieldErrors,
  DurationFormInput,
  ElapsedTimeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 pr-12 text-sm font-medium tabular-nums text-accent outline-none';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

function Section({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="rounded-xl border border-border bg-white shadow-sm"
    >
      <summary className="cursor-pointer list-none px-4 py-3 text-[13px] font-semibold text-accent [&::-webkit-details-marker]:hidden">
        {title}
      </summary>
      <div className="space-y-3 border-t border-border px-4 py-3">{children}</div>
    </details>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function HmsRow({
  idPrefix,
  hours,
  minutes,
  seconds,
  onHours,
  onMinutes,
  onSeconds,
  hoursErr,
  minutesErr,
  secondsErr,
  readOnly = false,
}: {
  idPrefix: string;
  hours: string;
  minutes: string;
  seconds: string;
  onHours?: (v: string) => void;
  onMinutes?: (v: string) => void;
  onSeconds?: (v: string) => void;
  hoursErr?: string;
  minutesErr?: string;
  secondsErr?: string;
  readOnly?: boolean;
}) {
  const cls = readOnly ? outputClass : `${inputClass} pr-12`;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {(
        [
          ['h', 'Hours', hours, onHours, hoursErr, 'hrs'],
          ['m', 'Minutes', minutes, onMinutes, minutesErr, 'min'],
          ['s', 'Seconds', seconds, onSeconds, secondsErr, 'sec'],
        ] as const
      ).map(([key, label, value, onChange, err, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`${idPrefix}-${key}`}>
            {label}
          </label>
          <div className="relative">
            <input
              id={`${idPrefix}-${key}`}
              type="text"
              inputMode="numeric"
              className={cls}
              value={value}
              placeholder="0"
              readOnly={readOnly}
              tabIndex={readOnly ? 0 : undefined}
              onChange={
                onChange ? (e) => onChange(e.target.value) : undefined
              }
              aria-invalid={Boolean(err)}
            />
            <span className={suffixClass}>{unit}</span>
          </div>
          <FieldError message={err} />
        </div>
      ))}
    </div>
  );
}

interface Props {
  durationInput: DurationFormInput;
  durationErrors: DurationFieldErrors;
  durationResult: ElapsedTimeResult | null;
  clockInput: ClockFormInput;
  clockErrors: ClockFieldErrors;
  clockResult: ElapsedTimeResult | null;
  onDurationChange: (next: DurationFormInput) => void;
  onClockChange: (next: ClockFormInput) => void;
}

export function ElapsedTimeForm({
  durationInput,
  durationErrors,
  durationResult,
  clockInput,
  clockErrors,
  clockResult,
  onDurationChange,
  onClockChange,
}: Props) {
  const setD = (patch: Partial<DurationFormInput>) =>
    onDurationChange({ ...durationInput, ...patch });
  const setC = (patch: Partial<ClockFormInput>) =>
    onClockChange({ ...clockInput, ...patch });

  const setFormat = (format: ClockFormat) => {
    onClockChange(convertInputFormat(clockInput, format));
  };

  const is12 = clockInput.format === '12-hour';

  const clockTimeFields = (
    prefix: 'start' | 'end',
    hour: string,
    minute: string,
    second: string,
    period: AmPm,
    hourErr?: string,
    minErr?: string,
    secErr?: string
  ) => (
    <div className="space-y-3">
      {is12 ? (
        <fieldset>
          <legend className={labelClass}>AM or PM?</legend>
          <div className="flex gap-4" role="radiogroup">
            {(['AM', 'PM'] as const).map((p) => (
              <label
                key={p}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name={`et-${prefix}-period`}
                  className="h-4 w-4 border-border text-primary focus:ring-ring"
                  checked={period === p}
                  onChange={() =>
                    setC(
                      prefix === 'start'
                        ? { startPeriod: p }
                        : { endPeriod: p }
                    )
                  }
                />
                {p}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <div className="grid grid-cols-3 gap-2">
        <div>
          <label className={labelClass} htmlFor={`et-c-${prefix}-h`}>
            Hour
          </label>
          <input
            id={`et-c-${prefix}-h`}
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={hour}
            onChange={(e) =>
              setC(
                prefix === 'start'
                  ? { startHour: e.target.value }
                  : { endHour: e.target.value }
              )
            }
            aria-invalid={Boolean(hourErr)}
          />
          <FieldError message={hourErr} />
        </div>
        <div>
          <label className={labelClass} htmlFor={`et-c-${prefix}-m`}>
            Minute
          </label>
          <input
            id={`et-c-${prefix}-m`}
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={minute}
            onChange={(e) =>
              setC(
                prefix === 'start'
                  ? { startMinute: e.target.value }
                  : { endMinute: e.target.value }
              )
            }
            aria-invalid={Boolean(minErr)}
          />
          <FieldError message={minErr} />
        </div>
        <div>
          <label className={labelClass} htmlFor={`et-c-${prefix}-s`}>
            Second
          </label>
          <input
            id={`et-c-${prefix}-s`}
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={second}
            onChange={(e) =>
              setC(
                prefix === 'start'
                  ? { startSecond: e.target.value }
                  : { endSecond: e.target.value }
              )
            }
            aria-invalid={Boolean(secErr)}
          />
          <FieldError message={secErr} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <Section title="Elapsed time duration calculator">
        {durationErrors.form ? (
          <FieldError message={durationErrors.form} />
        ) : null}
        <p className="text-xs text-muted-foreground">
          Enter start and end as hours, minutes, and seconds. If end is earlier
          than start, the calculator treats end as the next day (+24 hours).
        </p>
        <div className={sectionClass}>
          <p className={labelClass}>Start time</p>
          <HmsRow
            idPrefix="et-d-start"
            hours={durationInput.startHours}
            minutes={durationInput.startMinutes}
            seconds={durationInput.startSeconds}
            onHours={(v) => setD({ startHours: v })}
            onMinutes={(v) => setD({ startMinutes: v })}
            onSeconds={(v) => setD({ startSeconds: v })}
            hoursErr={durationErrors.startHours}
            minutesErr={durationErrors.startMinutes}
            secondsErr={durationErrors.startSeconds}
          />
        </div>
        <div className={sectionClass}>
          <p className={labelClass}>End time</p>
          <HmsRow
            idPrefix="et-d-end"
            hours={durationInput.endHours}
            minutes={durationInput.endMinutes}
            seconds={durationInput.endSeconds}
            onHours={(v) => setD({ endHours: v })}
            onMinutes={(v) => setD({ endMinutes: v })}
            onSeconds={(v) => setD({ endSeconds: v })}
            hoursErr={durationErrors.endHours}
            minutesErr={durationErrors.endMinutes}
            secondsErr={durationErrors.endSeconds}
          />
        </div>
        <div className={sectionClass} aria-live="polite">
          <p className={labelClass}>Duration</p>
          <HmsRow
            idPrefix="et-d-out"
            hours={
              durationResult != null ? String(durationResult.hours) : ''
            }
            minutes={
              durationResult != null ? String(durationResult.minutes) : ''
            }
            seconds={
              durationResult != null ? String(durationResult.seconds) : ''
            }
            readOnly
          />
          {durationResult ? (
            <p className="mt-2 text-sm text-muted-foreground">
              {durationResult.primaryLabel}
              {durationResult.overnight ? ' (overnight / next day)' : ''}
            </p>
          ) : null}
        </div>
      </Section>

      <Section title="Clock time duration calculator">
        {clockErrors.form ? <FieldError message={clockErrors.form} /> : null}
        <div className={sectionClass}>
          <p className={labelClass}>Clock format</p>
          <div
            className="flex gap-4"
            role="radiogroup"
            aria-label="Clock format"
          >
            {(
              [
                { value: '12-hour' as ClockFormat, label: '12-hour' },
                { value: '24-hour' as ClockFormat, label: '24-hour' },
              ] as const
            ).map((opt) => (
              <label
                key={opt.value}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="et-format"
                  className="h-4 w-4 border-border text-primary focus:ring-ring"
                  checked={clockInput.format === opt.value}
                  onChange={() => setFormat(opt.value)}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </div>
        <div className={sectionClass}>
          <p className={labelClass}>Start clock time</p>
          {clockTimeFields(
            'start',
            clockInput.startHour,
            clockInput.startMinute,
            clockInput.startSecond,
            clockInput.startPeriod,
            clockErrors.startHour,
            clockErrors.startMinute,
            clockErrors.startSecond
          )}
        </div>
        <div className={sectionClass}>
          <p className={labelClass}>End clock time</p>
          {clockTimeFields(
            'end',
            clockInput.endHour,
            clockInput.endMinute,
            clockInput.endSecond,
            clockInput.endPeriod,
            clockErrors.endHour,
            clockErrors.endMinute,
            clockErrors.endSecond
          )}
        </div>
        <div className={sectionClass} aria-live="polite">
          <p className={labelClass}>Clock duration</p>
          <HmsRow
            idPrefix="et-c-out"
            hours={clockResult != null ? String(clockResult.hours) : ''}
            minutes={
              clockResult != null ? String(clockResult.minutes) : ''
            }
            seconds={
              clockResult != null ? String(clockResult.seconds) : ''
            }
            readOnly
          />
          {clockResult ? (
            <div className="mt-2 space-y-1 text-sm text-muted-foreground">
              <p>{clockResult.primaryLabel}</p>
              <p>
                {clockResult.overnight
                  ? 'Overnight / next-day wrap applied'
                  : 'Same calendar day'}
              </p>
            </div>
          ) : null}
        </div>
      </Section>
    </div>
  );
}
