'use client';

import { SolarSystemDiagram } from './SolarSystemDiagram';
import {
  GUIDANCE_NOTE,
  localTodayIso,
  type AgeOnOtherPlanetsFieldErrors,
  type AgeOnOtherPlanetsInput,
  type AgeOnOtherPlanetsResult,
  type InputMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const modeBtn =
  'h-10 flex-1 rounded-lg border text-sm font-medium transition-colors';

interface Props {
  input: AgeOnOtherPlanetsInput;
  errors: AgeOnOtherPlanetsFieldErrors;
  result: AgeOnOtherPlanetsResult | null;
  onChange: (next: AgeOnOtherPlanetsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AgeOnOtherPlanetsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AgeOnOtherPlanetsInput>) =>
    onChange({ ...input, ...patch });

  const setMode = (mode: InputMode) => {
    if (mode === input.mode) return;
    set({ mode });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <SolarSystemDiagram />

      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      <div
        className="flex gap-2"
        role="group"
        aria-label="Choose how to enter your Earth age"
      >
        <button
          type="button"
          className={`${modeBtn} ${
            input.mode === 'earth-age'
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border bg-white text-accent hover:bg-muted/40'
          }`}
          aria-pressed={input.mode === 'earth-age'}
          onClick={() => setMode('earth-age')}
        >
          Earth age
        </button>
        <button
          type="button"
          className={`${modeBtn} ${
            input.mode === 'date-of-birth'
              ? 'border-primary bg-primary/10 text-primary'
              : 'border-border bg-white text-accent hover:bg-muted/40'
          }`}
          aria-pressed={input.mode === 'date-of-birth'}
          onClick={() => setMode('date-of-birth')}
        >
          Date of birth
        </button>
      </div>

      {input.mode === 'earth-age' ? (
        <div>
          <label className={labelClass} htmlFor="aop-earth-age">
            Your age on Earth
          </label>
          <div className="flex overflow-hidden rounded-lg border border-border focus-within:ring-2 focus-within:ring-ring">
            <input
              id="aop-earth-age"
              type="text"
              inputMode="decimal"
              className="h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none"
              value={input.earthAgeYears}
              onChange={(e) => set({ earthAgeYears: e.target.value })}
              aria-invalid={Boolean(errors.earthAgeYears)}
              placeholder="e.g. 30"
            />
            <span className="flex h-11 shrink-0 items-center border-l border-border bg-muted/30 px-3 text-sm text-muted-foreground">
              years
            </span>
          </div>
          <FieldError message={errors.earthAgeYears} />
        </div>
      ) : (
        <>
          <div>
            <label className={labelClass} htmlFor="aop-dob">
              Date of birth
            </label>
            <input
              id="aop-dob"
              type="date"
              className={inputClass}
              value={input.dateOfBirth}
              onChange={(e) => set({ dateOfBirth: e.target.value })}
              aria-invalid={Boolean(errors.dateOfBirth)}
            />
            <FieldError message={errors.dateOfBirth} />
          </div>
          <div>
            <label className={labelClass} htmlFor="aop-ref">
              Reference date
            </label>
            <input
              id="aop-ref"
              type="date"
              className={inputClass}
              value={input.referenceDate}
              onChange={(e) => set({ referenceDate: e.target.value })}
              aria-invalid={Boolean(errors.referenceDate)}
            />
            <FieldError message={errors.referenceDate} />
            <button
              type="button"
              className="mt-2 text-sm font-medium text-primary underline-offset-2 hover:underline"
              onClick={() => set({ referenceDate: localTodayIso() })}
            >
              Today
            </button>
          </div>
        </>
      )}

      {result ? (
        <div className="space-y-3" aria-live="polite">
          <div className="rounded-xl border border-border bg-muted/20 px-3 py-3">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Earth age
            </p>
            <p className="mt-1 text-lg font-semibold tabular-nums text-accent">
              {result.earthAgeLabel} years
            </p>
            {result.mode === 'date-of-birth' && result.earthDaysExact != null ? (
              <p className="mt-1 text-xs text-muted-foreground">
                {result.earthDaysExact.toLocaleString('en-US')} exact calendar
                days from {result.birthDateLabel} to {result.referenceDateLabel}
              </p>
            ) : null}
            {result.mode === 'earth-age' &&
            result.earthDaysApproximate != null ? (
              <p className="mt-1 text-xs text-muted-foreground">
                ≈{' '}
                {Math.round(result.earthDaysApproximate).toLocaleString('en-US')}{' '}
                Earth days (age × 365.2425)
              </p>
            ) : null}
          </div>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full min-w-[18rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-left">
                  <th className="px-3 py-2 font-semibold text-accent">Planet</th>
                  <th className="px-3 py-2 font-semibold text-accent">
                    Your age
                  </th>
                  <th className="px-3 py-2 font-semibold text-accent">
                    One planetary year
                  </th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                {result.planets.map((row) => (
                  <tr key={row.id} className="border-b border-border last:border-0">
                    <td className="px-3 py-2 font-medium text-accent">
                      {row.name}
                    </td>
                    <td className="px-3 py-2 tabular-nums">
                      {row.ageYearsLabel} years
                    </td>
                    <td className="px-3 py-2 tabular-nums">
                      {row.orbitalPeriodLabel}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}
