'use client';

import type { ReactNode } from 'react';
import {
  convertTemperature,
  convertWindSpeed,
  formatNumber,
  getWindSpeedPreset,
} from './calculation';
import {
  GUIDANCE_NOTE,
  TEMP_UNITS,
  WIND_PRESETS,
  WIND_UNITS,
  type TempUnit,
  type WindChillFieldErrors,
  type WindChillInput,
  type WindChillResult,
  type WindPreset,
  type WindUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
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
    <div className="rounded-xl border border-border bg-muted/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-semibold text-accent"
        aria-expanded={open}
      >
        <span>{title}</span>
        <span className="text-muted-foreground" aria-hidden>
          {open ? '−' : '+'}
        </span>
      </button>
      {open ? (
        <div className="space-y-3 border-t border-border px-3 py-3">
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface Props {
  input: WindChillInput;
  errors: WindChillFieldErrors;
  result: WindChillResult | null;
  sectionOpen: {
    temperature: boolean;
    wind: boolean;
    result: boolean;
  };
  onChange: (next: WindChillInput) => void;
  onSectionToggle: (key: 'temperature' | 'wind' | 'result') => void;
}

export function WindChillForm({
  input,
  errors,
  result,
  sectionOpen,
  onChange,
  onSectionToggle,
}: Props) {
  const set = (patch: Partial<WindChillInput>) =>
    onChange({ ...input, ...patch });

  const changeTempUnit = (next: TempUnit) => {
    if (next === input.tempUnit) return;
    const n = Number(input.temperature.trim().replace(/,/g, ''));
    if (Number.isFinite(n) && input.temperature.trim() !== '') {
      const converted = convertTemperature(n, input.tempUnit, next);
      set({
        tempUnit: next,
        temperature: String(Number(converted.toFixed(2))),
      });
      return;
    }
    set({ tempUnit: next });
  };

  const changeWindUnit = (next: WindUnit) => {
    if (next === input.windUnit) return;
    if (input.windPreset === 'custom') {
      const n = Number(input.customWind.trim().replace(/,/g, ''));
      if (Number.isFinite(n) && input.customWind.trim() !== '') {
        const converted = convertWindSpeed(n, input.windUnit, next);
        set({
          windUnit: next,
          customWind: String(Number(converted.toFixed(2))),
        });
        return;
      }
    }
    set({ windUnit: next });
  };

  const changePreset = (preset: WindPreset) => {
    if (preset === 'custom') {
      const current =
        getWindSpeedPreset(input.windPreset, input.windUnit) ??
        Number(input.customWind);
      set({
        windPreset: 'custom',
        customWind: Number.isFinite(current)
          ? String(Number(current.toFixed(2)))
          : input.customWind,
      });
      return;
    }
    set({ windPreset: preset });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Air temperature"
        open={sectionOpen.temperature}
        onToggle={() => onSectionToggle('temperature')}
      >
        <div>
          <label className={labelClass} htmlFor="wc-temp">
            Air temperature
            <span
              className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] text-muted-foreground"
              title="Actual measured ambient air temperature—not the perceived wind chill."
            >
              i
            </span>
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_5.5rem]">
            <input
              id="wc-temp"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.temperature}
              onChange={(e) => set({ temperature: e.target.value })}
              aria-invalid={Boolean(errors.temperature)}
            />
            <select
              className={selectClass}
              value={input.tempUnit}
              aria-label="Temperature unit"
              onChange={(e) => changeTempUnit(e.target.value as TempUnit)}
            >
              {TEMP_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Measured ambient temperature. Negative values and decimals are
            allowed.
          </p>
          <FieldError message={errors.temperature} />
        </div>
      </Section>

      <Section
        title="Wind speed"
        open={sectionOpen.wind}
        onToggle={() => onSectionToggle('wind')}
      >
        <div>
          <label className={labelClass} htmlFor="wc-wind-preset">
            Wind description
          </label>
          <select
            id="wc-wind-preset"
            className={selectClass}
            value={input.windPreset}
            onChange={(e) => changePreset(e.target.value as WindPreset)}
          >
            {WIND_PRESETS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
                {p.kmh != null ? ` (~${p.kmh} km/h)` : ''}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">
            Beaufort-style midpoints are illustrative—not precise station
            measurements.
          </p>
        </div>
        {input.windPreset === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="wc-wind">
              Custom wind speed
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_5.5rem]">
              <input
                id="wc-wind"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.customWind}
                onChange={(e) => set({ customWind: e.target.value })}
                aria-invalid={Boolean(errors.customWind)}
              />
              <select
                className={selectClass}
                value={input.windUnit}
                aria-label="Wind speed unit"
                onChange={(e) => changeWindUnit(e.target.value as WindUnit)}
              >
                {WIND_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.customWind} />
          </div>
        ) : (
          <div>
            <label className={labelClass} htmlFor="wc-wind-unit">
              Wind speed unit
            </label>
            <select
              id="wc-wind-unit"
              className={selectClass}
              value={input.windUnit}
              onChange={(e) => changeWindUnit(e.target.value as WindUnit)}
            >
              {WIND_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-muted-foreground">
              Preset converts to the selected unit before calculating.
            </p>
          </div>
        )}
      </Section>

      <Section
        title="Wind chill"
        open={sectionOpen.result}
        onToggle={() => onSectionToggle('result')}
      >
        {result ? (
          <div className="space-y-3">
            {result.applicable && result.windChillFormatted ? (
              <div className={outClass}>
                <p className="text-xs text-muted-foreground">
                  Wind chill (feels like)
                </p>
                <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                  {result.windChillFormatted}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Actual air temperature: {result.airTempFormatted}
                </p>
                <p className="text-xs text-muted-foreground">
                  Wind: {result.windFormatted} ({result.windPresetLabel})
                </p>
                {result.differenceFormatted ? (
                  <p className="mt-1 text-xs font-medium text-accent">
                    {result.differenceFormatted}
                  </p>
                ) : null}
                {result.coldAdvice ? (
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {result.coldAdvice}
                  </p>
                ) : null}
              </div>
            ) : (
              <div className={outClass}>
                <p className="text-sm font-medium text-accent">
                  Wind chill not applicable
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {result.applicabilityMessage}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Actual air temperature: {result.airTempFormatted}
                </p>
                <p className="text-xs text-muted-foreground">
                  Wind: {result.windFormatted} ({result.windPresetLabel})
                </p>
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Difference uses air − wind chill (
              {result.difference != null
                ? formatNumber(result.difference)
                : '—'}
              ). Wind chill does not change the measured ambient temperature.
            </p>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter air temperature and wind speed to estimate wind chill when
              conditions are within the model range.
            </p>
          </div>
        )}
      </Section>
    </div>
  );
}
