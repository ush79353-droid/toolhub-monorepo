'use client';

import type { ReactNode } from 'react';
import { formatNumber } from './calculation';
import {
  ALTITUDE_OPTIONS,
  GUIDANCE_NOTE,
  PHOTOTYPE_OPTIONS,
  SPF_PRESETS,
  WEATHER_OPTIONS,
  type AltitudePreset,
  type AltitudeUnit,
  type Phototype,
  type SpfPreset,
  type SunbathingFieldErrors,
  type SunbathingInput,
  type SunbathingResult,
  type WeatherCondition,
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
  input: SunbathingInput;
  errors: SunbathingFieldErrors;
  result: SunbathingResult | null;
  sectionOpen: {
    weather: boolean;
    uvi: boolean;
    altitude: boolean;
    sunscreen: boolean;
    phototype: boolean;
    exposure: boolean;
    results: boolean;
  };
  onChange: (next: SunbathingInput) => void;
  onSectionToggle: (
    key:
      | 'weather'
      | 'uvi'
      | 'altitude'
      | 'sunscreen'
      | 'phototype'
      | 'exposure'
      | 'results'
  ) => void;
}

export function SunbathingForm({
  input,
  errors,
  result,
  sectionOpen,
  onChange,
  onSectionToggle,
}: Props) {
  const set = (patch: Partial<SunbathingInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Sunlight and weather conditions"
        open={sectionOpen.weather}
        onToggle={() => onSectionToggle('weather')}
      >
        <div>
          <label className={labelClass} htmlFor="sb-weather">
            Weather
          </label>
          <select
            id="sb-weather"
            className={selectClass}
            value={input.weather}
            onChange={(e) =>
              set({ weather: e.target.value as WeatherCondition })
            }
          >
            {WEATHER_OPTIONS.map((w) => (
              <option key={w.value} value={w.value}>
                {w.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">
            Clouds can reduce UV but do not eliminate it. Your entered UV index
            is used as measured—weather is context only.
          </p>
        </div>
      </Section>

      <Section
        title="UV index at your location"
        open={sectionOpen.uvi}
        onToggle={() => onSectionToggle('uvi')}
      >
        <div>
          <label className={labelClass} htmlFor="sb-uvi">
            UV index
            <span
              className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-border text-[10px] text-muted-foreground"
              title="UV index measures the intensity of sunburn-producing ultraviolet radiation."
            >
              i
            </span>
          </label>
          <input
            id="sb-uvi"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.uvIndex}
            onChange={(e) => set({ uvIndex: e.target.value })}
            aria-invalid={Boolean(errors.uvIndex)}
            aria-describedby="sb-uvi-hint"
          />
          <p id="sb-uvi-hint" className="mt-1 text-xs text-muted-foreground">
            Intensity of sunburn-producing UV. Decimals allowed; no artificial
            cap on extreme values.
          </p>
          <FieldError message={errors.uvIndex} />
        </div>
      </Section>

      <Section
        title="Altitude"
        open={sectionOpen.altitude}
        onToggle={() => onSectionToggle('altitude')}
      >
        <div>
          <label className={labelClass} htmlFor="sb-alt">
            Elevation band
          </label>
          <select
            id="sb-alt"
            className={selectClass}
            value={input.altitudePreset}
            onChange={(e) =>
              set({ altitudePreset: e.target.value as AltitudePreset })
            }
          >
            {ALTITUDE_OPTIONS.map((a) => (
              <option key={a.value} value={a.value}>
                {a.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">
            If the UV index is already measured at your location, altitude is
            not applied again (~10%/1000 m is shown only as context).
          </p>
        </div>
        {input.altitudePreset === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="sb-alt-custom">
              Custom altitude
            </label>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_5rem]">
              <input
                id="sb-alt-custom"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.customAltitude}
                onChange={(e) => set({ customAltitude: e.target.value })}
                aria-invalid={Boolean(errors.customAltitude)}
              />
              <select
                className={selectClass}
                value={input.altitudeUnit}
                aria-label="Altitude unit"
                onChange={(e) =>
                  set({ altitudeUnit: e.target.value as AltitudeUnit })
                }
              >
                <option value="m">m</option>
                <option value="ft">ft</option>
              </select>
            </div>
            <FieldError message={errors.customAltitude} />
          </div>
        ) : null}
      </Section>

      <Section
        title="Are you using sunscreen?"
        open={sectionOpen.sunscreen}
        onToggle={() => onSectionToggle('sunscreen')}
      >
        <fieldset>
          <legend className={labelClass}>Sunscreen</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="sb-sunscreen"
                checked={input.useSunscreen === 'no'}
                onChange={() => set({ useSunscreen: 'no' })}
              />
              No
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="sb-sunscreen"
                checked={input.useSunscreen === 'yes'}
                onChange={() => set({ useSunscreen: 'yes' })}
              />
              Yes
            </label>
          </div>
        </fieldset>
        {input.useSunscreen === 'yes' ? (
          <div>
            <label className={labelClass} htmlFor="sb-spf">
              Sunscreen SPF
            </label>
            <select
              id="sb-spf"
              className={selectClass}
              value={input.spfPreset}
              onChange={(e) =>
                set({ spfPreset: e.target.value as SpfPreset })
              }
            >
              {SPF_PRESETS.map((p) => (
                <option key={p.value} value={p.value}>
                  {p.label}
                </option>
              ))}
            </select>
            <p className="mt-1 text-xs text-muted-foreground">
              SPF is a standardized UVB erythema ratio—not a safe-time
              multiplier. Broad-spectrum products also address UVA.
            </p>
            {input.spfPreset === 'custom' ? (
              <div className="mt-3">
                <label className={labelClass} htmlFor="sb-spf-custom">
                  Custom SPF
                </label>
                <input
                  id="sb-spf-custom"
                  type="text"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.customSpf}
                  onChange={(e) => set({ customSpf: e.target.value })}
                  aria-invalid={Boolean(errors.customSpf)}
                />
                <FieldError message={errors.customSpf} />
              </div>
            ) : null}
          </div>
        ) : null}
      </Section>

      <Section
        title="Skin phototype"
        open={sectionOpen.phototype}
        onToggle={() => onSectionToggle('phototype')}
      >
        <div>
          <label className={labelClass} htmlFor="sb-photo">
            Fitzpatrick phototype
          </label>
          <select
            id="sb-photo"
            className={selectClass}
            value={input.phototype}
            onChange={(e) =>
              set({ phototype: e.target.value as Phototype })
            }
          >
            {PHOTOTYPE_OPTIONS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-muted-foreground">
            Educational classification of typical UV response—not a personal
            safe-exposure timer. All skin tones can be damaged by UV.
          </p>
        </div>
      </Section>

      <Section
        title="Optional exposure duration"
        open={sectionOpen.exposure}
        onToggle={() => onSectionToggle('exposure')}
      >
        <div>
          <label className={labelClass} htmlFor="sb-duration">
            Duration (minutes)
          </label>
          <input
            id="sb-duration"
            type="text"
            inputMode="decimal"
            className={inputClass}
            placeholder="e.g. 60"
            value={input.durationMinutes}
            onChange={(e) => set({ durationMinutes: e.target.value })}
            aria-invalid={Boolean(errors.durationMinutes)}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Used only to estimate erythemal dose (D = E × t) and SED—not a
            recommended tan time.
          </p>
          <FieldError message={errors.durationMinutes} />
        </div>
      </Section>

      <Section
        title="Estimated UV exposure"
        open={sectionOpen.results}
        onToggle={() => onSectionToggle('results')}
      >
        {result ? (
          <div className="space-y-3">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">UV risk category</p>
              <p className="mt-0.5 text-lg font-semibold text-primary">
                {result.riskCategory}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                UVI {formatNumber(result.uvIndex)} · E ≈{' '}
                {formatNumber(result.erythemalIrradianceWm2)} W/m²
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {result.riskGuidance}
              </p>
            </div>
            {result.doseJm2 != null && result.sed != null ? (
              <div className={outClass}>
                <p className="text-xs text-muted-foreground">
                  Erythemal dose (~{formatNumber(result.durationMinutes ?? 0)}{' '}
                  min)
                </p>
                <p className="mt-0.5 font-semibold tabular-nums">
                  {formatNumber(result.doseJm2)} J/m² ≈{' '}
                  {formatNumber(result.sed)} SED
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  1 SED = 100 J/m². Not an individual burn threshold.
                </p>
              </div>
            ) : null}
            {result.useSunscreen && result.spf != null ? (
              <div className={outClass}>
                <p className="text-xs text-muted-foreground">
                  SPF educational note
                </p>
                <p className="mt-0.5 font-medium">{result.spfLabel}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Lab-ideal UVB transmittance ≈ 1/{result.spf} (
                  {formatNumber((result.spfTransmittance ?? 0) * 100)}%). Does
                  not authorize longer intentional exposure.
                </p>
              </div>
            ) : null}
            <ul className="list-disc space-y-1 pl-4 text-xs text-muted-foreground">
              {result.safetyNotes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter a valid UV index to see risk category and dose estimates.
            </p>
          </div>
        )}
      </Section>
    </div>
  );
}
