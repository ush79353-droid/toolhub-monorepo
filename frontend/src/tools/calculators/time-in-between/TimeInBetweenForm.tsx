'use client';

import type { ReactNode } from 'react';
import { ChevronDown, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { convertInputFormat } from './calculation';
import type {
  AmPm,
  ClockFieldErrors,
  ClockFormInput,
  ClockFormat,
  ClockResult,
  DurationFieldErrors,
  DurationFormInput,
  DurationResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 pr-12 text-sm font-medium tabular-nums text-accent';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function CollapsibleCard({
  title,
  menu,
  children,
  defaultOpen = true,
}: {
  title: string;
  menu?: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details
      open={defaultOpen}
      className="group rounded-xl border border-border bg-white shadow-sm"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 [&::-webkit-details-marker]:hidden">
        <span className="text-[13px] font-semibold text-accent">{title}</span>
        <span className="flex items-center gap-1 text-muted-foreground">
          {menu}
          <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
        </span>
      </summary>
      <div className="space-y-4 border-t border-border px-4 py-4">{children}</div>
    </details>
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
  readOnly = false,
  errors,
}: {
  idPrefix: string;
  hours: string;
  minutes: string;
  seconds: string;
  onHours?: (v: string) => void;
  onMinutes?: (v: string) => void;
  onSeconds?: (v: string) => void;
  readOnly?: boolean;
  errors?: { h?: string; m?: string; s?: string };
}) {
  const cls = readOnly ? outputClass : `${inputClass} pr-12`;
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {(
        [
          ['h', 'Hours', hours, onHours, errors?.h, 'hrs'],
          ['m', 'Minutes', minutes, onMinutes, errors?.m, 'min'],
          ['s', 'Seconds', seconds, onSeconds, errors?.s, 'sec'],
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
              onChange={onChange ? (e) => onChange(e.target.value) : undefined}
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

function AmPmRadios({
  name,
  value,
  onChange,
}: {
  name: string;
  value: AmPm;
  onChange: (v: AmPm) => void;
}) {
  return (
    <fieldset className="flex gap-4 text-sm text-accent">
      <legend className="sr-only">AM or PM</legend>
      {(['AM', 'PM'] as AmPm[]).map((p) => (
        <label key={p} className="flex items-center gap-1.5">
          <input
            type="radio"
            name={name}
            checked={value === p}
            onChange={() => onChange(p)}
          />
          {p}
        </label>
      ))}
    </fieldset>
  );
}

function CardMenu({
  onReset,
  onClear,
  onCopy,
  canCopy,
}: {
  onReset: () => void;
  onClear: () => void;
  onCopy: () => void;
  canCopy: boolean;
}) {
  return (
    <details className="relative" onClick={(e) => e.stopPropagation()}>
      <summary className="flex h-8 w-8 cursor-pointer list-none items-center justify-center rounded-md hover:bg-muted [&::-webkit-details-marker]:hidden">
        <MoreHorizontal className="h-4 w-4" aria-label="Calculator options" />
      </summary>
      <div className="absolute right-0 z-10 mt-1 w-40 rounded-lg border border-border bg-white py-1 text-sm shadow-md">
        <button
          type="button"
          className="block w-full px-3 py-1.5 text-left hover:bg-muted/50"
          onClick={onReset}
        >
          Reset
        </button>
        <button
          type="button"
          className="block w-full px-3 py-1.5 text-left hover:bg-muted/50"
          onClick={onClear}
        >
          Clear inputs
        </button>
        <button
          type="button"
          className="block w-full px-3 py-1.5 text-left hover:bg-muted/50 disabled:opacity-40"
          disabled={!canCopy}
          onClick={onCopy}
        >
          Copy result
        </button>
      </div>
    </details>
  );
}

interface Props {
  durationInput: DurationFormInput;
  durationErrors: DurationFieldErrors;
  durationResult: DurationResult | null;
  clockInput: ClockFormInput;
  clockErrors: ClockFieldErrors;
  clockResult: ClockResult | null;
  onDurationChange: (next: DurationFormInput) => void;
  onClockChange: (next: ClockFormInput) => void;
  onDurationCalculate: () => void;
  onClockCalculate: () => void;
  onDurationReset: () => void;
  onDurationClear: () => void;
  onClockReset: () => void;
  onClockClear: () => void;
  onCopyDuration: () => void;
  onCopyClock: () => void;
}

export function TimeInBetweenForm({
  durationInput,
  durationErrors,
  durationResult,
  clockInput,
  clockErrors,
  clockResult,
  onDurationChange,
  onClockChange,
  onDurationCalculate,
  onClockCalculate,
  onDurationReset,
  onDurationClear,
  onClockReset,
  onClockClear,
  onCopyDuration,
  onCopyClock,
}: Props) {
  const setD = (patch: Partial<DurationFormInput>) =>
    onDurationChange({ ...durationInput, ...patch });
  const setC = (patch: Partial<ClockFormInput>) =>
    onClockChange({ ...clockInput, ...patch });
  const is12 = clockInput.format === '12-hour';

  return (
    <div className="space-y-5">
      <CollapsibleCard
        title="Elapsed Time Duration Calculator"
        menu={
          <CardMenu
            onReset={onDurationReset}
            onClear={onDurationClear}
            onCopy={onCopyDuration}
            canCopy={Boolean(durationResult)}
          />
        }
      >
        <div>
          <p className={labelClass}>Start time</p>
          <HmsRow
            idPrefix="tib-d-start"
            hours={durationInput.startHours}
            minutes={durationInput.startMinutes}
            seconds={durationInput.startSeconds}
            onHours={(v) => setD({ startHours: v })}
            onMinutes={(v) => setD({ startMinutes: v })}
            onSeconds={(v) => setD({ startSeconds: v })}
            errors={{
              h: durationErrors.startHours,
              m: durationErrors.startMinutes,
              s: durationErrors.startSeconds,
            }}
          />
        </div>
        <div>
          <p className={labelClass}>End time</p>
          <HmsRow
            idPrefix="tib-d-end"
            hours={durationInput.endHours}
            minutes={durationInput.endMinutes}
            seconds={durationInput.endSeconds}
            onHours={(v) => setD({ endHours: v })}
            onMinutes={(v) => setD({ endMinutes: v })}
            onSeconds={(v) => setD({ endSeconds: v })}
            errors={{
              h: durationErrors.endHours,
              m: durationErrors.endMinutes,
              s: durationErrors.endSeconds,
            }}
          />
        </div>
        <FieldError message={durationErrors.form} />
        <Button
          type="button"
          className="bg-emerald-600 text-white hover:bg-emerald-700"
          onClick={onDurationCalculate}
        >
          Calculate
        </Button>
        <div>
          <p className={labelClass}>Duration</p>
          <HmsRow
            idPrefix="tib-d-out"
            hours={durationResult ? String(durationResult.hours) : ''}
            minutes={durationResult ? String(durationResult.minutes) : ''}
            seconds={durationResult ? String(durationResult.seconds) : ''}
            readOnly
          />
          {durationResult ? (
            <p className="mt-2 text-sm text-accent">
              {durationResult.primaryLabel}{' '}
              <span className="font-mono text-muted-foreground">
                ({durationResult.formatted})
              </span>
            </p>
          ) : null}
        </div>
      </CollapsibleCard>

      <CollapsibleCard
        title="Clock Time Duration Calculator"
        menu={
          <CardMenu
            onReset={onClockReset}
            onClear={onClockClear}
            onCopy={onCopyClock}
            canCopy={Boolean(clockResult)}
          />
        }
      >
        <fieldset>
          <legend className={labelClass}>Clock format</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            {(['12-hour', '24-hour'] as ClockFormat[]).map((fmt) => (
              <label key={fmt} className="flex items-center gap-1.5">
                <input
                  type="radio"
                  name="tib-clock-format"
                  checked={clockInput.format === fmt}
                  onChange={() =>
                    onClockChange(convertInputFormat(clockInput, fmt))
                  }
                />
                {fmt === '12-hour' ? '12-hour' : '24-hour'}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="space-y-3">
          <p className={labelClass}>Start clock time</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="tib-c-sh">
                Hour
              </label>
              <input
                id="tib-c-sh"
                className={inputClass}
                inputMode="numeric"
                value={clockInput.startHour}
                onChange={(e) => setC({ startHour: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="tib-c-sm">
                Minute
              </label>
              <input
                id="tib-c-sm"
                className={inputClass}
                inputMode="numeric"
                value={clockInput.startMinute}
                onChange={(e) => setC({ startMinute: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="tib-c-ss">
                Second
              </label>
              <input
                id="tib-c-ss"
                className={inputClass}
                inputMode="numeric"
                value={clockInput.startSecond}
                onChange={(e) => setC({ startSecond: e.target.value })}
              />
            </div>
          </div>
          {is12 ? (
            <AmPmRadios
              name="tib-start-ampm"
              value={clockInput.startPeriod}
              onChange={(startPeriod) => setC({ startPeriod })}
            />
          ) : null}
        </div>

        <div className="space-y-3">
          <p className={labelClass}>End clock time</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="tib-c-eh">
                Hour
              </label>
              <input
                id="tib-c-eh"
                className={inputClass}
                inputMode="numeric"
                value={clockInput.endHour}
                onChange={(e) => setC({ endHour: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="tib-c-em">
                Minute
              </label>
              <input
                id="tib-c-em"
                className={inputClass}
                inputMode="numeric"
                value={clockInput.endMinute}
                onChange={(e) => setC({ endMinute: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="tib-c-es">
                Second
              </label>
              <input
                id="tib-c-es"
                className={inputClass}
                inputMode="numeric"
                value={clockInput.endSecond}
                onChange={(e) => setC({ endSecond: e.target.value })}
              />
            </div>
          </div>
          {is12 ? (
            <AmPmRadios
              name="tib-end-ampm"
              value={clockInput.endPeriod}
              onChange={(endPeriod) => setC({ endPeriod })}
            />
          ) : null}
        </div>

        <FieldError message={clockErrors.form} />
        <Button
          type="button"
          className="bg-emerald-600 text-white hover:bg-emerald-700"
          onClick={onClockCalculate}
        >
          Calculate
        </Button>

        <div>
          <p className={labelClass}>Clock duration</p>
          <HmsRow
            idPrefix="tib-c-out"
            hours={clockResult ? String(clockResult.hours) : ''}
            minutes={clockResult ? String(clockResult.minutes) : ''}
            seconds={clockResult ? String(clockResult.seconds) : ''}
            readOnly
          />
          {clockResult ? (
            <p className="mt-2 text-sm text-accent">
              {clockResult.primaryLabel}{' '}
              <span className="font-mono text-muted-foreground">
                ({clockResult.formatted})
              </span>
              {clockResult.overnight ? (
                <span className="ml-2 text-xs text-muted-foreground">
                  · overnight
                </span>
              ) : null}
            </p>
          ) : null}
        </div>
      </CollapsibleCard>
    </div>
  );
}
