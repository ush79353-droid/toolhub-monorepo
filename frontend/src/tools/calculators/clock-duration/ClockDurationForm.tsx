'use client';

import type { ReactNode } from 'react';
import { convertInputFormat } from './calculation';
import type {
  AmPm,
  ClockDurationFieldErrors,
  ClockDurationInput,
  ClockDurationResult,
  ClockFormat,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'min-h-11 w-full rounded-lg border border-border bg-muted/30 px-3 py-2 text-sm font-medium tabular-nums text-accent';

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

interface Props {
  input: ClockDurationInput;
  errors: ClockDurationFieldErrors;
  result: ClockDurationResult | null;
  onChange: (next: ClockDurationInput) => void;
}

export function ClockDurationForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ClockDurationInput>) =>
    onChange({ ...input, ...patch });

  const setFormat = (format: ClockFormat) => {
    onChange(convertInputFormat(input, format));
  };

  const is12 = input.format === '12-hour';

  const timeFields = (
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
                  name={`${prefix}-period`}
                  className="h-4 w-4 border-border text-primary focus:ring-ring"
                  checked={period === p}
                  onChange={() =>
                    set(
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
          <label className={labelClass} htmlFor={`cd-${prefix}-h`}>
            Hour
          </label>
          <input
            id={`cd-${prefix}-h`}
            type="number"
            className={inputClass}
            value={hour}
            min={is12 ? 1 : 0}
            max={is12 ? 12 : 23}
            onChange={(e) =>
              set(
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
          <label className={labelClass} htmlFor={`cd-${prefix}-m`}>
            Minute
          </label>
          <input
            id={`cd-${prefix}-m`}
            type="number"
            className={inputClass}
            value={minute}
            min={0}
            max={59}
            onChange={(e) =>
              set(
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
          <label className={labelClass} htmlFor={`cd-${prefix}-s`}>
            Second
          </label>
          <input
            id={`cd-${prefix}-s`}
            type="number"
            className={inputClass}
            value={second}
            min={0}
            max={59}
            onChange={(e) =>
              set(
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
    <div className="space-y-3">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section title="Clock format">
        <div className="flex gap-4" role="radiogroup" aria-label="Clock format">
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
                name="cd-format"
                className="h-4 w-4 border-border text-primary focus:ring-ring"
                checked={input.format === opt.value}
                onChange={() => setFormat(opt.value)}
              />
              {opt.label}
            </label>
          ))}
        </div>
      </Section>

      <Section title="Start time">
        {timeFields(
          'start',
          input.startHour,
          input.startMinute,
          input.startSecond,
          input.startPeriod,
          errors.startHour,
          errors.startMinute,
          errors.startSecond
        )}
      </Section>

      <Section title="End time">
        {timeFields(
          'end',
          input.endHour,
          input.endMinute,
          input.endSecond,
          input.endPeriod,
          errors.endHour,
          errors.endMinute,
          errors.endSecond
        )}
      </Section>

      <Section title="Result">
        <p className={labelClass}>Clock duration</p>
        <div
          className={`${outClass} text-lg font-semibold text-primary`}
          aria-live="polite"
        >
          {result ? result.primaryLabel : '—'}
        </div>
        {result ? (
          <ul className="mt-3 space-y-1.5 text-xs text-muted-foreground">
            <li>
              {result.hours} h · {result.minutes} min · {result.seconds} s
            </li>
            <li>
              {result.startLabel} → {result.endLabel}
            </li>
            <li>
              {result.overnight
                ? 'Overnight / next-day wrap applied'
                : 'Same calendar day'}
            </li>
          </ul>
        ) : null}
      </Section>
    </div>
  );
}
