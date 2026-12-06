'use client';

import type {
  HeatLossFieldErrors,
  HeatLossInput,
  HeatLossResult,
  InsulationPreset,
  RoomLevel,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: HeatLossInput;
  errors: HeatLossFieldErrors;
  result: HeatLossResult | null;
  onChange: (input: HeatLossInput) => void;
}

export function HeatLossForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<HeatLossInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate room transmission heat loss and heater power from dimensions,
        insulation, and temperatures. Educational only.
      </p>

      <p className="text-[13px] font-semibold text-accent">Room&apos;s dimensions</p>
      {(
        [
          ['lengthM', 'Length', 'm'],
          ['widthM', 'Width', 'm'],
          ['heightM', 'Height', 'm'],
        ] as const
      ).map(([key, label, unit]) => (
        <div key={key}>
          <label className={labelClass} htmlFor={`hl-${key}`}>
            {label}
          </label>
          <div className={shellClass}>
            <input
              id={`hl-${key}`}
              className={inputClass}
              inputMode="decimal"
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>{unit}</span>
          </div>
          {errors[key] ? (
            <p className="mt-1 text-xs text-rose-600">{errors[key]}</p>
          ) : null}
        </div>
      ))}

      <div>
        <label className={labelClass} htmlFor="hl-level">
          Room level
        </label>
        <div className={shellClass}>
          <select
            id="hl-level"
            className={`${inputClass} appearance-none`}
            value={input.roomLevel}
            onChange={(e) => set({ roomLevel: e.target.value as RoomLevel })}
          >
            <option value="ground">Ground floor</option>
            <option value="intermediate">Intermediate level</option>
            <option value="top">Top floor</option>
            <option value="single">Single-storey (floor + ceiling)</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="hl-ins">
          Insulation
        </label>
        <div className={shellClass}>
          <select
            id="hl-ins"
            className={`${inputClass} appearance-none`}
            value={input.insulation}
            onChange={(e) =>
              set({ insulation: e.target.value as InsulationPreset })
            }
          >
            <option value="none">No extra insulation</option>
            <option value="mediocre">Mediocre insulation</option>
            <option value="very_well">Very well insulated</option>
            <option value="custom">Custom U-value</option>
          </select>
        </div>
      </div>

      {input.insulation === 'custom' ? (
        <div>
          <label className={labelClass} htmlFor="hl-u">
            Custom wall U-value
          </label>
          <div className={shellClass}>
            <input
              id="hl-u"
              className={inputClass}
              inputMode="decimal"
              value={input.customUValue}
              onChange={(e) => set({ customUValue: e.target.value })}
              autoComplete="off"
            />
            <span className={unitClass}>W/(m²·K)</span>
          </div>
          {errors.customUValue ? (
            <p className="mt-1 text-xs text-rose-600">{errors.customUValue}</p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="hl-walls">
          Number of external walls
        </label>
        <div className={shellClass}>
          <select
            id="hl-walls"
            className={`${inputClass} appearance-none`}
            value={input.externalWalls}
            onChange={(e) => set({ externalWalls: e.target.value })}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </div>
      </div>

      <details className="rounded-lg border border-border px-3 py-2">
        <summary className="cursor-pointer text-[13px] font-semibold text-accent">
          Additional information
        </summary>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="hl-win">
              Windows (1.08 m² each)
            </label>
            <div className={shellClass}>
              <input
                id="hl-win"
                className={inputClass}
                inputMode="numeric"
                value={input.windows}
                onChange={(e) => set({ windows: e.target.value })}
                autoComplete="off"
              />
            </div>
            {errors.windows ? (
              <p className="mt-1 text-xs text-rose-600">{errors.windows}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="hl-doors">
              External doors (1.8 m² each)
            </label>
            <div className={shellClass}>
              <input
                id="hl-doors"
                className={inputClass}
                inputMode="numeric"
                value={input.doors}
                onChange={(e) => set({ doors: e.target.value })}
                autoComplete="off"
              />
            </div>
            {errors.doors ? (
              <p className="mt-1 text-xs text-rose-600">{errors.doors}</p>
            ) : null}
          </div>
        </div>
      </details>

      <div>
        <label className={labelClass} htmlFor="hl-tin">
          Internal temperature
        </label>
        <div className={shellClass}>
          <input
            id="hl-tin"
            className={inputClass}
            inputMode="decimal"
            value={input.internalTempC}
            onChange={(e) => set({ internalTempC: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>°C</span>
        </div>
        {errors.internalTempC ? (
          <p className="mt-1 text-xs text-rose-600">{errors.internalTempC}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="hl-tout">
          Ambient temperature
        </label>
        <div className={shellClass}>
          <input
            id="hl-tout"
            className={inputClass}
            inputMode="decimal"
            value={input.ambientTempC}
            onChange={(e) => set({ ambientTempC: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>°C</span>
        </div>
        {errors.ambientTempC ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ambientTempC}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Heat loss</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.heatLossCoefficientWK} W/K` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Power required</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.powerW} W` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
