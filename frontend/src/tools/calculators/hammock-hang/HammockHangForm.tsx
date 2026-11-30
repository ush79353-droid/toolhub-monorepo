'use client';

import { convertLength } from './calculation';
import {
  EXAMPLE_PRESETS,
  FORCE_UNIT_LABELS,
  LENGTH_UNIT_LABELS,
  MASS_UNIT_LABELS,
  type ForceUnit,
  type HammockHangFieldErrors,
  type HammockHangInput,
  type LengthUnit,
  type MassUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: HammockHangInput;
  errors: HammockHangFieldErrors;
  onChange: (next: HammockHangInput) => void;
}

function LengthField({
  id,
  label,
  value,
  unit,
  unitKey,
  valueKey,
  error,
  hint,
  units,
  set,
}: {
  id: string;
  label: string;
  value: string;
  unit: LengthUnit;
  unitKey: keyof HammockHangInput;
  valueKey: keyof HammockHangInput;
  error?: string;
  hint?: string;
  units: LengthUnit[];
  set: (p: Partial<HammockHangInput>) => void;
}) {
  const changeUnit = (next: LengthUnit) => {
    const n = Number(String(value).trim());
    if (!String(value).trim() || !Number.isFinite(n)) {
      set({ [unitKey]: next } as Partial<HammockHangInput>);
      return;
    }
    const converted = convertLength(n, unit, next);
    set({
      [unitKey]: next,
      [valueKey]: String(Math.round(converted * 1e8) / 1e8),
    } as Partial<HammockHangInput>);
  };

  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          className={inputClass}
          value={value}
          onChange={(e) =>
            set({ [valueKey]: e.target.value } as Partial<HammockHangInput>)
          }
        />
        <select
          className="h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent"
          value={unit}
          aria-label={`${label} unit`}
          onChange={(e) => changeUnit(e.target.value as LengthUnit)}
        >
          {units.map((u) => (
            <option key={u} value={u}>
              {LENGTH_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
      </div>
      {error ? (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className={hintClass}>{hint}</p>
      ) : null}
    </div>
  );
}

export function HammockHangForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<HammockHangInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Simplified symmetrical hang planner. Estimates are not certified strap,
        tree, or hardware ratings — follow manufacturer instructions.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() => set({ ...ex.patch })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <p className="mb-3 text-sm font-semibold text-accent">
          Hammock preferences
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <LengthField
            id="hh-anchor"
            label="Distance between anchors"
            value={input.anchorDistance}
            unit={input.anchorDistanceUnit}
            unitKey="anchorDistanceUnit"
            valueKey="anchorDistance"
            error={errors.anchorDistance}
            units={['ft', 'm', 'cm', 'in']}
            set={set}
          />
          <LengthField
            id="hh-sit"
            label="Preferred sit height"
            value={input.preferredSitHeight}
            unit={input.sitHeightUnit}
            unitKey="sitHeightUnit"
            valueKey="preferredSitHeight"
            error={errors.preferredSitHeight}
            hint="Lowest loaded point above ground (your target)."
            units={['in', 'ft', 'cm', 'm']}
            set={set}
          />
          <div>
            <label className={labelClass} htmlFor="hh-weight">
              Weight in hammock
            </label>
            <div className="flex gap-2">
              <input
                id="hh-weight"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.occupantWeight}
                onChange={(e) => set({ occupantWeight: e.target.value })}
              />
              <select
                className="h-11 rounded-lg border border-border bg-white px-2 text-sm"
                value={input.weightUnit}
                onChange={(e) =>
                  set({ weightUnit: e.target.value as MassUnit })
                }
              >
                {(Object.keys(MASS_UNIT_LABELS) as MassUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {MASS_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            {errors.occupantWeight ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.occupantWeight}
              </p>
            ) : null}
          </div>
          <LengthField
            id="hh-len"
            label="Hammock length"
            value={input.hammockLength}
            unit={input.hammockLengthUnit}
            unitKey="hammockLengthUnit"
            valueKey="hammockLength"
            error={errors.hammockLength}
            units={['ft', 'm', 'cm', 'in']}
            set={set}
          />
          <LengthField
            id="hh-ridge"
            label="Ridgeline length"
            value={input.ridgelineLength}
            unit={input.ridgelineLengthUnit}
            unitKey="ridgelineLengthUnit"
            valueKey="ridgelineLength"
            error={errors.ridgelineLength}
            hint="Usually shorter than fabric length (e.g. ~83%)."
            units={['ft', 'm', 'cm', 'in']}
            set={set}
          />
          <div>
            <label className={labelClass} htmlFor="hh-angle">
              Hang angle: {input.hangAngleDeg || '—'}°
            </label>
            <input
              id="hh-angle"
              type="range"
              min={1}
              max={89}
              step={1}
              className="w-full accent-[hsl(var(--accent))]"
              value={Number(input.hangAngleDeg) || 30}
              onChange={(e) => set({ hangAngleDeg: e.target.value })}
            />
            <input
              type="number"
              min={1}
              max={89}
              step="any"
              className={`${inputClass} mt-2`}
              value={input.hangAngleDeg}
              onChange={(e) => set({ hangAngleDeg: e.target.value })}
              aria-label="Hang angle degrees"
            />
            {errors.hangAngleDeg ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.hangAngleDeg}
              </p>
            ) : (
              <p className={hintClass}>
                From horizontal. ~30° is a common comfort starting point — not a
                universal safety rule.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="mb-2 text-sm font-semibold text-accent">Display units</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="hh-out-len">
              Result length unit
            </label>
            <select
              id="hh-out-len"
              className={inputClass}
              value={input.resultLengthUnit}
              onChange={(e) =>
                set({ resultLengthUnit: e.target.value as LengthUnit })
              }
            >
              {(['ft', 'm', 'cm', 'in'] as LengthUnit[]).map((u) => (
                <option key={u} value={u}>
                  {LENGTH_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass} htmlFor="hh-force">
              Force unit
            </label>
            <select
              id="hh-force"
              className={inputClass}
              value={input.forceUnit}
              onChange={(e) =>
                set({ forceUnit: e.target.value as ForceUnit })
              }
            >
              {(Object.keys(FORCE_UNIT_LABELS) as ForceUnit[]).map((u) => (
                <option key={u} value={u}>
                  {FORCE_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.tensionCompareOpen}
            onChange={(e) => set({ tensionCompareOpen: e.target.checked })}
          />
          Show tension vs angle comparison
        </label>
      </div>
    </div>
  );
}
