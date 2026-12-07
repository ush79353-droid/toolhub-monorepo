'use client';

import {
  convertGauge,
  convertLength,
  densityFromKgPerM,
  densityToKgPerM,
  estimatePlainDensityKgPerM,
  frequencyFromMidi,
  gaugeToMeters,
  midiFromNote,
  trimNum,
} from './calculation';
import {
  DENSITY_UNITS,
  GAUGE_PRESETS_IN,
  GAUGE_UNITS,
  GUIDANCE_NOTE,
  LENGTH_UNITS,
  NOTE_NAMES,
  SCALE_PRESETS,
  STRING_TYPES,
  TENSION_UNITS,
  TUNING_PRESETS,
  type DensityUnit,
  type FrequencyMode,
  type GaugeUnit,
  type GuitarStringTensionFieldErrors,
  type GuitarStringTensionInput,
  type GuitarStringTensionResult,
  type LengthUnit,
  type NoteName,
  type StringTypeId,
  type TensionUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const radioRowClass = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: GuitarStringTensionInput;
  errors: GuitarStringTensionFieldErrors;
  result: GuitarStringTensionResult | null;
  derivedFrequencyHz: number | null;
  onChange: (next: GuitarStringTensionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function GuitarStringTensionForm({
  input,
  errors,
  result,
  derivedFrequencyHz,
  onChange,
}: Props) {
  const patch = (partial: Partial<GuitarStringTensionInput>) => {
    onChange({ ...input, ...partial });
  };

  const a4 = Number(input.a4Hz) > 0 ? Number(input.a4Hz) : 440;
  const pitchHz = frequencyFromMidi(
    midiFromNote(input.note, input.octave),
    a4
  );

  const changeLengthUnit = (next: LengthUnit) => {
    const n = Number(input.scaleLength.trim());
    if (Number.isFinite(n) && n > 0 && input.lengthUnit !== next) {
      const converted = convertLength(n, input.lengthUnit, next);
      const decimals = next === 'mm' ? 2 : 3;
      patch({
        lengthUnit: next,
        scaleLength: String(Number(converted.toFixed(decimals))),
      });
      return;
    }
    patch({ lengthUnit: next });
  };

  const changeGaugeUnit = (next: GaugeUnit) => {
    const n = Number(input.gauge.trim());
    if (Number.isFinite(n) && n > 0 && input.gaugeUnit !== next) {
      const converted = convertGauge(n, input.gaugeUnit, next);
      patch({
        gaugeUnit: next,
        gauge: String(Number(converted.toFixed(next === 'mm' ? 3 : 4))),
      });
      return;
    }
    patch({ gaugeUnit: next });
  };

  const applyEstimatedDensity = () => {
    const g = Number(input.gauge);
    if (!(g > 0)) return;
    const m = gaugeToMeters(g, input.gaugeUnit);
    const est = estimatePlainDensityKgPerM(m, input.stringType);
    if (est == null) return;
    const display = densityFromKgPerM(est, input.densityUnit);
    patch({
      density: String(Number(display.toFixed(8))),
      densityLocked: false,
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Scale length</h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_8.5rem]">
          <input
            id="gst-scale"
            className={inputClass}
            inputMode="decimal"
            value={input.scaleLength}
            onChange={(e) => patch({ scaleLength: e.target.value })}
            aria-label="Scale length"
            aria-invalid={Boolean(errors.scaleLength)}
          />
          <select
            className={selectClass}
            value={input.lengthUnit}
            onChange={(e) =>
              changeLengthUnit(e.target.value as LengthUnit)
            }
            aria-label="Scale length unit"
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.scaleLength} />
        <div className="flex flex-wrap gap-1.5">
          {SCALE_PRESETS.map((p) => (
            <button
              key={p.inches}
              type="button"
              className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-primary/5"
              onClick={() => {
                const v =
                  input.lengthUnit === 'in'
                    ? p.inches
                    : convertLength(p.inches, 'in', input.lengthUnit);
                const decimals = input.lengthUnit === 'mm' ? 2 : 3;
                patch({
                  scaleLength: String(Number(v.toFixed(decimals))),
                });
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Pitch</h3>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className={labelClass} htmlFor="gst-note">
              Note
            </label>
            <select
              id="gst-note"
              className={selectClass}
              value={input.note}
              onChange={(e) =>
                patch({
                  note: e.target.value as NoteName,
                  frequencyMode: 'pitch',
                })
              }
            >
              {NOTE_NAMES.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="gst-oct">
              Octave
            </label>
            <select
              id="gst-oct"
              className={selectClass}
              value={input.octave}
              onChange={(e) =>
                patch({
                  octave: Number(e.target.value),
                  frequencyMode: 'pitch',
                })
              }
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="gst-tuning">
            Guitar tuning preset
          </label>
          <select
            id="gst-tuning"
            className={selectClass}
            value=""
            onChange={(e) => {
              const p = TUNING_PRESETS.find((t) => t.id === e.target.value);
              if (!p) return;
              patch({
                note: p.note,
                octave: p.octave,
                frequencyMode: 'pitch',
              });
            }}
          >
            <option value="">Select preset…</option>
            {TUNING_PRESETS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Frequency</h3>
        <div className={radioRowClass} role="radiogroup" aria-label="Frequency mode">
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="gst-freq-mode"
              checked={input.frequencyMode === 'pitch'}
              onChange={() =>
                patch({ frequencyMode: 'pitch' as FrequencyMode })
              }
            />
            From pitch
          </label>
          <label className="inline-flex items-center gap-2">
            <input
              type="radio"
              name="gst-freq-mode"
              checked={input.frequencyMode === 'custom'}
              onChange={() =>
                patch({
                  frequencyMode: 'custom' as FrequencyMode,
                  frequencyHz:
                    input.frequencyHz ||
                    trimNum(
                      derivedFrequencyHz ?? pitchHz,
                      4
                    ),
                })
              }
            />
            Custom Hz
          </label>
        </div>
        <div className="relative">
          <input
            id="gst-freq"
            className={`${inputClass} pr-12`}
            inputMode="decimal"
            value={
              input.frequencyMode === 'pitch'
                ? trimNum(pitchHz, 4)
                : input.frequencyHz
            }
            readOnly={input.frequencyMode === 'pitch'}
            onChange={(e) =>
              patch({
                frequencyMode: 'custom',
                frequencyHz: e.target.value,
              })
            }
            aria-invalid={Boolean(errors.frequencyHz)}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
            Hz
          </span>
        </div>
        <FieldError message={errors.frequencyHz} />
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">String type</h3>
        <select
          id="gst-type"
          className={selectClass}
          value={input.stringType}
          onChange={(e) =>
            patch({
              stringType: e.target.value as StringTypeId,
              densityLocked: false,
            })
          }
        >
          {STRING_TYPES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <p className="text-xs text-muted-foreground">
          {STRING_TYPES.find((s) => s.id === input.stringType)?.description}
        </p>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">String gauge</h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_7rem]">
          <input
            id="gst-gauge"
            className={inputClass}
            inputMode="decimal"
            value={input.gauge}
            onChange={(e) =>
              patch({ gauge: e.target.value, densityLocked: false })
            }
            aria-invalid={Boolean(errors.gauge)}
          />
          <select
            className={selectClass}
            value={input.gaugeUnit}
            onChange={(e) => changeGaugeUnit(e.target.value as GaugeUnit)}
            aria-label="Gauge unit"
          >
            {GAUGE_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.gauge} />
        <div className="flex flex-wrap gap-1.5">
          {GAUGE_PRESETS_IN.slice(0, 10).map((g) => (
            <button
              key={g}
              type="button"
              className="rounded-lg border border-border bg-white px-2 py-1 text-xs text-accent hover:bg-primary/5"
              onClick={() => {
                const v =
                  input.gaugeUnit === 'in'
                    ? g
                    : convertGauge(g, 'in', 'mm');
                patch({
                  gauge: String(
                    Number(v.toFixed(input.gaugeUnit === 'mm' ? 3 : 4))
                  ),
                  densityLocked: false,
                });
              }}
            >
              .{String(Math.round(g * 1000)).padStart(3, '0')}
            </button>
          ))}
        </div>
      </div>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Unit weight</h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_7rem]">
          <input
            id="gst-mu"
            className={inputClass}
            inputMode="decimal"
            value={input.density}
            onChange={(e) =>
              patch({
                density: e.target.value,
                densityLocked: true,
              })
            }
            placeholder="kg/m or convert units"
            aria-invalid={Boolean(errors.density)}
          />
          <select
            className={selectClass}
            value={input.densityUnit}
            onChange={(e) => {
              const next = e.target.value as DensityUnit;
              const n = Number(input.density.trim());
              if (Number.isFinite(n) && n > 0 && input.densityUnit !== next) {
                const kg = densityToKgPerM(n, input.densityUnit);
                const out = densityFromKgPerM(kg, next);
                patch({
                  densityUnit: next,
                  density: String(Number(out.toFixed(8))),
                  densityLocked: true,
                });
                return;
              }
              patch({ densityUnit: next });
            }}
            aria-label="Density unit"
          >
            {DENSITY_UNITS.map((u) => (
              <option key={u.id} value={u.id}>
                {u.label}
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.density} />
        {!STRING_TYPES.find((s) => s.id === input.stringType)?.wound ? (
          <button
            type="button"
            className="text-xs font-medium text-primary underline-offset-2 hover:underline"
            onClick={applyEstimatedDensity}
          >
            Fill plain-wire density estimate from gauge
          </button>
        ) : null}
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.densitySourceNote}
          </p>
        ) : null}
      </div>

      {result ? (
        <div className={`${outClass} space-y-2`}>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-primary">
                Tension
              </p>
              <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
                {result.tensionLabel}
              </p>
            </div>
            <select
              className={`${selectClass} w-auto min-w-[9rem]`}
              value={input.tensionUnit}
              onChange={(e) =>
                patch({ tensionUnit: e.target.value as TensionUnit })
              }
              aria-label="Tension unit"
            >
              {TENSION_UNITS.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-muted-foreground">
            {result.noteLabel} · {result.frequencyLabel} · μ{' '}
            {result.densityLabel} ({result.densitySource})
          </p>
        </div>
      ) : null}
    </div>
  );
}
