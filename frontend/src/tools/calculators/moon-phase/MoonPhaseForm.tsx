'use client';

import type { ReactNode } from 'react';
import {
  PHASE_EVENT_OPTIONS,
  type MoonPhaseFieldErrors,
  type MoonPhaseInput,
  type PhaseEventFocus,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

interface Props {
  input: MoonPhaseInput;
  errors: MoonPhaseFieldErrors;
  onChange: (next: MoonPhaseInput) => void;
}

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

export function MoonPhaseForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<MoonPhaseInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Find the Moon&apos;s phase on any date, including illumination, lunar
        age, and the next New or Full Moon. Phase-on-date is separate from the
        next selected phase event.
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="moon-phase-date">
          Date
        </label>
        <input
          id="moon-phase-date"
          type="date"
          className={inputClass}
          value={input.date}
          min="1600-01-01"
          max="2499-12-31"
          onChange={(e) => set({ date: e.target.value })}
          aria-invalid={Boolean(errors.date)}
        />
        <FieldError message={errors.date} />
      </div>

      <label className="flex items-start gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="mt-0.5 size-4 rounded border-border"
          checked={input.displayMore}
          onChange={(e) => set({ displayMore: e.target.checked })}
        />
        <span>
          Display more information
          <span className="mt-0.5 block text-xs text-muted-foreground">
            Shows age, phase angle, previous/next New and Full Moons.
          </span>
        </span>
      </label>

      <Section
        title="Moon phase calculation settings"
        open={input.settingsOpen}
        onToggle={() => set({ settingsOpen: !input.settingsOpen })}
      >
        <fieldset className="space-y-2">
          <legend className={labelClass}>Find next phase event</legend>
          <p className="text-xs text-muted-foreground">
            Does not change the Moon&apos;s phase on the selected date — only
            which upcoming event date is highlighted.
          </p>
          {PHASE_EVENT_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                className="size-4 border-border"
                name="moon-event-focus"
                value={opt.value}
                checked={input.eventFocus === opt.value}
                onChange={() =>
                  set({ eventFocus: opt.value as PhaseEventFocus })
                }
              />
              {opt.label}
            </label>
          ))}
        </fieldset>
      </Section>
    </div>
  );
}
