'use client';

import {
  CLAY_PRESET_LABELS,
  CLAY_PRESET_SHRINKAGE,
  EXAMPLE_PRESETS,
  LENGTH_UNIT_LABELS,
  type CalcMode,
  type ClayPreset,
  type ClayShrinkageFieldErrors,
  type ClayShrinkageInput,
  type LengthUnit,
} from './types';
import { convertLength } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: ClayShrinkageInput;
  errors: ClayShrinkageFieldErrors;
  onChange: (next: ClayShrinkageInput) => void;
}

export function ClayShrinkageForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<ClayShrinkageInput>) =>
    onChange({ ...input, ...patch });

  const changeUnit = (nextUnit: LengthUnit) => {
    const convertField = (raw: string) => {
      const n = Number(raw.trim());
      if (!raw.trim() || !Number.isFinite(n)) return raw;
      return String(
        Math.round(convertLength(n, input.unit, nextUnit) * 1e8) / 1e8
      );
    };
    set({
      unit: nextUnit,
      length: convertField(input.length),
      height: convertField(input.height),
      width: convertField(input.width),
    });
  };

  const applyPreset = (preset: ClayPreset) => {
    const indicative = CLAY_PRESET_SHRINKAGE[preset];
    set({
      clayPreset: preset,
      shrinkagePct:
        indicative != null ? String(indicative) : input.shrinkagePct,
      useCombinedStages: false,
    });
  };

  const dimLabel =
    input.mode === 'originalToFinal' ? 'Original' : 'Desired final';

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate how clay dimensions change with linear shrinkage. Prefer your
        clay maker&apos;s percentage or a measured test tile over generic
        presets.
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

      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Calculation mode"
      >
        {(
          [
            ['originalToFinal', 'Original → Final'],
            ['finalToOriginal', 'Final → Original'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={input.mode === value}
            className={`h-10 rounded-lg border px-3 text-xs font-medium sm:text-sm ${
              input.mode === value
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent'
            }`}
            onClick={() => set({ mode: value as CalcMode })}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <p className="text-sm font-semibold text-accent">
            {dimLabel} dimensions
          </p>
          <div>
            <label className={labelClass} htmlFor="clay-unit">
              Unit
            </label>
            <select
              id="clay-unit"
              className="h-11 rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
              value={input.unit}
              onChange={(e) => changeUnit(e.target.value as LengthUnit)}
            >
              {(Object.keys(LENGTH_UNIT_LABELS) as LengthUnit[]).map((u) => (
                <option key={u} value={u}>
                  {LENGTH_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {(
            [
              ['length', 'Length', input.length, errors.length],
              ['width', 'Width', input.width, errors.width],
              ['height', 'Height', input.height, errors.height],
            ] as const
          ).map(([key, label, value, err]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`clay-${key}`}>
                {dimLabel} {label}
              </label>
              <input
                id={`clay-${key}`}
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className={inputClass}
                value={value}
                onChange={(e) => set({ [key]: e.target.value })}
              />
              {err ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {err}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="clay-preset">
          Clay type (optional illustrative preset)
        </label>
        <select
          id="clay-preset"
          className={inputClass}
          value={input.clayPreset}
          onChange={(e) => applyPreset(e.target.value as ClayPreset)}
        >
          {(Object.keys(CLAY_PRESET_LABELS) as ClayPreset[]).map((p) => (
            <option key={p} value={p}>
              {CLAY_PRESET_LABELS[p]}
            </option>
          ))}
        </select>
        <p className={hintClass}>
          Presets only suggest a starting percentage. Bodies, moisture, and
          firing schedules vary widely — use manufacturer or test data when
          possible.
        </p>

        {!input.useCombinedStages ? (
          <div className="mt-3">
            <label className={labelClass} htmlFor="clay-shrink">
              Clay shrinkage (%)
            </label>
            <input
              id="clay-shrink"
              type="number"
              inputMode="decimal"
              min={0}
              max={99.99}
              step="any"
              className={inputClass}
              value={input.shrinkagePct}
              onChange={(e) =>
                set({
                  shrinkagePct: e.target.value,
                  clayPreset: 'custom',
                })
              }
            />
            {errors.shrinkagePct ? (
              <p className="mt-1 text-xs text-destructive" role="alert">
                {errors.shrinkagePct}
              </p>
            ) : (
              <p className={hintClass}>
                Linear shrinkage 0% ≤ S &lt; 100%. Not the same as volumetric
                shrinkage.
              </p>
            )}
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          aria-expanded={input.stagesOpen}
          onClick={() => set({ stagesOpen: !input.stagesOpen })}
        >
          Shrinkage by stage (drying + firing)
          <span aria-hidden>{input.stagesOpen ? '−' : '+'}</span>
        </button>
        {input.stagesOpen ? (
          <div className="mt-3 space-y-3">
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-border"
                checked={input.useCombinedStages}
                onChange={(e) =>
                  set({ useCombinedStages: e.target.checked })
                }
              />
              Use combined drying × firing shrinkage
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="clay-dry">
                  Drying shrinkage (%)
                </label>
                <input
                  id="clay-dry"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.dryingPct}
                  onChange={(e) => set({ dryingPct: e.target.value })}
                />
                {errors.dryingPct ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.dryingPct}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="clay-fire">
                  Firing shrinkage (% of dried)
                </label>
                <input
                  id="clay-fire"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.firingPct}
                  onChange={(e) => set({ firingPct: e.target.value })}
                />
                {errors.firingPct ? (
                  <p className="mt-1 text-xs text-destructive" role="alert">
                    {errors.firingPct}
                  </p>
                ) : (
                  <p className={hintClass}>
                    Combined multiplicatively — not 6%+7%.
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          aria-expanded={input.testOpen}
          onClick={() => set({ testOpen: !input.testOpen })}
        >
          Test-tile shrinkage measurement
          <span aria-hidden>{input.testOpen ? '−' : '+'}</span>
        </button>
        {input.testOpen ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="clay-test-unit">
                Test lengths unit
              </label>
              <select
                id="clay-test-unit"
                className={inputClass}
                value={input.testUnit}
                onChange={(e) =>
                  set({ testUnit: e.target.value as LengthUnit })
                }
              >
                {(Object.keys(LENGTH_UNIT_LABELS) as LengthUnit[]).map(
                  (u) => (
                    <option key={u} value={u}>
                      {LENGTH_UNIT_LABELS[u]}
                    </option>
                  )
                )}
              </select>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {(
                [
                  [
                    'testOriginal',
                    'Original',
                    input.testOriginal,
                    errors.testOriginal,
                  ],
                  [
                    'testDried',
                    'Dried',
                    input.testDried,
                    errors.testDried,
                  ],
                  [
                    'testFired',
                    'Fired',
                    input.testFired,
                    errors.testFired,
                  ],
                ] as const
              ).map(([key, label, value, err]) => (
                <div key={key}>
                  <label className={labelClass} htmlFor={`clay-${key}`}>
                    {label}
                  </label>
                  <input
                    id={`clay-${key}`}
                    type="number"
                    inputMode="decimal"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={value}
                    onChange={(e) => set({ [key]: e.target.value })}
                  />
                  {err ? (
                    <p className="mt-1 text-xs text-destructive" role="alert">
                      {err}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
            <p className={hintClass}>
              Drying % uses original; firing % uses dried length; total uses
              original → fired.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
