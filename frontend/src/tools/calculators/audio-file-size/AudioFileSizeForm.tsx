'use client';

import {
  BIT_DEPTH_OPTIONS,
  CHANNEL_OPTIONS,
  DURATION_UNITS,
  GUIDANCE_NOTE,
  QUALITY_PRESETS,
  SAMPLE_RATE_OPTIONS,
  type AfsFieldErrors,
  type AudioFileSizeInput,
  type AudioFileSizeResult,
  type BitDepthOption,
  type ChannelOption,
  type DurationUnit,
  type QualityPreset,
  type SampleRatePreset,
  type UnitSystem,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: AudioFileSizeInput;
  errors: AfsFieldErrors;
  result: AudioFileSizeResult | null;
  onChange: (next: AudioFileSizeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AudioFileSizeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<AudioFileSizeInput>) =>
    onChange({ ...input, ...partial });

  const applyPreset = (preset: QualityPreset) => {
    if (preset === 'custom') {
      patch({ qualityPreset: 'custom' });
      return;
    }
    const def = QUALITY_PRESETS.find((p) => p.value === preset);
    if (!def) return;
    const rateIsPreset = SAMPLE_RATE_OPTIONS.some(
      (o) => o.value === def.sampleRateHz
    );
    patch({
      qualityPreset: preset,
      bitDepth: def.bitDepth,
      channels: def.channels,
      sampleRatePreset: rateIsPreset
        ? (def.sampleRateHz as SampleRatePreset)
        : 'custom',
      customSampleRateHz: String(def.sampleRateHz),
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="afs-preset">
          Audio quality preset
        </label>
        <select
          id="afs-preset"
          className={selectClass}
          value={input.qualityPreset}
          onChange={(e) => applyPreset(e.target.value as QualityPreset)}
        >
          {QUALITY_PRESETS.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="afs-depth">
            Bit depth
          </label>
          <select
            id="afs-depth"
            className={selectClass}
            value={String(input.bitDepth)}
            onChange={(e) => {
              const raw = e.target.value;
              const bitDepth = (
                raw === '32float' ? '32float' : Number(raw)
              ) as BitDepthOption;
              patch({ bitDepth, qualityPreset: 'custom' });
            }}
          >
            {BIT_DEPTH_OPTIONS.map((o) => (
              <option key={String(o.value)} value={String(o.value)}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="afs-duration">
            Audio length
          </label>
          <div className="flex gap-2">
            <input
              id="afs-duration"
              className={inputClass}
              inputMode="decimal"
              value={input.duration}
              onChange={(e) => patch({ duration: e.target.value })}
              placeholder="1"
              autoComplete="off"
            />
            <select
              className={`${selectClass} w-[8.5rem] shrink-0`}
              value={input.durationUnit}
              onChange={(e) =>
                patch({ durationUnit: e.target.value as DurationUnit })
              }
              aria-label="Duration unit"
            >
              {DURATION_UNITS.map((u) => (
                <option key={u.value} value={u.value}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <FieldError message={errors.duration} />
        </div>

        <div>
          <label className={labelClass} htmlFor="afs-rate">
            Sample rate
          </label>
          <select
            id="afs-rate"
            className={selectClass}
            value={String(input.sampleRatePreset)}
            onChange={(e) => {
              const v = e.target.value;
              if (v === 'custom') {
                patch({
                  sampleRatePreset: 'custom',
                  qualityPreset: 'custom',
                });
                return;
              }
              patch({
                sampleRatePreset: Number(v) as SampleRatePreset,
                customSampleRateHz: v,
                qualityPreset: 'custom',
              });
            }}
          >
            {SAMPLE_RATE_OPTIONS.map((o) => (
              <option key={String(o.value)} value={String(o.value)}>
                {o.label}
              </option>
            ))}
          </select>
          {input.sampleRatePreset === 'custom' ? (
            <input
              className={`${inputClass} mt-2`}
              inputMode="decimal"
              value={input.customSampleRateHz}
              onChange={(e) =>
                patch({
                  customSampleRateHz: e.target.value,
                  qualityPreset: 'custom',
                })
              }
              placeholder="Enter Hz"
              aria-label="Custom sample rate in Hz"
            />
          ) : null}
          <FieldError message={errors.sampleRate} />
        </div>

        <div>
          <label className={labelClass} htmlFor="afs-ch">
            Channels
          </label>
          <select
            id="afs-ch"
            className={selectClass}
            value={input.channels}
            onChange={(e) =>
              patch({
                channels: Number(e.target.value) as ChannelOption,
                qualityPreset: 'custom',
              })
            }
          >
            {CHANNEL_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className={labelClass}>Storage unit system</p>
          <div
            className="flex flex-col gap-2 sm:flex-row sm:gap-6"
            role="radiogroup"
            aria-label="Unit system"
          >
            {(
              [
                ['decimal', 'Decimal (KB, MB, GB)'],
                ['binary', 'Binary (KiB, MiB, GiB)'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="afs-units"
                  checked={input.unitSystem === value}
                  onChange={() =>
                    patch({ unitSystem: value as UnitSystem })
                  }
                  className="h-4 w-4 accent-primary"
                />
                {label}
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className={outClass}>
        <p className="text-[13px] font-semibold text-accent">Audio File Size</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Bit rate
            </p>
            <p className="mt-1 font-mono text-lg text-primary" aria-live="polite">
              {result?.bitRateLabel ?? '—'}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              File size
            </p>
            <p className="mt-1 font-mono text-lg text-primary" aria-live="polite">
              {result?.fileSizeLabel ?? '—'}
            </p>
          </div>
        </div>
        {result ? (
          <div className="mt-4 space-y-1 border-t border-primary/15 pt-3 text-xs text-muted-foreground">
            <p>{result.unitSystemLabel}</p>
            {result.breakdown.map((row) => (
              <p key={row.label}>
                <span className="font-medium text-accent">{row.label}:</span>{' '}
                {row.value}
              </p>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
