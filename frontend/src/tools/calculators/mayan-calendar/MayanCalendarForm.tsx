'use client';

import {
  CORRELATIONS,
  GUIDANCE_NOTE,
  type MayanCalendarInput,
  type MayanCalendarResult,
  type MayanFieldErrors,
  type CorrelationId,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: MayanCalendarInput;
  errors: MayanFieldErrors;
  result: MayanCalendarResult | null;
  onChange: (next: MayanCalendarInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function ResultBlock({
  title,
  primary,
  secondary,
}: {
  title: string;
  primary: string;
  secondary?: string;
}) {
  return (
    <div className={outClass}>
      <p className="text-xs text-muted-foreground">{title}</p>
      <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
        {primary}
      </p>
      {secondary ? (
        <p className="mt-1 text-xs text-muted-foreground">{secondary}</p>
      ) : null}
    </div>
  );
}

export function MayanCalendarForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div>
        <label className={labelClass} htmlFor="mayan-gregorian">
          Gregorian date
        </label>
        <input
          id="mayan-gregorian"
          type="date"
          min="0001-01-01"
          max="9999-12-31"
          className={inputClass}
          value={input.gregorianDate}
          onChange={(e) =>
            onChange({ ...input, gregorianDate: e.target.value })
          }
          aria-invalid={Boolean(errors.gregorianDate)}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Proleptic Gregorian calendar (years 1–9999). Leap years validated.
        </p>
        <FieldError message={errors.gregorianDate} />
      </div>

      <div>
        <label className={labelClass} htmlFor="mayan-corr">
          Correlation constant
        </label>
        <select
          id="mayan-corr"
          className={selectClass}
          value={input.correlationId}
          onChange={(e) =>
            onChange({
              ...input,
              correlationId: e.target.value as CorrelationId,
            })
          }
          aria-invalid={Boolean(errors.correlationId)}
        >
          {CORRELATIONS.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">
          {CORRELATIONS.find((c) => c.id === input.correlationId)?.note}
        </p>
        <FieldError message={errors.correlationId} />
      </div>

      {result ? (
        <div className="space-y-3" aria-live="polite">
          <ResultBlock
            title="Mayan Long Count"
            primary={result.longCount.notation}
            secondary={`Baktun ${result.longCount.baktun} · Katun ${result.longCount.katun} · Tun ${result.longCount.tun} · Uinal ${result.longCount.uinal} · Kin ${result.longCount.kin}`}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <ResultBlock
              title="Tzolk'in (sacred)"
              primary={result.tzolkin.label}
              secondary={`Cycle day ${result.tzolkin.cycleDay} of 260`}
            />
            <ResultBlock
              title="Haab' (solar)"
              primary={result.haab.label}
              secondary={`Year day ${result.haab.yearDay} of 365`}
            />
          </div>
          <ResultBlock
            title="Calendar Round"
            primary={result.calendarRound}
            secondary={`Position ${result.calendarRoundPosition} of 18,980 days (~52 Haab' years)`}
          />
          <div className="rounded-xl border border-border bg-muted/20 px-4 py-3 text-sm">
            <p className="text-xs font-medium text-accent">Conversion details</p>
            <dl className="mt-2 space-y-1.5 text-xs text-muted-foreground">
              <div className="flex justify-between gap-3">
                <dt>Gregorian</dt>
                <dd className="tabular-nums text-accent">
                  {result.gregorianLabel}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Julian Day Number</dt>
                <dd className="tabular-nums text-accent">
                  {result.julianDayNumber.toLocaleString('en-US')}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Correlation</dt>
                <dd className="tabular-nums text-accent">
                  {result.correlationConstant}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt>Long Count days</dt>
                <dd className="tabular-nums text-accent">
                  {result.longCountDays.toLocaleString('en-US')}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      ) : (
        <div className={outClass}>
          <p className="text-sm text-muted-foreground">
            Enter a valid Gregorian date to convert.
          </p>
        </div>
      )}
    </div>
  );
}
