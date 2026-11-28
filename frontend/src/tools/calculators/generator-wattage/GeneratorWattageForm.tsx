'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { toWatts, fromWatts } from './calculation';
import {
  APPLIANCE_PRESETS,
  MARGIN_OPTIONS,
  MAX_APPLIANCES,
  POWER_UNIT_LABELS,
  STARTING_BEHAVIOR_LABELS,
  createAppliance,
  type GeneratorApplianceInput,
  type GeneratorFieldErrors,
  type GeneratorSizingResult,
  type GeneratorWattageInput,
  type PowerUnit,
  type StartingBehavior,
  type StartupMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';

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

function parseFinite(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

interface Props {
  input: GeneratorWattageInput;
  errors: GeneratorFieldErrors;
  result: GeneratorSizingResult | null;
  onChange: (next: GeneratorWattageInput) => void;
}

export function GeneratorWattageForm({
  input,
  errors,
  result: _result,
  onChange,
}: Props) {
  void _result;
  const set = (patch: Partial<GeneratorWattageInput>) =>
    onChange({ ...input, ...patch });

  const updateApp = (
    id: string,
    patch: Partial<GeneratorApplianceInput>,
  ) => {
    set({
      appliances: input.appliances.map((a) =>
        a.id === id ? { ...a, ...patch } : a,
      ),
    });
  };

  const switchPowerUnit = (
    id: string,
    field: 'running' | 'starting',
    next: PowerUnit,
  ) => {
    const app = input.appliances.find((a) => a.id === id);
    if (!app) return;
    if (field === 'running') {
      if (next === app.runningUnit) return;
      const n = parseFinite(app.runningPower);
      if (n == null) {
        updateApp(id, { runningUnit: next });
        return;
      }
      const watts = toWatts(n, app.runningUnit);
      updateApp(id, {
        runningUnit: next,
        runningPower: String(Number(fromWatts(watts, next).toPrecision(10))),
      });
    } else {
      if (next === app.startingUnit) return;
      const n = parseFinite(app.startingPower);
      if (n == null) {
        updateApp(id, { startingUnit: next });
        return;
      }
      const watts = toWatts(n, app.startingUnit);
      updateApp(id, {
        startingUnit: next,
        startingPower: String(Number(fromWatts(watts, next).toPrecision(10))),
      });
    }
  };

  const applyPreset = (id: string, presetName: string) => {
    const preset = APPLIANCE_PRESETS.find((p) => p.name === presetName);
    if (!preset) return;
    updateApp(id, {
      name: preset.name,
      runningPower: String(preset.runningWatts),
      runningUnit: 'W',
      startingPower: String(preset.startingWatts),
      startingUnit: 'W',
      startingBehavior: preset.startingBehavior,
    });
  };

  const addAppliance = () => {
    if (input.appliances.length >= MAX_APPLIANCES) return;
    set({
      appliances: [
        ...input.appliances,
        createAppliance({ name: `Appliance ${input.appliances.length + 1}` }),
      ],
    });
  };

  const removeAppliance = (id: string) => {
    set({ appliances: input.appliances.filter((a) => a.id !== id) });
  };

  const duplicateAppliance = (id: string) => {
    if (input.appliances.length >= MAX_APPLIANCES) return;
    const src = input.appliances.find((a) => a.id === id);
    if (!src) return;
    const { id: _id, ...rest } = src;
    void _id;
    set({
      appliances: [
        ...input.appliances,
        createAppliance({ ...rest, name: `${src.name} (copy)` }),
      ],
    });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Enter each appliance’s running watts and total starting/surge watts
        (not the extra above running). Only enabled appliances count toward the
        simultaneous load. Presets are illustrative — prefer nameplate data.
      </p>

      {input.appliances.map((app, index) => {
        const rowErr = errors.appliances?.[app.id] ?? {};
        return (
          <section
            key={app.id}
            className={sectionClass}
            aria-labelledby={`gen-ap-${app.id}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                id={`gen-ap-${app.id}`}
                className="text-sm font-semibold text-accent"
              >
                Appliance #{index + 1}
              </h3>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="text-xs font-medium text-primary underline"
                  onClick={() => duplicateAppliance(app.id)}
                  disabled={input.appliances.length >= MAX_APPLIANCES}
                >
                  Duplicate
                </button>
                <button
                  type="button"
                  className="text-xs font-medium text-rose-600 underline"
                  onClick={() => removeAppliance(app.id)}
                >
                  Remove
                </button>
              </div>
            </div>

            <div className="mt-3 space-y-3">
              <div>
                <label className={labelClass} htmlFor={`preset-${app.id}`}>
                  Preset (optional)
                </label>
                <select
                  id={`preset-${app.id}`}
                  className={selectClass}
                  defaultValue=""
                  onChange={(e) => {
                    if (e.target.value) applyPreset(app.id, e.target.value);
                    e.target.value = '';
                  }}
                >
                  <option value="">Select a common appliance…</option>
                  {APPLIANCE_PRESETS.map((p) => (
                    <option key={p.name} value={p.name}>
                      {p.name} ({p.runningWatts}/{p.startingWatts} W)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass} htmlFor={`name-${app.id}`}>
                  Appliance name
                </label>
                <FieldShell error={rowErr.name}>
                  <input
                    id={`name-${app.id}`}
                    className={inputClass}
                    value={app.name}
                    onChange={(e) => updateApp(app.id, { name: e.target.value })}
                  />
                </FieldShell>
                {rowErr.name ? (
                  <p className="mt-1 text-xs text-rose-600">{rowErr.name}</p>
                ) : null}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor={`run-${app.id}`}>
                    Rated / running watts
                    <InfoTooltip content="Continuous power while the appliance is operating normally." />
                  </label>
                  <div className="grid grid-cols-[1fr_auto] gap-2">
                    <FieldShell error={rowErr.runningPower}>
                      <input
                        id={`run-${app.id}`}
                        className={inputClass}
                        inputMode="decimal"
                        value={app.runningPower}
                        onChange={(e) =>
                          updateApp(app.id, { runningPower: e.target.value })
                        }
                      />
                    </FieldShell>
                    <select
                      className={`${selectClass} w-[5.5rem]`}
                      aria-label="Running power unit"
                      value={app.runningUnit}
                      onChange={(e) =>
                        switchPowerUnit(
                          app.id,
                          'running',
                          e.target.value as PowerUnit,
                        )
                      }
                    >
                      {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map(
                        (u) => (
                          <option key={u} value={u}>
                            {POWER_UNIT_LABELS[u]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                  {rowErr.runningPower ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {rowErr.runningPower}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label className={labelClass} htmlFor={`start-${app.id}`}>
                    Starting / surge watts (total)
                    <InfoTooltip content="Enter total watts at startup, not the extra above running. Extra surge = max(0, start − run)." />
                  </label>
                  <div className="grid grid-cols-[1fr_auto] gap-2">
                    <FieldShell error={rowErr.startingPower}>
                      <input
                        id={`start-${app.id}`}
                        className={inputClass}
                        inputMode="decimal"
                        value={app.startingPower}
                        onChange={(e) =>
                          updateApp(app.id, { startingPower: e.target.value })
                        }
                      />
                    </FieldShell>
                    <select
                      className={`${selectClass} w-[5.5rem]`}
                      aria-label="Starting power unit"
                      value={app.startingUnit}
                      onChange={(e) =>
                        switchPowerUnit(
                          app.id,
                          'starting',
                          e.target.value as PowerUnit,
                        )
                      }
                    >
                      {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map(
                        (u) => (
                          <option key={u} value={u}>
                            {POWER_UNIT_LABELS[u]}
                          </option>
                        ),
                      )}
                    </select>
                  </div>
                  {rowErr.startingPower ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {rowErr.startingPower}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor={`qty-${app.id}`}>
                    Quantity
                  </label>
                  <FieldShell error={rowErr.quantity}>
                    <input
                      id={`qty-${app.id}`}
                      className={inputClass}
                      inputMode="numeric"
                      value={app.quantity}
                      onChange={(e) =>
                        updateApp(app.id, { quantity: e.target.value })
                      }
                    />
                  </FieldShell>
                  {rowErr.quantity ? (
                    <p className="mt-1 text-xs text-rose-600">{rowErr.quantity}</p>
                  ) : null}
                </div>
                <div>
                  <label className={labelClass} htmlFor={`beh-${app.id}`}>
                    Starting surge behavior
                  </label>
                  <select
                    id={`beh-${app.id}`}
                    className={selectClass}
                    value={app.startingBehavior}
                    onChange={(e) =>
                      updateApp(app.id, {
                        startingBehavior: e.target.value as StartingBehavior,
                      })
                    }
                  >
                    {(
                      Object.keys(STARTING_BEHAVIOR_LABELS) as StartingBehavior[]
                    ).map((b) => (
                      <option key={b} value={b}>
                        {STARTING_BEHAVIOR_LABELS[b]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {app.startingBehavior === 'custom' ? (
                <div>
                  <label className={labelClass} htmlFor={`mult-${app.id}`}>
                    Custom starting multiplier
                  </label>
                  <FieldShell error={rowErr.customMultiplier}>
                    <input
                      id={`mult-${app.id}`}
                      className={inputClass}
                      inputMode="decimal"
                      value={app.customMultiplier}
                      onChange={(e) =>
                        updateApp(app.id, {
                          customMultiplier: e.target.value,
                        })
                      }
                    />
                  </FieldShell>
                  {rowErr.customMultiplier ? (
                    <p className="mt-1 text-xs text-rose-600">
                      {rowErr.customMultiplier}
                    </p>
                  ) : null}
                </div>
              ) : null}

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex items-center gap-2 text-sm text-accent">
                  <input
                    type="checkbox"
                    checked={app.enabled}
                    onChange={(e) =>
                      updateApp(app.id, { enabled: e.target.checked })
                    }
                  />
                  Include in simultaneous running load
                </label>
                <div>
                  <label className={labelClass} htmlFor={`grp-${app.id}`}>
                    Startup group
                    <InfoTooltip content="Used when startup mode is “simultaneous by group”. Appliances in the same group can start together." />
                  </label>
                  <FieldShell error={rowErr.startupGroup}>
                    <input
                      id={`grp-${app.id}`}
                      className={inputClass}
                      value={app.startupGroup}
                      onChange={(e) =>
                        updateApp(app.id, { startupGroup: e.target.value })
                      }
                    />
                  </FieldShell>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent hover:bg-muted/20 disabled:opacity-50"
          onClick={addAppliance}
          disabled={input.appliances.length >= MAX_APPLIANCES}
        >
          Add appliance
        </button>
        <button
          type="button"
          className="h-10 rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent hover:bg-muted/20"
          onClick={() => set({ appliances: [] })}
        >
          Clear all appliances
        </button>
      </div>

      <section className={sectionClass} aria-labelledby="gen-sizing">
        <h3 id="gen-sizing" className="text-sm font-semibold text-accent">
          Generator sizing settings
        </h3>
        <div className="mt-3 space-y-3">
          <div>
            <label className={labelClass} htmlFor="startup-mode">
              Startup scenario
            </label>
            <select
              id="startup-mode"
              className={selectClass}
              value={input.startupMode}
              onChange={(e) =>
                set({ startupMode: e.target.value as StartupMode })
              }
            >
              <option value="staggered">
                Staggered (largest single additional surge)
              </option>
              <option value="group">
                Simultaneous by startup group (max group)
              </option>
            </select>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="run-margin">
                Running safety margin
              </label>
              <select
                id="run-margin"
                className={selectClass}
                value={input.runningMarginPercent}
                onChange={(e) =>
                  set({ runningMarginPercent: e.target.value })
                }
              >
                {MARGIN_OPTIONS.map((m) => (
                  <option key={m} value={String(m)}>
                    {m}%
                  </option>
                ))}
              </select>
              {errors.runningMarginPercent ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.runningMarginPercent}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="surge-margin">
                Surge safety margin
                <InfoTooltip content="Applied to estimated peak starting load. Not a substitute for manufacturer requirements." />
              </label>
              <select
                id="surge-margin"
                className={selectClass}
                value={input.surgeMarginPercent}
                onChange={(e) => set({ surgeMarginPercent: e.target.value })}
              >
                {MARGIN_OPTIONS.map((m) => (
                  <option key={m} value={String(m)}>
                    {m}%
                  </option>
                ))}
              </select>
              {errors.surgeMarginPercent ? (
                <p className="mt-1 text-xs text-rose-600">
                  {errors.surgeMarginPercent}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="pf">
              Assumed power factor (for kVA)
            </label>
            <FieldShell error={errors.powerFactor}>
              <input
                id="pf"
                className={inputClass}
                inputMode="decimal"
                value={input.powerFactor}
                onChange={(e) => set({ powerFactor: e.target.value })}
              />
            </FieldShell>
            <p className="mt-1 text-xs text-muted-foreground">
              Default 0.8 is illustrative only when manufacturer PF is unknown.
            </p>
            {errors.powerFactor ? (
              <p className="mt-1 text-xs text-rose-600">{errors.powerFactor}</p>
            ) : null}
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-labelledby="gen-options">
        <h3 id="gen-options" className="text-sm font-semibold text-accent">
          Optional analysis
        </h3>
        <div className="mt-3 space-y-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showCompatibility}
              onChange={(e) => set({ showCompatibility: e.target.checked })}
            />
            Check compatibility with an existing generator
          </label>
          {input.showCompatibility ? (
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="gen-run">
                  Generator running rating
                </label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <FieldShell error={errors.generatorRunning}>
                    <input
                      id="gen-run"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.generatorRunning}
                      onChange={(e) =>
                        set({ generatorRunning: e.target.value })
                      }
                    />
                  </FieldShell>
                  <select
                    className={`${selectClass} w-[5.5rem]`}
                    value={input.generatorRunningUnit}
                    onChange={(e) =>
                      set({
                        generatorRunningUnit: e.target.value as PowerUnit,
                      })
                    }
                  >
                    {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {POWER_UNIT_LABELS[u]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                {errors.generatorRunning ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.generatorRunning}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="gen-surge">
                  Generator surge rating
                </label>
                <div className="grid grid-cols-[1fr_auto] gap-2">
                  <FieldShell error={errors.generatorSurge}>
                    <input
                      id="gen-surge"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.generatorSurge}
                      onChange={(e) =>
                        set({ generatorSurge: e.target.value })
                      }
                    />
                  </FieldShell>
                  <select
                    className={`${selectClass} w-[5.5rem]`}
                    value={input.generatorSurgeUnit}
                    onChange={(e) =>
                      set({
                        generatorSurgeUnit: e.target.value as PowerUnit,
                      })
                    }
                  >
                    {(Object.keys(POWER_UNIT_LABELS) as PowerUnit[]).map(
                      (u) => (
                        <option key={u} value={u}>
                          {POWER_UNIT_LABELS[u]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
                {errors.generatorSurge ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.generatorSurge}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="gen-v">
                  Output voltage (optional)
                </label>
                <FieldShell error={errors.generatorVoltage}>
                  <input
                    id="gen-v"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.generatorVoltage}
                    onChange={(e) =>
                      set({ generatorVoltage: e.target.value })
                    }
                  />
                  <span className="pr-3 text-xs text-muted-foreground">V</span>
                </FieldShell>
              </div>
            </div>
          ) : null}

          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.showEnergy}
              onChange={(e) => set({ showEnergy: e.target.checked })}
            />
            Estimate electrical energy demand over time
          </label>
          {input.showEnergy ? (
            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className={labelClass} htmlFor="hrs">
                  Hours / day
                </label>
                <FieldShell error={errors.hoursPerDay}>
                  <input
                    id="hrs"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.hoursPerDay}
                    onChange={(e) => set({ hoursPerDay: e.target.value })}
                  />
                </FieldShell>
                {errors.hoursPerDay ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.hoursPerDay}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="days">
                  Days / month
                </label>
                <FieldShell error={errors.daysPerMonth}>
                  <input
                    id="days"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.daysPerMonth}
                    onChange={(e) => set({ daysPerMonth: e.target.value })}
                  />
                </FieldShell>
                {errors.daysPerMonth ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.daysPerMonth}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="duty">
                  Duty cycle %
                </label>
                <FieldShell error={errors.dutyCyclePercent}>
                  <input
                    id="duty"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.dutyCyclePercent}
                    onChange={(e) =>
                      set({ dutyCyclePercent: e.target.value })
                    }
                  />
                </FieldShell>
                {errors.dutyCyclePercent ? (
                  <p className="mt-1 text-xs text-rose-600">
                    {errors.dutyCyclePercent}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
