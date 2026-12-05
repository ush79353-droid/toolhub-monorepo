'use client';

import type { ReactNode } from 'react';
import {
  GUIDANCE_NOTE,
  type NanoFieldErrors,
  type NanoInput,
  type NanoResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

interface Props {
  input: NanoInput;
  errors: NanoFieldErrors;
  result: NanoResult | null;
  onChange: (next: NanoInput) => void;
}

export function NanoForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<NanoInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Goal setting"
        open={input.goalOpen}
        onToggle={() => set({ goalOpen: !input.goalOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="nano-goal">
            Goal (words)
          </label>
          <input
            id="nano-goal"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.goal}
            onChange={(e) => set({ goal: e.target.value })}
            aria-invalid={Boolean(errors.goal)}
          />
          <FieldError message={errors.goal} />
        </div>
        <div>
          <label className={labelClass} htmlFor="nano-start">
            Start date
          </label>
          <input
            id="nano-start"
            type="date"
            className={inputClass}
            value={input.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
            aria-invalid={Boolean(errors.startDate)}
          />
          <FieldError message={errors.startDate} />
        </div>
        <div>
          <label className={labelClass} htmlFor="nano-end">
            End date
          </label>
          <input
            id="nano-end"
            type="date"
            className={inputClass}
            value={input.endDate}
            onChange={(e) => set({ endDate: e.target.value })}
            aria-invalid={Boolean(errors.endDate)}
          />
          <FieldError message={errors.endDate} />
        </div>
        <div>
          <p className={labelClass}>Target words per day</p>
          <div className={outClass}>
            {result
              ? `${result.targetWordsPerDayDisplay.toLocaleString('en-US')} words`
              : '—'}
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Goal ÷ inclusive writing days (displayed whole words rounded up).
          </p>
        </div>
      </Section>

      <Section
        title="Progress until now"
        open={input.progressOpen}
        onToggle={() => set({ progressOpen: !input.progressOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="nano-today">
            Today in…
          </label>
          <input
            id="nano-today"
            type="date"
            className={inputClass}
            value={input.todayDate}
            onChange={(e) => set({ todayDate: e.target.value })}
            aria-invalid={Boolean(errors.todayDate)}
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Last day whose progress is recorded (included in elapsed days).
          </p>
          <FieldError message={errors.todayDate} />
        </div>
        <div>
          <label className={labelClass} htmlFor="nano-current">
            Current word count
          </label>
          <input
            id="nano-current"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.currentWords}
            onChange={(e) => set({ currentWords: e.target.value })}
            aria-invalid={Boolean(errors.currentWords)}
          />
          <FieldError message={errors.currentWords} />
        </div>
        <div className={`${outClass} space-y-1.5`}>
          <p>
            You&apos;ve done…{' '}
            <strong>
              {result ? `${result.progressPercent.toFixed(1)}%` : '—'}
            </strong>
          </p>
          <p>
            Your average per day:{' '}
            <strong>
              {result?.averagePerDay != null
                ? `${result.averagePerDay.toLocaleString('en-US', {
                    maximumFractionDigits: 1,
                  })} words`
                : '—'}
            </strong>
          </p>
          <p>
            At this rate, you&apos;ll finish on…{' '}
            <strong>{result?.projectedFinishLabel ?? '—'}</strong>
          </p>
        </div>
      </Section>

      <Section
        title="Are you on track?"
        open={input.trackOpen}
        onToggle={() => set({ trackOpen: !input.trackOpen })}
      >
        <div className={`${outClass} space-y-1.5`}>
          <p>
            Days left: <strong>{result?.daysLeft ?? '—'}</strong>
          </p>
          <p>
            Words left:{' '}
            <strong>
              {result
                ? result.wordsLeft.toLocaleString('en-US')
                : '—'}
            </strong>
          </p>
          <p>
            Words per day to reach goal:{' '}
            <strong>
              {result?.requiredDailyWordsDisplay != null
                ? result.requiredDailyWordsDisplay.toLocaleString('en-US')
                : result?.status === 'deadline-passed'
                  ? 'Deadline passed'
                  : '—'}
            </strong>
          </p>
          <p>
            Status: <strong>{result?.statusLabel ?? '—'}</strong>
          </p>
          {result ? (
            <p className="text-xs text-muted-foreground">
              Expected by now ≈{' '}
              {Math.round(result.expectedWords).toLocaleString('en-US')} words
              (goal × elapsed ÷ total days).
            </p>
          ) : null}
        </div>
      </Section>

      <Section
        title="How much time you need to finish?"
        open={input.timeOpen}
        onToggle={() => set({ timeOpen: !input.timeOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="nano-wpm">
            Words per minute
          </label>
          <input
            id="nano-wpm"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.wordsPerMinute}
            onChange={(e) => set({ wordsPerMinute: e.target.value })}
            aria-invalid={Boolean(errors.wordsPerMinute)}
          />
          <FieldError message={errors.wordsPerMinute} />
        </div>
        <div className={`${outClass} space-y-1.5`}>
          <p>
            Hours until you reach goal:{' '}
            <strong>{result?.hoursRemainingLabel ?? '—'}</strong>
          </p>
          <p>
            Every day, you need to dedicate…{' '}
            <strong>{result?.dailyHoursLabel ?? '—'}</strong>
          </p>
          <p>
            Total writing time (full goal):{' '}
            <strong>{result?.totalWritingHoursLabel ?? '—'}</strong>
          </p>
        </div>
      </Section>
    </div>
  );
}
