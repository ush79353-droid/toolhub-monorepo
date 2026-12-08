'use client';

import * as React from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { parseDateTime } from './calculation';
import type {
  Disambiguation,
  HourCycle,
  TimeZoneFieldErrors,
  TimeZoneInput,
} from './types';
import { filterTimeZones } from './zones';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass = inputClass;

interface Props {
  input: TimeZoneInput;
  errors: TimeZoneFieldErrors;
  showDisambiguation: boolean;
  onChange: (next: TimeZoneInput) => void;
  onCalculate: () => void;
  onSwap: () => void;
  onClear: () => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ZonePicker({
  id,
  label,
  zone,
  search,
  instant,
  error,
  onZone,
  onSearch,
}: {
  id: string;
  label: string;
  zone: string;
  search: string;
  instant: Date | null;
  error?: string;
  onZone: (iana: string) => void;
  onSearch: (q: string) => void;
}) {
  const options = React.useMemo(
    () => filterTimeZones(search, instant).slice(0, 200),
    [search, instant],
  );

  return (
    <div>
      <label className={labelClass} htmlFor={`${id}-search`}>
        {label}
      </label>
      <input
        id={`${id}-search`}
        className={`${inputClass} mb-2`}
        value={search}
        placeholder="Search city, IANA id, or UTC offset…"
        onChange={(e) => onSearch(e.target.value)}
        aria-label={`${label} search`}
      />
      <select
        id={id}
        className={selectClass}
        value={zone}
        aria-invalid={Boolean(error)}
        onChange={(e) => onZone(e.target.value)}
      >
        {!options.some((o) => o.iana === zone) ? (
          <option value={zone}>{zone}</option>
        ) : null}
        {options.map((o) => (
          <option key={o.iana} value={o.iana}>
            {o.label}
          </option>
        ))}
      </select>
      <FieldError message={error} />
    </div>
  );
}

export function TimeZoneForm({
  input,
  errors,
  showDisambiguation,
  onChange,
  onCalculate,
  onSwap,
  onClear,
}: Props) {
  const set = (patch: Partial<TimeZoneInput>) =>
    onChange({ ...input, ...patch });

  const instant = React.useMemo(() => {
    const clock = parseDateTime(input.date, input.time);
    if (!clock) return null;
    return new Date(Date.UTC(clock.year, clock.month - 1, clock.day, 12));
  }, [input.date, input.time]);

  return (
    <div className="space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5">
      <div className="rounded-lg border border-sky-200/80 bg-sky-50/90 px-3.5 py-2.5 text-xs leading-relaxed text-sky-950/90">
        Modify the values and click the Calculate button to use
      </div>

      {errors.form ? <FieldError message={errors.form} /> : null}
      {errors.nonexistent ? <FieldError message={errors.nonexistent} /> : null}

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="tz-date">
            Date
          </label>
          <input
            id="tz-date"
            type="date"
            className={inputClass}
            value={input.date}
            onChange={(e) => set({ date: e.target.value })}
            aria-invalid={Boolean(errors.date)}
          />
          <FieldError message={errors.date} />
        </div>
        <div>
          <label className={labelClass} htmlFor="tz-time">
            Time
          </label>
          <div className="flex gap-2">
            <input
              id="tz-time"
              type="time"
              className={inputClass}
              value={input.time}
              onChange={(e) => set({ time: e.target.value })}
              aria-invalid={Boolean(errors.time)}
            />
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.hourCycle}
              aria-label="Hour cycle"
              onChange={(e) =>
                set({ hourCycle: e.target.value as HourCycle })
              }
            >
              <option value="h12">12h</option>
              <option value="h23">24h</option>
            </select>
          </div>
          <FieldError message={errors.time} />
        </div>
      </div>

      <ZonePicker
        id="tz-from"
        label="From"
        zone={input.fromZone}
        search={input.fromSearch}
        instant={instant}
        error={errors.fromZone}
        onZone={(fromZone) => set({ fromZone })}
        onSearch={(fromSearch) => set({ fromSearch })}
      />

      <div className="flex justify-center">
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="h-11 w-11"
          aria-label="Swap time zones"
          onClick={onSwap}
        >
          <ArrowLeftRight className="h-4 w-4" />
        </Button>
      </div>

      <ZonePicker
        id="tz-to"
        label="To"
        zone={input.toZone}
        search={input.toSearch}
        instant={instant}
        error={errors.toZone}
        onZone={(toZone) => set({ toZone })}
        onSearch={(toSearch) => set({ toSearch })}
      />

      {showDisambiguation ? (
        <fieldset className="space-y-2">
          <legend className={labelClass}>Ambiguous time (DST fall-back)</legend>
          {errors.ambiguous ? (
            <FieldError message={errors.ambiguous} />
          ) : (
            <p className="text-xs text-muted-foreground">
              This local time occurs twice. Choose Earlier or Later, then
              Calculate.
            </p>
          )}
          <div className="flex gap-4 text-sm text-accent">
            {(['earlier', 'later'] as Disambiguation[]).map((choice) => (
              <label key={choice} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="tz-disambiguation"
                  checked={input.disambiguation === choice}
                  onChange={() => set({ disambiguation: choice })}
                />
                {choice === 'earlier' ? 'Earlier' : 'Later'}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          className="bg-emerald-600 text-white hover:bg-emerald-700"
          onClick={onCalculate}
        >
          Calculate
        </Button>
        <Button type="button" variant="outline" onClick={onClear}>
          Clear
        </Button>
      </div>
    </div>
  );
}
