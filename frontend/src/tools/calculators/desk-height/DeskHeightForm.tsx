'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import {
  cmToFeetInches,
  feetInchesToCm,
  roundCm,
} from './calculation';
import {
  DESK_TYPE_LABELS,
  POSITION_LABELS,
  UNIT_LABELS,
  type DeskHeightFieldErrors,
  type DeskHeightInput,
  type DeskPosition,
  type DeskType,
  type HeightUnitMode,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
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
  input: DeskHeightInput;
  errors: DeskHeightFieldErrors;
  onChange: (next: DeskHeightInput) => void;
}

export function DeskHeightForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<DeskHeightInput>) =>
    onChange({ ...input, ...patch });

  const switchUnit = (mode: HeightUnitMode) => {
    if (mode === input.unitMode) return;
    if (mode === 'ftin') {
      const cm = Number(input.heightCm);
      if (Number.isFinite(cm) && cm > 0) {
        const { feet, inches } = cmToFeetInches(cm);
        set({
          unitMode: 'ftin',
          heightFt: String(feet),
          heightIn: String(roundCm(inches, 1)),
        });
        return;
      }
    } else {
      const ft = Number(input.heightFt);
      const inch = Number(input.heightIn);
      if (Number.isFinite(ft) && Number.isFinite(inch) && ft >= 0 && inch >= 0) {
        set({
          unitMode: 'cm',
          heightCm: String(roundCm(feetInchesToCm(ft, inch), 2)),
        });
        return;
      }
    }
    set({ unitMode: mode });
  };

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className={labelClass}>Measurement unit</p>
        <div className="flex gap-2">
          {(Object.keys(UNIT_LABELS) as HeightUnitMode[]).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => switchUnit(u)}
              className={`h-11 flex-1 rounded-lg border text-sm font-semibold ${
                input.unitMode === u
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent'
              }`}
            >
              {UNIT_LABELS[u]}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="dh-height">
          Your height
          <InfoTooltip text="Stature used for ratio-based estimates when elbow/eye measurements are empty." />
        </label>
        {input.unitMode === 'cm' ? (
          <FieldShell error={errors.height}>
            <input
              id="dh-height"
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={input.heightCm}
              onChange={(e) => set({ heightCm: e.target.value })}
              placeholder="170"
            />
            <span className="pr-3 text-xs text-muted-foreground">cm</span>
          </FieldShell>
        ) : (
          <div className="flex gap-2">
            <FieldShell error={errors.height}>
              <input
                id="dh-height"
                type="text"
                inputMode="numeric"
                className={inputClass}
                value={input.heightFt}
                onChange={(e) => set({ heightFt: e.target.value })}
                placeholder="5"
                aria-label="Height feet"
              />
              <span className="pr-3 text-xs text-muted-foreground">ft</span>
            </FieldShell>
            <FieldShell error={errors.height}>
              <input
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.heightIn}
                onChange={(e) => set({ heightIn: e.target.value })}
                placeholder="7"
                aria-label="Height inches"
              />
              <span className="pr-3 text-xs text-muted-foreground">in</span>
            </FieldShell>
          </div>
        )}
        {errors.height ? (
          <p className="mt-1 text-xs text-rose-600">{errors.height}</p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Position at desk</p>
        <div className="flex gap-2">
          {(Object.keys(POSITION_LABELS) as DeskPosition[]).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => set({ position: p })}
              className={`h-11 flex-1 rounded-lg border text-sm font-semibold ${
                input.position === p
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent'
              }`}
            >
              {POSITION_LABELS[p]}
            </button>
          ))}
        </div>
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => set({ showAdvanced: !input.showAdvanced })}
          aria-expanded={input.showAdvanced}
        >
          Advanced body & keyboard measurements
          <span aria-hidden>{input.showAdvanced ? '−' : '+'}</span>
        </button>
        {input.showAdvanced ? (
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <AdvField
              label="Seated elbow height (cm)"
              value={input.seatedElbowCm}
              error={errors.seatedElbowCm}
              onChange={(v) => set({ seatedElbowCm: v })}
            />
            <AdvField
              label="Standing elbow height (cm)"
              value={input.standingElbowCm}
              error={errors.standingElbowCm}
              onChange={(v) => set({ standingElbowCm: v })}
            />
            <AdvField
              label="Chair seat height (cm)"
              value={input.chairSeatCm}
              error={errors.chairSeatCm}
              onChange={(v) => set({ chairSeatCm: v })}
            />
            <AdvField
              label="Lower-leg height (cm)"
              value={input.lowerLegCm}
              error={errors.lowerLegCm}
              onChange={(v) => set({ lowerLegCm: v })}
              tip="Floor to underside of knee — optional chair reference."
            />
            <AdvField
              label="Seated eye height (cm)"
              value={input.seatedEyeCm}
              error={errors.seatedEyeCm}
              onChange={(v) => set({ seatedEyeCm: v })}
            />
            <AdvField
              label="Standing eye height (cm)"
              value={input.standingEyeCm}
              error={errors.standingEyeCm}
              onChange={(v) => set({ standingEyeCm: v })}
            />
            <AdvField
              label="Keyboard thickness (cm)"
              value={input.keyboardThicknessCm}
              error={errors.keyboardThicknessCm}
              onChange={(v) => set({ keyboardThicknessCm: v })}
            />
            <AdvField
              label="Monitor visible height (cm)"
              value={input.monitorVisibleCm}
              error={errors.monitorVisibleCm}
              onChange={(v) => set({ monitorVisibleCm: v })}
            />
            <AdvField
              label="Viewing distance (cm)"
              value={input.viewingDistanceCm}
              error={errors.viewingDistanceCm}
              onChange={(v) => set({ viewingDistanceCm: v })}
            />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-sm font-semibold text-accent"
          onClick={() => set({ showDeskFit: !input.showDeskFit })}
          aria-expanded={input.showDeskFit}
        >
          Will this desk fit me?
          <span aria-hidden>{input.showDeskFit ? '−' : '+'}</span>
        </button>
        {input.showDeskFit ? (
          <div className="mt-3 space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <AdvField
                label="Minimum desk height (cm)"
                value={input.deskMinCm}
                error={errors.deskMinCm}
                onChange={(v) => set({ deskMinCm: v })}
              />
              <AdvField
                label="Maximum desk height (cm)"
                value={input.deskMaxCm}
                error={errors.deskMaxCm}
                onChange={(v) => set({ deskMaxCm: v })}
              />
            </div>
            <div>
              <p className={labelClass}>Desk type</p>
              <select
                className={selectClass}
                value={input.deskType}
                onChange={(e) =>
                  set({ deskType: e.target.value as DeskType })
                }
              >
                {(Object.keys(DESK_TYPE_LABELS) as DeskType[]).map((t) => (
                  <option key={t} value={t}>
                    {DESK_TYPE_LABELS[t]}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-sm text-rose-600">{errors.form}</p>
      ) : null}
    </div>
  );
}

function AdvField({
  label,
  value,
  error,
  onChange,
  tip,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  tip?: string;
}) {
  return (
    <div>
      <label className={labelClass}>
        {label}
        {tip ? <InfoTooltip text={tip} /> : null}
      </label>
      <FieldShell error={error}>
        <input
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </FieldShell>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}
