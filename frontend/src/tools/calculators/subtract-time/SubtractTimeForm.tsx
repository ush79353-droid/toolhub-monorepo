'use client';

import type {
  SubtractTimeFieldErrors,
  SubtractTimeInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';

interface Props {
  input: SubtractTimeInput;
  errors: SubtractTimeFieldErrors;
  onChange: (next: SubtractTimeInput) => void;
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
  title,
  hoursId,
  minutesId,
  secondsId,
  hours,
  minutes,
  seconds,
  hoursError,
  minutesError,
  secondsError,
  onHours,
  onMinutes,
  onSeconds,
}: {
  title: string;
  hoursId: string;
  minutesId: string;
  secondsId: string;
  hours: string;
  minutes: string;
  seconds: string;
  hoursError?: string;
  minutesError?: string;
  secondsError?: string;
  onHours: (v: string) => void;
  onMinutes: (v: string) => void;
  onSeconds: (v: string) => void;
}) {
  return (
    <div className={sectionClass}>
      <p className="mb-3 text-sm font-semibold text-accent">{title}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor={hoursId}>
            Hours
          </label>
          <div className="relative">
            <input
              id={hoursId}
              type="text"
              inputMode="numeric"
              className={`${inputClass} pr-12`}
              value={hours}
              placeholder="0"
              onChange={(e) => onHours(e.target.value)}
              aria-invalid={Boolean(hoursError)}
            />
            <span className={suffixClass}>hrs</span>
          </div>
          <FieldError message={hoursError} />
        </div>
        <div>
          <label className={labelClass} htmlFor={minutesId}>
            Minutes
          </label>
          <div className="relative">
            <input
              id={minutesId}
              type="text"
              inputMode="numeric"
              className={`${inputClass} pr-12`}
              value={minutes}
              placeholder="0"
              onChange={(e) => onMinutes(e.target.value)}
              aria-invalid={Boolean(minutesError)}
            />
            <span className={suffixClass}>min</span>
          </div>
          <FieldError message={minutesError} />
        </div>
        <div>
          <label className={labelClass} htmlFor={secondsId}>
            Seconds
          </label>
          <div className="relative">
            <input
              id={secondsId}
              type="text"
              inputMode="numeric"
              className={`${inputClass} pr-12`}
              value={seconds}
              placeholder="0"
              onChange={(e) => onSeconds(e.target.value)}
              aria-invalid={Boolean(secondsError)}
            />
            <span className={suffixClass}>sec</span>
          </div>
          <FieldError message={secondsError} />
        </div>
      </div>
    </div>
  );
}

export function SubtractTimeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<SubtractTimeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Subtract one time duration from another to calculate the exact
        difference in hours, minutes, and seconds. Durations may exceed 24
        hours; negative results mean Time 2 is longer.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <HmsRow
        title="Time 1"
        hoursId="sub-t1-h"
        minutesId="sub-t1-m"
        secondsId="sub-t1-s"
        hours={input.t1Hours}
        minutes={input.t1Minutes}
        seconds={input.t1Seconds}
        hoursError={errors.t1Hours}
        minutesError={errors.t1Minutes}
        secondsError={errors.t1Seconds}
        onHours={(v) => set({ t1Hours: v })}
        onMinutes={(v) => set({ t1Minutes: v })}
        onSeconds={(v) => set({ t1Seconds: v })}
      />

      <HmsRow
        title="Time 2"
        hoursId="sub-t2-h"
        minutesId="sub-t2-m"
        secondsId="sub-t2-s"
        hours={input.t2Hours}
        minutes={input.t2Minutes}
        seconds={input.t2Seconds}
        hoursError={errors.t2Hours}
        minutesError={errors.t2Minutes}
        secondsError={errors.t2Seconds}
        onHours={(v) => set({ t2Hours: v })}
        onMinutes={(v) => set({ t2Minutes: v })}
        onSeconds={(v) => set({ t2Seconds: v })}
      />
    </div>
  );
}
