'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  COMFORT_CM,
  COMFORT_LABELS,
  LENGTH_UNIT_LABELS,
  PLACEMENT_LABELS,
  SOFA_CONFIG_LABELS,
  SOFA_TYPE_DEFAULTS_CM,
  SOFA_TYPE_LABELS,
  type ComfortSeat,
  type LengthUnit,
  type Placement,
  type SofaConfig,
  type SofaSizeFieldErrors,
  type SofaSizeInput,
  type SofaType,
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

interface Props {
  input: SofaSizeInput;
  errors: SofaSizeFieldErrors;
  onChange: (next: SofaSizeInput) => void;
}

export function SofaSizeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<SofaSizeInput>) =>
    onChange({ ...input, ...patch });

  const applyType = (sofaType: SofaType) => {
    const d = SOFA_TYPE_DEFAULTS_CM[sofaType];
    // Defaults are in cm — convert display if unit differs by leaving numeric as cm values when unit is cm; for other units convert roughly
    const factor =
      input.unit === 'cm'
        ? 1
        : input.unit === 'mm'
          ? 10
          : input.unit === 'm'
            ? 0.01
            : input.unit === 'in'
              ? 1 / 2.54
              : 1 / 30.48;
    const v = (cm: number) => String(Number((cm * factor).toPrecision(6)));
    set({
      sofaType,
      config: d.config,
      overallWidth: v(d.width),
      overallDepth: v(d.depth),
      overallHeight: v(d.height),
      seatHeight: v(d.seatHeight),
      seatDepth: v(d.seatDepth),
      armLeft: v(d.arm),
      armRight: v(d.arm),
      seats: String(d.seats),
    });
  };

  const isL =
    input.config === 'l_shaped' ||
    input.config === 'corner' ||
    input.sofaType === 'l_shaped';

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Planning estimates only — confirm against product specs and a delivery
        survey before purchase.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="ss-type">
            Sofa type
          </label>
          <select
            id="ss-type"
            className={selectClass}
            value={input.sofaType}
            onChange={(e) => applyType(e.target.value as SofaType)}
          >
            {(Object.keys(SOFA_TYPE_LABELS) as SofaType[]).map((k) => (
              <option key={k} value={k}>
                {SOFA_TYPE_LABELS[k]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="ss-cfg">
            Configuration
          </label>
          <select
            id="ss-cfg"
            className={selectClass}
            value={input.config}
            onChange={(e) =>
              set({ config: e.target.value as SofaConfig })
            }
          >
            {(Object.keys(SOFA_CONFIG_LABELS) as SofaConfig[]).map((k) => (
              <option key={k} value={k}>
                {SOFA_CONFIG_LABELS[k]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="ss-unit">
          Length unit
        </label>
        <select
          id="ss-unit"
          className={selectClass}
          value={input.unit}
          onChange={(e) => set({ unit: e.target.value as LengthUnit })}
        >
          {(Object.keys(LENGTH_UNIT_LABELS) as LengthUnit[]).map((u) => (
            <option key={u} value={u}>
              {LENGTH_UNIT_LABELS[u]}
            </option>
          ))}
        </select>
        <p className="mt-1 text-xs text-muted-foreground">
          Changing the unit label does not auto-convert typed numbers—re-enter
          or use type presets after switching.
        </p>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Sofa measurements</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {(
            [
              ['overallWidth', 'Overall width', errors.overallWidth],
              ['overallDepth', 'Overall depth', errors.overallDepth],
              ['overallHeight', 'Overall height', errors.overallHeight],
              ['seatHeight', 'Seat height', errors.seatHeight],
              ['seatDepth', 'Seat depth', errors.seatDepth],
              ['armLeft', 'Left armrest width', errors.armLeft],
              ['armRight', 'Right armrest width', errors.armRight],
              ['seats', 'Seating positions (N)', errors.seats],
            ] as const
          ).map(([key, label, err]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`ss-${key}`}>
                {label}
                {key === 'overallWidth' ? (
                  <InfoTooltip content="Outermost left to outermost right edge." />
                ) : null}
              </label>
              <FieldShell error={err}>
                <input
                  id={`ss-${key}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={input[key]}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
              </FieldShell>
              {err ? (
                <p className="mt-1 text-xs text-rose-600">{err}</p>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Seating comfort
        </h3>
        <div className="mt-3 space-y-3">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.useComfortPreset}
              onChange={(e) => set({ useComfortPreset: e.target.checked })}
            />
            Use comfort guideline for width per person
          </label>
          {input.useComfortPreset ? (
            <select
              className={selectClass}
              value={input.comfort}
              onChange={(e) => {
                const comfort = e.target.value as ComfortSeat;
                set({
                  comfort,
                  personWidth: String(COMFORT_CM[comfort]),
                });
              }}
              aria-label="Comfort seating"
            >
              {(Object.keys(COMFORT_LABELS) as ComfortSeat[]).map((k) => (
                <option key={k} value={k}>
                  {COMFORT_LABELS[k]} ({COMFORT_CM[k]} cm)
                </option>
              ))}
            </select>
          ) : (
            <div>
              <label className={labelClass} htmlFor="ss-pw">
                Desired width per person
              </label>
              <FieldShell error={errors.personWidth}>
                <input
                  id="ss-pw"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.personWidth}
                  onChange={(e) => set({ personWidth: e.target.value })}
                />
              </FieldShell>
            </div>
          )}
        </div>
      </section>

      {isL ? (
        <section className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            L-shaped / module footprint
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Area = A₁ + A₂ − overlap (avoid double-counting).
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {(
              [
                ['moduleAWidth', 'Module A width'],
                ['moduleADepth', 'Module A depth'],
                ['moduleBWidth', 'Module B width'],
                ['moduleBDepth', 'Module B depth'],
                ['overlapWidth', 'Overlap width'],
                ['overlapDepth', 'Overlap depth'],
              ] as const
            ).map(([key, label]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`ss-${key}`}>
                  {label}
                </label>
                <FieldShell>
                  <input
                    id={`ss-${key}`}
                    className={inputClass}
                    inputMode="decimal"
                    value={input[key]}
                    onChange={(e) => set({ [key]: e.target.value })}
                  />
                </FieldShell>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showRoom}
            onChange={(e) => set({ showRoom: e.target.checked })}
          />
          Room measurements &amp; fit
        </label>
        {input.showRoom ? (
          <div className="mt-3 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  ['roomLength', 'Room length', errors.roomLength],
                  ['roomWidth', 'Room width', errors.roomWidth],
                  ['roomHeight', 'Room height', undefined],
                  ['wallClearance', 'Desired wall clearance', errors.wallClearance],
                  ['walkingClearance', 'Walking clearance', undefined],
                  [
                    'otherFurnitureArea',
                    'Other furniture footprint (m²)',
                    undefined,
                  ],
                ] as const
              ).map(([key, label, err]) => (
                <div key={key}>
                  <label className={labelClass} htmlFor={`ss-${key}`}>
                    {label}
                  </label>
                  <FieldShell error={err}>
                    <input
                      id={`ss-${key}`}
                      className={inputClass}
                      inputMode="decimal"
                      value={input[key]}
                      onChange={(e) => set({ [key]: e.target.value })}
                    />
                  </FieldShell>
                  {err ? (
                    <p className="mt-1 text-xs text-rose-600">{err}</p>
                  ) : null}
                </div>
              ))}
            </div>
            <div>
              <label className={labelClass} htmlFor="ss-place">
                Placement
              </label>
              <select
                id="ss-place"
                className={selectClass}
                value={input.placement}
                onChange={(e) =>
                  set({ placement: e.target.value as Placement })
                }
              >
                {(Object.keys(PLACEMENT_LABELS) as Placement[]).map((k) => (
                  <option key={k} value={k}>
                    {PLACEMENT_LABELS[k]}
                  </option>
                ))}
              </select>
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-border"
                checked={input.rotateSofa}
                onChange={(e) => set({ rotateSofa: e.target.checked })}
              />
              Rotate sofa 90° in diagram (orientation B preview)
            </label>
          </div>
        ) : null}
      </section>

      <section className={sectionClass}>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.showDelivery}
            onChange={(e) => set({ showDelivery: e.target.checked })}
          />
          Delivery clearance (door / hall / stairs / elevator)
        </label>
        {input.showDelivery ? (
          <div className="mt-3 space-y-3">
            <p className="text-xs text-muted-foreground">
              Preliminary dimensional screens only—not a delivery guarantee.
            </p>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-border"
                checked={input.removableParts}
                onChange={(e) => set({ removableParts: e.target.checked })}
              />
              Removable legs/cushions (≈10 cm height reduction for screen)
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  ['doorWidth', 'Door opening width'],
                  ['doorHeight', 'Door opening height'],
                  ['doorFrameClearance', 'Door frame clearance'],
                  ['packWidth', 'Packaged width (optional)'],
                  ['packDepth', 'Packaged depth (optional)'],
                  ['packHeight', 'Packaged height (optional)'],
                  ['hallWidth', 'Hallway width'],
                  ['hallHeight', 'Hallway height'],
                  ['hallLength', 'Hallway length'],
                  ['stairWidth', 'Stair width'],
                  ['stairHeight', 'Stairwell height'],
                  ['landingDepth', 'Landing depth'],
                  ['landingWidth', 'Landing width'],
                  ['elevCabinW', 'Elevator cabin width'],
                  ['elevCabinD', 'Elevator cabin depth'],
                  ['elevCabinH', 'Elevator cabin height'],
                  ['elevDoorW', 'Elevator door width'],
                  ['elevDoorH', 'Elevator door height'],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className={labelClass} htmlFor={`ss-${key}`}>
                    {label}
                  </label>
                  <FieldShell>
                    <input
                      id={`ss-${key}`}
                      className={inputClass}
                      inputMode="decimal"
                      value={input[key]}
                      onChange={(e) => set({ [key]: e.target.value })}
                    />
                  </FieldShell>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
