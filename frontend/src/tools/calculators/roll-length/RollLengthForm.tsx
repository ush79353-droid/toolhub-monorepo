'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  DIAMETER_UNIT_LABELS,
  LENGTH_UNIT_LABELS,
  MATERIAL_PRESET_LABELS,
  SOLVE_TARGET_LABELS,
  THICKNESS_UNIT_LABELS,
  type DensityUnit,
  type DiameterUnit,
  type LengthUnit,
  type MaterialPreset,
  type RollLengthFieldErrors,
  type RollLengthInput,
  type RollLengthResult,
  type SolveTarget,
  type ThicknessUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

function FieldShell({
  error,
  children,
}: {
  error?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
        error ? 'border-rose-400' : ''
      }`}
    >
      {children}
    </div>
  );
}

interface Props {
  input: RollLengthInput;
  errors: RollLengthFieldErrors;
  result: RollLengthResult | null;
  onChange: (next: RollLengthInput) => void;
}

export function RollLengthForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<RollLengthInput>) =>
    onChange({ ...input, ...patch });

  const solved = (target: SolveTarget) => input.solveTarget === target;

  const displayValue = (
    field: 'outer' | 'inner' | 'thickness' | 'length'
  ): string => {
    if (!result) {
      if (field === 'outer') return input.outerDiameter;
      if (field === 'inner') return input.innerDiameter;
      if (field === 'thickness') return input.thickness;
      return input.length;
    }
    const b = result.breakdown;
    if (solved('outer') && field === 'outer')
      return String(Number(b.outerDisplay.toPrecision(8)));
    if (solved('inner') && field === 'inner')
      return String(Number(b.innerDisplay.toPrecision(8)));
    if (solved('thickness') && field === 'thickness')
      return String(Number(b.thicknessDisplay.toPrecision(8)));
    if (solved('length') && field === 'length')
      return String(Number(b.lengthDisplay.toPrecision(8)));
    if (field === 'outer') return input.outerDiameter;
    if (field === 'inner') return input.innerDiameter;
    if (field === 'thickness') return input.thickness;
    return input.length;
  };

  return (
    <div className="space-y-4">
      <div>
        <label className={labelClass} htmlFor="rl-mode">
          Calculate
          <InfoTooltip content="Choose which variable to solve. The other three are inputs." />
        </label>
        <select
          id="rl-mode"
          className={`${selectClass} w-full`}
          value={input.solveTarget}
          onChange={(e) =>
            set({ solveTarget: e.target.value as SolveTarget })
          }
        >
          {(Object.keys(SOLVE_TARGET_LABELS) as SolveTarget[]).map((k) => (
            <option key={k} value={k}>
              {SOLVE_TARGET_LABELS[k]}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="rl-mat">
          Material (optional)
        </label>
        <select
          id="rl-mat"
          className={`${selectClass} w-full`}
          value={input.material}
          onChange={(e) =>
            set({ material: e.target.value as MaterialPreset })
          }
        >
          {(Object.keys(MATERIAL_PRESET_LABELS) as MaterialPreset[]).map(
            (k) => (
              <option key={k} value={k}>
                {MATERIAL_PRESET_LABELS[k]}
              </option>
            )
          )}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">
          Presets are labels only — enter the actual measured thickness.
        </p>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {/* Outer diameter */}
      <div>
        <label className={labelClass} htmlFor="rl-outer">
          Outer diameter (D)
          {solved('outer') ? (
            <span className="text-xs font-normal text-muted-foreground">
              (calculated)
            </span>
          ) : null}
        </label>
        <div className="flex gap-2">
          <FieldShell error={errors.outerDiameter}>
            <input
              id="rl-outer"
              className={inputClass}
              inputMode="decimal"
              readOnly={solved('outer')}
              value={displayValue('outer')}
              onChange={(e) => {
                if (!solved('outer')) set({ outerDiameter: e.target.value });
              }}
            />
          </FieldShell>
          <select
            aria-label="Outer diameter unit"
            className={`${selectClass} w-20 shrink-0`}
            value={input.outerUnit}
            onChange={(e) =>
              set({ outerUnit: e.target.value as DiameterUnit })
            }
          >
            {(Object.keys(DIAMETER_UNIT_LABELS) as DiameterUnit[]).map(
              (u) => (
                <option key={u} value={u}>
                  {DIAMETER_UNIT_LABELS[u]}
                </option>
              )
            )}
          </select>
        </div>
        {errors.outerDiameter ? (
          <p className="mt-1 text-xs text-rose-600">{errors.outerDiameter}</p>
        ) : null}
      </div>

      {/* Inner diameter */}
      <div>
        <label className={labelClass} htmlFor="rl-inner">
          Inner diameter (d)
          {solved('inner') ? (
            <span className="text-xs font-normal text-muted-foreground">
              (calculated)
            </span>
          ) : null}
        </label>
        <div className="flex gap-2">
          <FieldShell error={errors.innerDiameter}>
            <input
              id="rl-inner"
              className={inputClass}
              inputMode="decimal"
              readOnly={solved('inner')}
              value={displayValue('inner')}
              onChange={(e) => {
                if (!solved('inner')) set({ innerDiameter: e.target.value });
              }}
            />
          </FieldShell>
          <select
            aria-label="Inner diameter unit"
            className={`${selectClass} w-20 shrink-0`}
            value={input.innerUnit}
            onChange={(e) =>
              set({ innerUnit: e.target.value as DiameterUnit })
            }
          >
            {(Object.keys(DIAMETER_UNIT_LABELS) as DiameterUnit[]).map(
              (u) => (
                <option key={u} value={u}>
                  {DIAMETER_UNIT_LABELS[u]}
                </option>
              )
            )}
          </select>
        </div>
        {errors.innerDiameter ? (
          <p className="mt-1 text-xs text-rose-600">{errors.innerDiameter}</p>
        ) : null}
      </div>

      {/* Thickness */}
      <div>
        <label className={labelClass} htmlFor="rl-thick">
          Material thickness (T)
          {solved('thickness') ? (
            <span className="text-xs font-normal text-muted-foreground">
              (calculated)
            </span>
          ) : null}
        </label>
        <div className="flex gap-2">
          <FieldShell error={errors.thickness}>
            <input
              id="rl-thick"
              className={inputClass}
              inputMode="decimal"
              readOnly={solved('thickness')}
              value={displayValue('thickness')}
              onChange={(e) => {
                if (!solved('thickness')) set({ thickness: e.target.value });
              }}
            />
          </FieldShell>
          <select
            aria-label="Thickness unit"
            className={`${selectClass} w-20 shrink-0`}
            value={input.thicknessUnit}
            onChange={(e) =>
              set({ thicknessUnit: e.target.value as ThicknessUnit })
            }
          >
            {(Object.keys(THICKNESS_UNIT_LABELS) as ThicknessUnit[]).map(
              (u) => (
                <option key={u} value={u}>
                  {THICKNESS_UNIT_LABELS[u]}
                </option>
              )
            )}
          </select>
        </div>
        {errors.thickness ? (
          <p className="mt-1 text-xs text-rose-600">{errors.thickness}</p>
        ) : null}
      </div>

      {/* Length */}
      <div>
        <label className={labelClass} htmlFor="rl-len">
          Material length (L)
          {solved('length') ? (
            <span className="text-xs font-normal text-muted-foreground">
              (calculated)
            </span>
          ) : null}
        </label>
        <div className="flex gap-2">
          <FieldShell error={errors.length}>
            <input
              id="rl-len"
              className={inputClass}
              inputMode="decimal"
              readOnly={solved('length')}
              value={displayValue('length')}
              onChange={(e) => {
                if (!solved('length')) set({ length: e.target.value });
              }}
            />
          </FieldShell>
          <select
            aria-label="Length unit"
            className={`${selectClass} w-20 shrink-0`}
            value={input.lengthUnit}
            onChange={(e) =>
              set({ lengthUnit: e.target.value as LengthUnit })
            }
          >
            {(Object.keys(LENGTH_UNIT_LABELS) as LengthUnit[]).map((u) => (
              <option key={u} value={u}>
                {LENGTH_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        {errors.length ? (
          <p className="mt-1 text-xs text-rose-600">{errors.length}</p>
        ) : null}
      </div>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-border"
          checked={input.showOptional}
          onChange={(e) => set({ showOptional: e.target.checked })}
        />
        Optional width &amp; density (volume / mass)
      </label>
      {input.showOptional ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="rl-width">
              Roll width (W)
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.width}>
                <input
                  id="rl-width"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.width}
                  onChange={(e) => set({ width: e.target.value })}
                />
              </FieldShell>
              <select
                aria-label="Width unit"
                className={`${selectClass} w-20 shrink-0`}
                value={input.widthUnit}
                onChange={(e) =>
                  set({ widthUnit: e.target.value as DiameterUnit })
                }
              >
                {(Object.keys(DIAMETER_UNIT_LABELS) as DiameterUnit[]).map(
                  (u) => (
                    <option key={u} value={u}>
                      {DIAMETER_UNIT_LABELS[u]}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
          <div>
            <label className={labelClass} htmlFor="rl-dens">
              Density (ρ)
            </label>
            <div className="flex gap-2">
              <FieldShell error={errors.density}>
                <input
                  id="rl-dens"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.density}
                  onChange={(e) => set({ density: e.target.value })}
                />
              </FieldShell>
              <select
                aria-label="Density unit"
                className={`${selectClass} w-28 shrink-0`}
                value={input.densityUnit}
                onChange={(e) =>
                  set({ densityUnit: e.target.value as DensityUnit })
                }
              >
                <option value="kg_m3">kg/m³</option>
                <option value="g_cm3">g/cm³</option>
              </select>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              No default density — enter your material value.
            </p>
          </div>
        </div>
      ) : null}
    </div>
  );
}
