'use client';

import {
  GUIDANCE_NOTE,
  type DisplayMode,
  type PeriodBreakdown,
  type UpFieldErrors,
  type UptimeInput,
  type UptimeResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: UptimeInput;
  errors: UpFieldErrors;
  result: UptimeResult | null;
  onChange: (next: UptimeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function formatSecondsField(seconds: number): string {
  if (!Number.isFinite(seconds)) return '0';
  if (seconds === 0) return '0';
  if (Number.isInteger(seconds)) return String(seconds);
  return String(Number(seconds.toFixed(seconds < 10 ? 2 : 1)));
}

function PeriodBlock({
  title,
  period,
  style,
}: {
  title: string;
  period: PeriodBreakdown;
  style: 'daily' | 'long';
}) {
  if (style === 'daily') {
    return (
      <div className={sectionClass}>
        <p className={labelClass}>{title}</p>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <span className="text-xs text-muted-foreground">Hours</span>
            <input
              className={resultInputClass}
              value={String(period.hours)}
              readOnly
              disabled
              aria-label={`${title} hours`}
            />
          </div>
          <div>
            <span className="text-xs text-muted-foreground">Minutes</span>
            <input
              className={resultInputClass}
              value={String(period.minutes)}
              readOnly
              disabled
              aria-label={`${title} minutes`}
            />
          </div>
          <div>
            <span className="text-xs text-muted-foreground">Seconds</span>
            <input
              className={resultInputClass}
              value={formatSecondsField(period.seconds)}
              readOnly
              disabled
              aria-label={`${title} seconds`}
            />
          </div>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          {period.displayCombined}
        </p>
      </div>
    );
  }

  return (
    <div className={sectionClass}>
      <p className={labelClass}>{title}</p>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <span className="text-xs text-muted-foreground">Days</span>
          <input
            className={resultInputClass}
            value={String(period.days)}
            readOnly
            disabled
            aria-label={`${title} days`}
          />
        </div>
        <div>
          <span className="text-xs text-muted-foreground">Hours</span>
          <input
            className={resultInputClass}
            value={String(period.hours)}
            readOnly
            disabled
            aria-label={`${title} hours`}
          />
        </div>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        {period.displayCombined}
      </p>
    </div>
  );
}

export function UptimeForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<UptimeInput>) =>
    onChange({ ...input, ...partial });

  const modeLabel = input.displayMode === 'uptime' ? 'uptime' : 'downtime';

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="up-pct">
          Uptime
        </label>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2">
          <input
            id="up-pct"
            className={inputClass}
            value={input.uptimePercent}
            onChange={(e) => patch({ uptimePercent: e.target.value })}
            inputMode="decimal"
            placeholder="99.9"
            aria-describedby="up-pct-hint"
          />
          <span className="text-sm font-medium text-muted-foreground">%</span>
        </div>
        <p id="up-pct-hint" className="mt-1 text-xs text-muted-foreground">
          Availability from 0% to 100%.
        </p>
        <FieldError message={errors.uptimePercent} />
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Display</p>
        <div className="flex flex-wrap gap-4" role="radiogroup" aria-label="Display mode">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="up-display"
              checked={input.displayMode === 'downtime'}
              onChange={() => patch({ displayMode: 'downtime' as DisplayMode })}
            />
            Downtime
          </label>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name="up-display"
              checked={input.displayMode === 'uptime'}
              onChange={() => patch({ displayMode: 'uptime' as DisplayMode })}
            />
            Uptime
          </label>
        </div>
      </div>

      {result ? (
        <div className={outClass}>
          <p className="mb-1 text-[13px] font-semibold text-accent">
            Your {modeLabel} periods
          </p>
          <p className="mb-3 text-xs text-muted-foreground">
            Uptime {result.uptimePercent}% · Downtime{' '}
            {Number(result.downtimePercent.toPrecision(12))}%
          </p>
          <div className="space-y-3">
            <PeriodBlock title="Daily" period={result.daily} style="daily" />
            <PeriodBlock title="Weekly" period={result.weekly} style="long" />
            <PeriodBlock title="Monthly" period={result.monthly} style="long" />
            <PeriodBlock title="Yearly" period={result.yearly} style="long" />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Month uses 30 days · Year uses 365 days (leap years have 366).
          </p>
        </div>
      ) : null}
    </div>
  );
}
