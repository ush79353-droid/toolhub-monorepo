'use client';

import { LOCATION_OPTIONS } from './calculation';
import type {
  EventRiskCoronavirusFieldErrors,
  EventRiskCoronavirusInput,
  EventRiskCoronavirusResult,
  LocationId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: EventRiskCoronavirusInput;
  errors: EventRiskCoronavirusFieldErrors;
  result: EventRiskCoronavirusResult | null;
  onChange: (input: EventRiskCoronavirusInput) => void;
}

function formatExpected(n: number): string {
  if (Number.isInteger(n)) return String(n);
  const s = n.toFixed(4).replace(/\.?0+$/, '');
  return s;
}

export function EventRiskCoronavirusForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<EventRiskCoronavirusInput>) =>
    onChange({ ...input, ...patch });

  const infectedDisplay =
    result?.status === 'ok' && result.expectedInfected !== null
      ? formatExpected(result.expectedInfected)
      : '';

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Historical aggregate illustration. Live regional COVID prevalence feeds
        are retired. Expected infected = attendance × prevalence — not a
        transmission forecast.
      </p>

      <section className={sectionClass} aria-label="Planning an event">
        <p className="text-sm font-semibold text-accent">
          Planning an event? Going back to school?
        </p>
        <p className="text-sm text-foreground/90">
          Check how COVID-19 prevalence may appear among attendees
        </p>
        <div>
          <label className={labelClass} htmlFor="erc-location">
            Location
          </label>
          <select
            id="erc-location"
            className={selectClass}
            value={input.locationId}
            onChange={(e) =>
              set({ locationId: e.target.value as LocationId })
            }
          >
            {LOCATION_OPTIONS.map((o) => (
              <option key={o.id || 'select'} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
          {errors.locationId ? (
            <p className="mt-1 text-xs text-destructive">{errors.locationId}</p>
          ) : null}
        </div>
        {input.locationId === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="erc-prev">
              Custom prevalence
            </label>
            <div className="relative">
              <input
                id="erc-prev"
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                className={inputClass}
                value={input.customPrevalencePercentRaw}
                onChange={(e) =>
                  set({ customPrevalencePercentRaw: e.target.value })
                }
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                %
              </span>
            </div>
            {errors.customPrevalencePercentRaw ? (
              <p className="mt-1 text-xs text-destructive">
                {errors.customPrevalencePercentRaw}
              </p>
            ) : null}
          </div>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Event info">
        <div>
          <label className={labelClass} htmlFor="erc-size">
            Event size
          </label>
          <div className="relative">
            <input
              id="erc-size"
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              className={inputClass}
              value={input.eventSizeRaw}
              onChange={(e) => set({ eventSizeRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              people
            </span>
          </div>
          {errors.eventSizeRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.eventSizeRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="erc-infected">
            Infected attendees
          </label>
          <div
            id="erc-infected"
            className={resultBox}
            aria-live="polite"
            aria-readonly="true"
          >
            {infectedDisplay}
          </div>
          {result?.status === 'unavailable' && result.unavailableReason ? (
            <p className="mt-2 text-xs leading-relaxed text-amber-900">
              {result.unavailableReason}
            </p>
          ) : null}
          {result?.status === 'ok' && result.assumptions ? (
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {result.assumptions}
            </p>
          ) : null}
        </div>
      </section>
    </form>
  );
}
