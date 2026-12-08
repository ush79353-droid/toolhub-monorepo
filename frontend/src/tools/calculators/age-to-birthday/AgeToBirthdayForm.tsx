'use client';

import type {
  AgeToBirthdayFieldErrors,
  AgeToBirthdayInput,
  CalcMode,
} from './types';
import { MODE_LABEL } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'h-11 min-w-0 flex-1 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring sm:px-3';

interface Props {
  input: AgeToBirthdayInput;
  errors: AgeToBirthdayFieldErrors;
  onChange: (next: AgeToBirthdayInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AgeToBirthdayForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<AgeToBirthdayInput>) =>
    onChange({ ...input, ...patch });

  const setMode = (mode: CalcMode) => {
    onChange({
      ...input,
      mode,
      countHoursMinutes:
        mode === 'birthdayToAge' ? input.countHoursMinutes : false,
    });
  };

  return (
    <div className="space-y-4">
      <div
        className="grid grid-cols-2 gap-2 rounded-lg border border-border bg-muted/30 p-1"
        role="tablist"
        aria-label="Calculation direction"
      >
        {(['ageToBirthday', 'birthdayToAge'] as const).map((mode) => {
          const active = input.mode === mode;
          return (
            <button
              key={mode}
              type="button"
              role="tab"
              aria-selected={active}
              className={`h-10 rounded-md text-sm font-medium transition-colors ${
                active
                  ? 'bg-white text-accent shadow-sm'
                  : 'text-muted-foreground hover:text-accent'
              }`}
              onClick={() => setMode(mode)}
            >
              {MODE_LABEL[mode]}
            </button>
          );
        })}
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}

      {input.mode === 'ageToBirthday' ? (
        <div>
          <span className={labelClass}>Age</span>
          <div className="flex gap-2">
            <div className="min-w-0 flex-1">
              <label className="sr-only" htmlFor="atb-years">
                Years
              </label>
              <input
                id="atb-years"
                type="number"
                min={0}
                inputMode="numeric"
                placeholder="25"
                className={unitClass}
                value={input.years}
                onChange={(e) => set({ years: e.target.value })}
                aria-invalid={Boolean(errors.years)}
              />
              <p className="mt-1 text-center text-[11px] text-muted-foreground">
                yrs
              </p>
              <FieldError message={errors.years} />
            </div>
            <div className="min-w-0 flex-1">
              <label className="sr-only" htmlFor="atb-months">
                Months
              </label>
              <input
                id="atb-months"
                type="number"
                min={0}
                inputMode="numeric"
                placeholder="6"
                className={unitClass}
                value={input.months}
                onChange={(e) => set({ months: e.target.value })}
                aria-invalid={Boolean(errors.months)}
              />
              <p className="mt-1 text-center text-[11px] text-muted-foreground">
                mos
              </p>
              <FieldError message={errors.months} />
            </div>
            <div className="min-w-0 flex-1">
              <label className="sr-only" htmlFor="atb-days">
                Days
              </label>
              <input
                id="atb-days"
                type="number"
                min={0}
                inputMode="numeric"
                placeholder="15"
                className={unitClass}
                value={input.days}
                onChange={(e) => set({ days: e.target.value })}
                aria-invalid={Boolean(errors.days)}
              />
              <p className="mt-1 text-center text-[11px] text-muted-foreground">
                days
              </p>
              <FieldError message={errors.days} />
            </div>
          </div>
        </div>
      ) : (
        <div>
          <label className={labelClass} htmlFor="atb-dob">
            Date of birth
          </label>
          <input
            id="atb-dob"
            type="date"
            className={inputClass}
            value={input.dateOfBirth}
            onChange={(e) => set({ dateOfBirth: e.target.value })}
            aria-invalid={Boolean(errors.dateOfBirth)}
          />
          <FieldError message={errors.dateOfBirth} />
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="atb-ref">
          On…
        </label>
        <input
          id="atb-ref"
          type="date"
          className={inputClass}
          value={input.referenceDate}
          onChange={(e) => set({ referenceDate: e.target.value })}
          aria-invalid={Boolean(errors.referenceDate)}
        />
        <FieldError message={errors.referenceDate} />
      </div>

      {input.mode === 'birthdayToAge' ? (
        <>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="size-4 rounded border-border"
              checked={input.countHoursMinutes}
              onChange={(e) =>
                set({
                  countHoursMinutes: e.target.checked,
                  birthTime: e.target.checked
                    ? input.birthTime || '00:00'
                    : input.birthTime,
                  referenceTime: e.target.checked
                    ? input.referenceTime || '12:00'
                    : input.referenceTime,
                })
              }
            />
            Count hours and minutes
          </label>

          {input.countHoursMinutes ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="atb-birth-time">
                  Time of birth
                </label>
                <input
                  id="atb-birth-time"
                  type="time"
                  className={inputClass}
                  value={input.birthTime}
                  onChange={(e) => set({ birthTime: e.target.value })}
                  aria-invalid={Boolean(errors.birthTime)}
                />
                <FieldError message={errors.birthTime} />
              </div>
              <div>
                <label className={labelClass} htmlFor="atb-ref-time">
                  Reference time
                </label>
                <input
                  id="atb-ref-time"
                  type="time"
                  className={inputClass}
                  value={input.referenceTime}
                  onChange={(e) => set({ referenceTime: e.target.value })}
                  aria-invalid={Boolean(errors.referenceTime)}
                />
                <FieldError message={errors.referenceTime} />
              </div>
            </div>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
