'use client';

import {
  SOIL_MIX_PRESETS,
  type RaisedBedSoilFieldErrors,
  type RaisedBedSoilInput,
  type RaisedBedSoilResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: RaisedBedSoilInput;
  errors: RaisedBedSoilFieldErrors;
  result: RaisedBedSoilResult | null;
  onChange: (input: RaisedBedSoilInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function RaisedBedSoilForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<RaisedBedSoilInput>) =>
    onChange({ ...input, ...patch });

  const onMix = (mixId: string) => {
    const preset = SOIL_MIX_PRESETS.find((p) => p.id === mixId);
    if (!preset || mixId === 'custom' || mixId === '') {
      set({
        mixId,
        topsoilPct: mixId === 'custom' ? input.topsoilPct : '',
        compostPct: mixId === 'custom' ? input.compostPct : '',
        othersPct: mixId === 'custom' ? input.othersPct : '',
      });
      return;
    }
    set({
      mixId,
      topsoilPct: String(preset.topsoil),
      compostPct: String(preset.compost),
      othersPct: String(preset.others),
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="rbs-l">
            Length
          </label>
          <div className={shellClass}>
            <input
              id="rbs-l"
              className={inputClass}
              inputMode="decimal"
              value={input.length}
              onChange={(e) => set({ length: e.target.value })}
              aria-invalid={Boolean(errors.length)}
            />
            <select
              className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
              value={input.lengthUnit}
              onChange={(e) =>
                set({ lengthUnit: e.target.value as 'm' | 'cm' })
              }
              aria-label="Length unit"
            >
              <option value="m">m</option>
              <option value="cm">cm</option>
            </select>
          </div>
          <FieldError message={errors.length} />
        </div>

        <div>
          <label className={labelClass} htmlFor="rbs-w">
            Width
          </label>
          <div className={shellClass}>
            <input
              id="rbs-w"
              className={inputClass}
              inputMode="decimal"
              value={input.width}
              onChange={(e) => set({ width: e.target.value })}
              aria-invalid={Boolean(errors.width)}
            />
            <select
              className="h-11 shrink-0 border-l border-border bg-transparent px-2 text-xs text-muted-foreground outline-none"
              value={input.widthUnit}
              onChange={(e) =>
                set({ widthUnit: e.target.value as 'm' | 'cm' })
              }
              aria-label="Width unit"
            >
              <option value="m">m</option>
              <option value="cm">cm</option>
            </select>
          </div>
          <FieldError message={errors.width} />
        </div>

        <div>
          <label className={labelClass} htmlFor="rbs-d">
            Depth
          </label>
          <div className={shellClass}>
            <input
              id="rbs-d"
              className={inputClass}
              inputMode="decimal"
              value={input.depthCm}
              onChange={(e) => set({ depthCm: e.target.value })}
              aria-invalid={Boolean(errors.depthCm)}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
          <FieldError message={errors.depthCm} />
        </div>

        <div>
          <label className={labelClass} htmlFor="rbs-q">
            How many raised beds?
          </label>
          <div className={shellClass}>
            <input
              id="rbs-q"
              className={inputClass}
              inputMode="decimal"
              value={input.quantity}
              onChange={(e) => set({ quantity: e.target.value })}
              aria-invalid={Boolean(errors.quantity)}
            />
          </div>
          <FieldError message={errors.quantity} />
        </div>
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Volume of soil needed</p>
          <div className={readClass}>
            {result ? `${result.volumeM3} m³` : '—'}
          </div>
        </div>
      </div>

      <details className="rounded-xl border border-border bg-muted/15 p-3 sm:p-4">
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Soil mix recipe
        </summary>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="rbs-mix">
              Soil mix
            </label>
            <select
              id="rbs-mix"
              className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
              value={input.mixId}
              onChange={(e) => onMix(e.target.value)}
            >
              <option value="">Select</option>
              {SOIL_MIX_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="rbs-top">
              Topsoil fraction
            </label>
            <div className={shellClass}>
              <input
                id="rbs-top"
                className={inputClass}
                inputMode="decimal"
                value={input.topsoilPct}
                onChange={(e) =>
                  set({ topsoilPct: e.target.value, mixId: 'custom' })
                }
              />
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="rbs-comp">
              Compost fraction
            </label>
            <div className={shellClass}>
              <input
                id="rbs-comp"
                className={inputClass}
                inputMode="decimal"
                value={input.compostPct}
                onChange={(e) =>
                  set({ compostPct: e.target.value, mixId: 'custom' })
                }
              />
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="rbs-oth">
              Others fraction
            </label>
            <div className={shellClass}>
              <input
                id="rbs-oth"
                className={inputClass}
                inputMode="decimal"
                value={input.othersPct}
                onChange={(e) =>
                  set({ othersPct: e.target.value, mixId: 'custom' })
                }
              />
            </div>
          </div>
          {result?.topsoilM3 != null ? (
            <>
              <div>
                <p className={labelClass}>Topsoil</p>
                <div className={readClass}>{result.topsoilM3} m³</div>
              </div>
              <div>
                <p className={labelClass}>Compost</p>
                <div className={readClass}>{result.compostM3} m³</div>
              </div>
              <div>
                <p className={labelClass}>Others</p>
                <div className={readClass}>{result.othersM3} m³</div>
              </div>
            </>
          ) : null}
        </div>
      </details>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
