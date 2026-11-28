'use client';

import type { ReactNode } from 'react';
import { InfoTooltip } from '../auto-loan/InfoTooltip';
import { convertLength, getBedSizesByRegion } from './calculation';
import {
  LEGROOM_LABELS,
  LENGTH_UNIT_LABELS,
  LENGTH_UNITS,
  REGION_LABELS,
  WIDTH_PREF_LABELS,
  type BedRegion,
  type BedSizeFieldErrors,
  type BedSizeInput,
  type BedSizeResult,
  type LegroomPreset,
  type LengthUnit,
  type SleeperCount,
  type WidthPreference,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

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

interface BedSizeFormProps {
  input: BedSizeInput;
  errors: BedSizeFieldErrors;
  result: BedSizeResult | null;
  onChange: (next: BedSizeInput) => void;
}

export function BedSizeForm({
  input,
  errors,
  result,
  onChange,
}: BedSizeFormProps) {
  const set = (patch: Partial<BedSizeInput>) =>
    onChange({ ...input, ...patch });

  const switchHeightUnit = (next: LengthUnit) => {
    if (next === input.heightUnit) return;
    const keys = ['sleeperHeight', 'secondSleeperHeight'] as const;
    const patch: Partial<BedSizeInput> = { heightUnit: next };
    for (const key of keys) {
      const raw = input[key];
      if (!raw.trim()) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.heightUnit, next).toPrecision(8)),
      );
    }
    set(patch);
  };

  const switchRoomUnit = (next: LengthUnit) => {
    if (next === input.roomUnit) return;
    const keys = [
      'roomWidth',
      'roomLength',
      'frameExtraWidth',
      'frameExtraLength',
      'walkingClearance',
    ] as const;
    const patch: Partial<BedSizeInput> = { roomUnit: next };
    for (const key of keys) {
      const raw = input[key];
      if (!raw.trim()) continue;
      const n = Number(raw.replace(/,/g, ''));
      if (!Number.isFinite(n)) continue;
      patch[key] = String(
        Number(convertLength(n, input.roomUnit, next).toPrecision(8)),
      );
    }
    set(patch);
  };

  const compareOptions = result
    ? [
        ...(result.recommended ? [result.recommended] : []),
        ...result.alternatives,
        ...getBedSizesByRegion(input.region).filter(
          (b) =>
            b.suitableForAdults &&
            b.id !== result.recommended?.id &&
            !result.alternatives.some((a) => a.id === b.id),
        ),
      ]
    : getBedSizesByRegion(input.region).filter((b) => b.suitableForAdults);

  return (
    <div className="space-y-4">
      <fieldset>
        <legend className={labelClass}>
          Bed size standard
          <InfoTooltip content="Regional nominal charts differ. Dimensions are the primary identifier." />
        </legend>
        <select
          className={selectClass}
          value={input.region}
          onChange={(e) =>
            set({
              region: e.target.value as BedRegion,
              compareBedId: '',
            })
          }
          aria-label="Regional bed standard"
        >
          {(Object.keys(REGION_LABELS) as BedRegion[]).map((r) => (
            <option key={r} value={r}>
              {REGION_LABELS[r]}
            </option>
          ))}
        </select>
      </fieldset>

      {input.region === 'custom' ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="bed-custom-w">
              Custom width (cm)
            </label>
            <FieldShell error={errors.customWidth}>
              <input
                id="bed-custom-w"
                className={inputClass}
                inputMode="decimal"
                value={input.customWidth}
                onChange={(e) => set({ customWidth: e.target.value })}
              />
            </FieldShell>
            {errors.customWidth ? (
              <p className="mt-1 text-xs text-rose-600">{errors.customWidth}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="bed-custom-l">
              Custom length (cm)
            </label>
            <FieldShell error={errors.customLength}>
              <input
                id="bed-custom-l"
                className={inputClass}
                inputMode="decimal"
                value={input.customLength}
                onChange={(e) => set({ customLength: e.target.value })}
              />
            </FieldShell>
            {errors.customLength ? (
              <p className="mt-1 text-xs text-rose-600">{errors.customLength}</p>
            ) : null}
          </div>
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="bed-height">
          Your height
          <InfoTooltip content="For two sleepers, length uses the taller height." />
        </label>
        <div className="flex gap-2">
          <FieldShell error={errors.sleeperHeight}>
            <input
              id="bed-height"
              className={inputClass}
              inputMode="decimal"
              value={input.sleeperHeight}
              onChange={(e) => set({ sleeperHeight: e.target.value })}
              aria-invalid={Boolean(errors.sleeperHeight)}
            />
          </FieldShell>
          <select
            className={`${selectClass} w-[5.5rem] shrink-0`}
            value={input.heightUnit}
            onChange={(e) =>
              switchHeightUnit(e.target.value as LengthUnit)
            }
            aria-label="Height unit"
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u} value={u}>
                {LENGTH_UNIT_LABELS[u]}
              </option>
            ))}
          </select>
        </div>
        {errors.sleeperHeight ? (
          <p className="mt-1 text-xs text-rose-600">{errors.sleeperHeight}</p>
        ) : null}
      </div>

      <fieldset>
        <legend className={labelClass}>Number of sleepers</legend>
        <div className="flex flex-col gap-2">
          {(
            [
              [1, 'One person'],
              [2, 'Two people'],
            ] as const
          ).map(([n, label]) => (
            <label
              key={n}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.sleeperCount === n
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="bed-sleepers"
                checked={input.sleeperCount === n}
                onChange={() => set({ sleeperCount: n as SleeperCount })}
                className="accent-primary"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {input.sleeperCount === 2 ? (
        <div>
          <label className={labelClass} htmlFor="bed-height-2">
            Second sleeper height (optional)
          </label>
          <FieldShell error={errors.secondSleeperHeight}>
            <input
              id="bed-height-2"
              className={inputClass}
              inputMode="decimal"
              value={input.secondSleeperHeight}
              onChange={(e) => set({ secondSleeperHeight: e.target.value })}
              placeholder={`Same unit (${input.heightUnit})`}
            />
          </FieldShell>
          {errors.secondSleeperHeight ? (
            <p className="mt-1 text-xs text-rose-600">
              {errors.secondSleeperHeight}
            </p>
          ) : null}
        </div>
      ) : null}

      <fieldset>
        <legend className={labelClass}>
          Extra legroom
          <InfoTooltip content="Illustrative clearances: compact 10 cm, standard 15 cm, extra 20 cm." />
        </legend>
        <div className="flex flex-col gap-1.5">
          {(Object.keys(LEGROOM_LABELS) as LegroomPreset[]).map((p) => (
            <label
              key={p}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.legroomPreset === p
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="bed-legroom"
                checked={input.legroomPreset === p}
                onChange={() => set({ legroomPreset: p })}
                className="accent-primary"
              />
              {LEGROOM_LABELS[p]}
            </label>
          ))}
        </div>
        {input.legroomPreset === 'custom' ? (
          <div className="mt-2">
            <FieldShell error={errors.customLegroomCm}>
              <input
                className={inputClass}
                inputMode="decimal"
                value={input.customLegroomCm}
                onChange={(e) => set({ customLegroomCm: e.target.value })}
                placeholder="Clearance in cm"
                aria-label="Custom legroom cm"
              />
            </FieldShell>
            {errors.customLegroomCm ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.customLegroomCm}
              </p>
            ) : null}
          </div>
        ) : null}
      </fieldset>

      <fieldset>
        <legend className={labelClass}>Width preference</legend>
        <div className="flex flex-col gap-1.5">
          {(Object.keys(WIDTH_PREF_LABELS) as WidthPreference[]).map((w) => (
            <label
              key={w}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                input.widthPreference === w
                  ? 'border-primary bg-primary/5 text-accent'
                  : 'border-border text-muted-foreground'
              }`}
            >
              <input
                type="radio"
                name="bed-width-pref"
                checked={input.widthPreference === w}
                onChange={() => set({ widthPreference: w })}
                className="accent-primary"
              />
              {WIDTH_PREF_LABELS[w]}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showCompare: !input.showCompare })}
        >
          {input.showCompare ? 'Hide' : 'Show'} mattress comparison
        </button>
      </div>
      {input.showCompare ? (
        <div>
          <label className={labelClass} htmlFor="bed-compare">
            Compare with
          </label>
          <select
            id="bed-compare"
            className={selectClass}
            value={input.compareBedId}
            onChange={(e) => set({ compareBedId: e.target.value })}
          >
            <option value="">Select a size…</option>
            {compareOptions.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      ) : null}

      <div>
        <button
          type="button"
          className="text-xs font-medium text-primary underline"
          onClick={() => set({ showRoomFit: !input.showRoomFit })}
        >
          {input.showRoomFit ? 'Hide' : 'Show'} bedroom fit (optional)
        </button>
      </div>
      {input.showRoomFit ? (
        <div className="space-y-3 rounded-xl border border-border bg-muted/10 p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground">
              Geometric fit only — doors and furniture are not modeled.
            </p>
            <select
              className={`${selectClass} w-[5.5rem] shrink-0`}
              value={input.roomUnit}
              onChange={(e) =>
                switchRoomUnit(e.target.value as LengthUnit)
              }
              aria-label="Room unit"
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u} value={u}>
                  {LENGTH_UNIT_LABELS[u]}
                </option>
              ))}
            </select>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="bed-room-w">
                Room width
              </label>
              <FieldShell error={errors.roomWidth}>
                <input
                  id="bed-room-w"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.roomWidth}
                  onChange={(e) => set({ roomWidth: e.target.value })}
                />
              </FieldShell>
              {errors.roomWidth ? (
                <p className="mt-1 text-xs text-rose-600">{errors.roomWidth}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="bed-room-l">
                Room length
              </label>
              <FieldShell error={errors.roomLength}>
                <input
                  id="bed-room-l"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.roomLength}
                  onChange={(e) => set({ roomLength: e.target.value })}
                />
              </FieldShell>
              {errors.roomLength ? (
                <p className="mt-1 text-xs text-rose-600">{errors.roomLength}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="bed-frame-w">
                Frame extra width
              </label>
              <FieldShell error={errors.frameExtraWidth}>
                <input
                  id="bed-frame-w"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.frameExtraWidth}
                  onChange={(e) => set({ frameExtraWidth: e.target.value })}
                />
              </FieldShell>
            </div>
            <div>
              <label className={labelClass} htmlFor="bed-frame-l">
                Frame extra length
              </label>
              <FieldShell error={errors.frameExtraLength}>
                <input
                  id="bed-frame-l"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.frameExtraLength}
                  onChange={(e) => set({ frameExtraLength: e.target.value })}
                />
              </FieldShell>
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="bed-walk">
                Preferred walking clearance
              </label>
              <FieldShell error={errors.walkingClearance}>
                <input
                  id="bed-walk"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.walkingClearance}
                  onChange={(e) => set({ walkingClearance: e.target.value })}
                />
              </FieldShell>
            </div>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.rotateBed}
              onChange={(e) => set({ rotateBed: e.target.checked })}
              className="accent-primary"
            />
            Rotate bed 90° in the room
          </label>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-sm text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
