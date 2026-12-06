'use client';

import type {
  DeckStainFieldErrors,
  DeckStainInput,
  DeckStainResult,
  LengthUnit,
  RailingMode,
  StepsMode,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'h-11 w-[5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: DeckStainInput;
  errors: DeckStainFieldErrors;
  result: DeckStainResult | null;
  onChange: (input: DeckStainInput) => void;
}

function UnitSelect({
  value,
  onChange,
  label,
}: {
  value: LengthUnit;
  onChange: (u: LengthUnit) => void;
  label: string;
}) {
  return (
    <select
      className={unitClass}
      value={value}
      aria-label={label}
      onChange={(e) => onChange(e.target.value as LengthUnit)}
    >
      <option value="ft">ft</option>
      <option value="in">in</option>
      <option value="m">m</option>
      <option value="cm">cm</option>
    </select>
  );
}

export function DeckStainForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DeckStainInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate deck stain from floor area plus optional railing and steps.
        Default coverage is 175 ft² per US gallon.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="ds-fl">
            Floor length
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="ds-fl"
                className={inputClass}
                inputMode="decimal"
                value={input.floorLength}
                onChange={(e) => set({ floorLength: e.target.value })}
                aria-invalid={Boolean(errors.floorLength)}
                autoComplete="off"
              />
            </div>
            <UnitSelect
              value={input.floorUnit}
              label="Floor unit"
              onChange={(u) => set({ floorUnit: u })}
            />
          </div>
          {errors.floorLength ? (
            <p className="mt-1 text-xs text-rose-600">{errors.floorLength}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ds-fw">
            Floor width
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="ds-fw"
                className={inputClass}
                inputMode="decimal"
                value={input.floorWidth}
                onChange={(e) => set({ floorWidth: e.target.value })}
                aria-invalid={Boolean(errors.floorWidth)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.floorUnit}
            </span>
          </div>
          {errors.floorWidth ? (
            <p className="mt-1 text-xs text-rose-600">{errors.floorWidth}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="ds-rail-mode">
          Include railing
        </label>
        <select
          id="ds-rail-mode"
          className={selectClass}
          value={input.railingMode}
          onChange={(e) =>
            set({ railingMode: e.target.value as RailingMode })
          }
        >
          <option value="none">No railing</option>
          <option value="with">With railing</option>
          <option value="custom">Custom area</option>
        </select>
      </div>

      {input.railingMode === 'with' ? (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="ds-rl">
              Railing length
            </label>
            <div className="flex gap-2">
              <div className={shellClass}>
                <input
                  id="ds-rl"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.railingLength}
                  onChange={(e) => set({ railingLength: e.target.value })}
                  aria-invalid={Boolean(errors.railingLength)}
                  autoComplete="off"
                />
              </div>
              <UnitSelect
                value={input.railingUnit}
                label="Railing unit"
                onChange={(u) => set({ railingUnit: u })}
              />
            </div>
            {errors.railingLength ? (
              <p className="mt-1 text-xs text-rose-600">{errors.railingLength}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ds-rh">
              Railing height
            </label>
            <div className={shellClass}>
              <input
                id="ds-rh"
                className={inputClass}
                inputMode="decimal"
                value={input.railingHeight}
                onChange={(e) => set({ railingHeight: e.target.value })}
                aria-invalid={Boolean(errors.railingHeight)}
                autoComplete="off"
              />
            </div>
            {errors.railingHeight ? (
              <p className="mt-1 text-xs text-rose-600">{errors.railingHeight}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      {input.railingMode === 'custom' ? (
        <div>
          <label className={labelClass} htmlFor="ds-custom-rail">
            Custom railing area
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="ds-custom-rail"
                className={inputClass}
                inputMode="decimal"
                value={input.customRailingArea}
                onChange={(e) => set({ customRailingArea: e.target.value })}
                aria-invalid={Boolean(errors.customRailingArea)}
                autoComplete="off"
              />
            </div>
            <select
              className={unitClass}
              value={input.customRailingUnit}
              aria-label="Custom railing area unit"
              onChange={(e) =>
                set({
                  customRailingUnit: e.target.value as DeckStainInput['customRailingUnit'],
                })
              }
            >
              <option value="ft2">ft²</option>
              <option value="m2">m²</option>
            </select>
          </div>
          {errors.customRailingArea ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.customRailingArea}
            </p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="ds-steps-mode">
          Include steps
        </label>
        <select
          id="ds-steps-mode"
          className={selectClass}
          value={input.stepsMode}
          onChange={(e) => set({ stepsMode: e.target.value as StepsMode })}
        >
          <option value="none">No steps</option>
          <option value="with">With steps</option>
        </select>
      </div>

      {input.stepsMode === 'with' ? (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="ds-sc">
              Number of steps
            </label>
            <div className={shellClass}>
              <input
                id="ds-sc"
                className={inputClass}
                inputMode="numeric"
                value={input.stepCount}
                onChange={(e) => set({ stepCount: e.target.value })}
                aria-invalid={Boolean(errors.stepCount)}
                autoComplete="off"
              />
            </div>
            {errors.stepCount ? (
              <p className="mt-1 text-xs text-rose-600">{errors.stepCount}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ds-sw">
              Step width
            </label>
            <div className="flex gap-2">
              <div className={shellClass}>
                <input
                  id="ds-sw"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.stepWidth}
                  onChange={(e) => set({ stepWidth: e.target.value })}
                  aria-invalid={Boolean(errors.stepWidth)}
                  autoComplete="off"
                />
              </div>
              <UnitSelect
                value={input.stepUnit}
                label="Step unit"
                onChange={(u) => set({ stepUnit: u })}
              />
            </div>
            {errors.stepWidth ? (
              <p className="mt-1 text-xs text-rose-600">{errors.stepWidth}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="ds-coats">
            Number of coats
          </label>
          <div className={shellClass}>
            <input
              id="ds-coats"
              className={inputClass}
              inputMode="decimal"
              value={input.coats}
              onChange={(e) => set({ coats: e.target.value })}
              aria-invalid={Boolean(errors.coats)}
              autoComplete="off"
            />
          </div>
          {errors.coats ? (
            <p className="mt-1 text-xs text-rose-600">{errors.coats}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ds-cov">
            Coverage factor
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="ds-cov"
                className={inputClass}
                inputMode="decimal"
                value={input.coverage}
                onChange={(e) => set({ coverage: e.target.value })}
                aria-invalid={Boolean(errors.coverage)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center whitespace-nowrap text-xs text-muted-foreground">
              ft²/gal
            </span>
          </div>
          {errors.coverage ? (
            <p className="mt-1 text-xs text-rose-600">{errors.coverage}</p>
          ) : null}
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-accent">
        <input
          type="checkbox"
          checked={input.showElementAreas}
          onChange={(e) => set({ showElementAreas: e.target.checked })}
        />
        Show areas of each element
      </label>

      {input.showElementAreas && result ? (
        <div className="rounded-lg border border-border px-3 py-2 text-sm">
          <div className={resultRowClass}>
            <span className="text-muted-foreground">Floor area</span>
            <span className="tabular-nums">{result.floorAreaFt2} ft²</span>
          </div>
          <div className={resultRowClass}>
            <span className="text-muted-foreground">Railing area</span>
            <span className="tabular-nums">{result.railingAreaFt2} ft²</span>
          </div>
          <div className={resultRowClass}>
            <span className="text-muted-foreground">Steps area</span>
            <span className="tabular-nums">{result.stepsAreaFt2} ft²</span>
          </div>
        </div>
      ) : null}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total deck area</span>
          <span className="text-sm font-semibold tabular-nums text-accent">
            {result ? `${result.totalAreaFt2} ft²` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Stain needed</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result
              ? `${result.gallons} US gal (${result.liters} L)`
              : '—'}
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
