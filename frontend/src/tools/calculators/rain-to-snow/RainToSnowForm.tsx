'use client';

import type { ReactNode } from 'react';
import {
  GUIDANCE_NOTE,
  PRECIP_UNITS,
  RATIO_PRESETS,
  SNOW_UNITS,
  type PrecipUnit,
  type RainToSnowFieldErrors,
  type RainToSnowInput,
  type RainToSnowResult,
  type RatioPreset,
  type SnowUnit,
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
  input: RainToSnowInput;
  errors: RainToSnowFieldErrors;
  result: RainToSnowResult | null;
  sectionOpen: {
    ratio: boolean;
    rain: boolean;
    snow: boolean;
    coefficient: boolean;
  };
  onChange: (next: RainToSnowInput) => void;
  onSectionToggle: (
    key: 'ratio' | 'rain' | 'snow' | 'coefficient'
  ) => void;
}

export function RainToSnowForm({
  input,
  errors,
  result,
  sectionOpen,
  onChange,
  onSectionToggle,
}: Props) {
  const set = (patch: Partial<RainToSnowInput>) =>
    onChange({ ...input, ...patch });

  const preset = RATIO_PRESETS.find((p) => p.value === input.ratioPreset);

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Rain-to-snow ratio"
        open={sectionOpen.ratio}
        onToggle={() => onSectionToggle('ratio')}
      >
        <div>
          <label className={labelClass} htmlFor="rts-ratio">
            Snow-to-liquid ratio
          </label>
          <select
            id="rts-ratio"
            className={selectClass}
            value={input.ratioPreset}
            onChange={(e) =>
              set({ ratioPreset: e.target.value as RatioPreset })
            }
          >
            {RATIO_PRESETS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label} — {p.hint}
              </option>
            ))}
          </select>
          {preset ? (
            <p className="mt-1 text-xs text-muted-foreground">{preset.hint}</p>
          ) : null}
        </div>
        {input.ratioPreset === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="rts-custom">
              Custom ratio (snow : 1 liquid)
            </label>
            <input
              id="rts-custom"
              type="text"
              inputMode="decimal"
              className={inputClass}
              placeholder="e.g. 10"
              value={input.customRatio}
              onChange={(e) => set({ customRatio: e.target.value })}
              aria-invalid={Boolean(errors.customRatio)}
            />
            <FieldError message={errors.customRatio} />
          </div>
        ) : null}
      </Section>

      <Section
        title="Rain"
        open={sectionOpen.rain}
        onToggle={() => onSectionToggle('rain')}
      >
        <div>
          <label className={labelClass} htmlFor="rts-precip">
            Liquid-equivalent precipitation
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_6rem]">
            <input
              id="rts-precip"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.precip}
              onChange={(e) => set({ precip: e.target.value })}
              aria-invalid={Boolean(errors.precip)}
            />
            <select
              className={selectClass}
              value={input.precipUnit}
              aria-label="Precipitation unit"
              onChange={(e) =>
                set({ precipUnit: e.target.value as PrecipUnit })
              }
            >
              {PRECIP_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.precip} />
        </div>
      </Section>

      <Section
        title="Snow"
        open={sectionOpen.snow}
        onToggle={() => onSectionToggle('snow')}
      >
        <div>
          <label className={labelClass} htmlFor="rts-sunit">
            Snowfall unit
          </label>
          <select
            id="rts-sunit"
            className={selectClass}
            value={input.snowUnit}
            onChange={(e) => set({ snowUnit: e.target.value as SnowUnit })}
          >
            {SNOW_UNITS.map((u) => (
              <option key={u.value} value={u.value}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        {result ? (
          <div className={outClass}>
            <p className="text-xs text-muted-foreground">Estimated snowfall</p>
            <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
              {result.snowFormatted}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {result.precipFormatted} × {result.ratioFormatted} ≈{' '}
              {formatNumberLocal(result.snowMm)} mm snow depth
            </p>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter precipitation and a valid ratio to estimate snow.
            </p>
          </div>
        )}
      </Section>

      <Section
        title="Snow coefficient"
        open={sectionOpen.coefficient}
        onToggle={() => onSectionToggle('coefficient')}
      >
        <p className="text-xs leading-relaxed text-muted-foreground">
          The snow coefficient here is the snow-to-liquid ratio R in S = P × R.
          It is applied once to liquid-equivalent precipitation—do not stack a
          second efficiency factor on the same depth. Lower R → denser/wetter
          snow; higher R → lighter/fluffier snow. Presets are illustrative, not
          fixed temperature rules.
        </p>
        {input.ratioPreset !== 'custom' && preset?.ratio != null ? (
          <p className="text-xs text-muted-foreground">
            Active coefficient: <strong>{preset.ratio}:1</strong>
          </p>
        ) : null}
      </Section>
    </div>
  );
}

function formatNumberLocal(n: number): string {
  if (!Number.isFinite(n)) return '';
  if (n === 0) return '0';
  if (Math.abs(n) >= 100) return String(Number(n.toFixed(2)));
  return String(Number(n.toFixed(4)));
}
