'use client';

import {
  convertAreaUnit,
  convertLengthUnit,
  syncAreaFromDimensions,
} from './validation';
import type {
  AcRoomSizeFieldErrors,
  AcRoomSizeInput,
  AcRoomSizeResult,
  AreaUnit,
  CapacityUnit,
  LengthUnit,
  Mode,
  RoomType,
  Sunlight,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'h-11 w-[5.5rem] shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  input: AcRoomSizeInput;
  errors: AcRoomSizeFieldErrors;
  result: AcRoomSizeResult | null;
  onChange: (input: AcRoomSizeInput) => void;
}

export function AcRoomSizeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AcRoomSizeInput>) =>
    onChange({ ...input, ...patch });
  const setDimensions = (patch: Partial<AcRoomSizeInput>) =>
    onChange(syncAreaFromDimensions({ ...input, ...patch }));

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        ENERGY STAR room-AC sizing chart with sun, occupant, kitchen, and
        ceiling adjustments. Results show watts and BTU/h. Educational only —
        not Manual J.
      </p>

      <fieldset>
        <legend className={labelClass}>I want to…</legend>
        <div className="flex flex-col gap-2 pt-1">
          {(
            [
              ['purchase', 'Purchase an air conditioner'],
              ['check', 'Check my air conditioner size'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="ac-room-mode"
                checked={input.mode === value}
                onChange={() => set({ mode: value as Mode })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="acr-room">
          Room type
        </label>
        <select
          id="acr-room"
          className={selectClass}
          value={input.roomType}
          onChange={(e) => set({ roomType: e.target.value as RoomType })}
        >
          <option value="bedroom">Bedroom</option>
          <option value="living">Living room</option>
          <option value="kitchen">Kitchen</option>
          <option value="dining">Dining room</option>
          <option value="office">Office</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="acr-sun">
          Sunlight exposure
        </label>
        <select
          id="acr-sun"
          className={selectClass}
          value={input.sunlight}
          onChange={(e) => set({ sunlight: e.target.value as Sunlight })}
        >
          <option value="shaded">Shaded</option>
          <option value="normal">Neither shaded nor sunny</option>
          <option value="sunny">Sunny</option>
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="acr-people">
          Number of occupants
        </label>
        <div className={shellClass}>
          <input
            id="acr-people"
            className={inputClass}
            inputMode="numeric"
            value={input.occupants}
            onChange={(e) => set({ occupants: e.target.value })}
            aria-invalid={Boolean(errors.occupants)}
            autoComplete="off"
          />
        </div>
        {errors.occupants ? (
          <p className="mt-1 text-xs text-rose-600">{errors.occupants}</p>
        ) : null}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="acr-length">
            Length
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="acr-length"
                className={inputClass}
                inputMode="decimal"
                value={input.length}
                onChange={(e) => setDimensions({ length: e.target.value })}
                aria-invalid={Boolean(errors.length)}
                autoComplete="off"
              />
            </div>
            <select
              className={unitClass}
              value={input.lengthUnit}
              aria-label="Length unit"
              onChange={(e) =>
                onChange(
                  convertLengthUnit(
                    input,
                    e.target.value as LengthUnit,
                    'lengthUnit',
                  ),
                )
              }
            >
              <option value="m">m</option>
              <option value="ft">ft</option>
            </select>
          </div>
          {errors.length ? (
            <p className="mt-1 text-xs text-rose-600">{errors.length}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="acr-width">
            Width
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="acr-width"
                className={inputClass}
                inputMode="decimal"
                value={input.width}
                onChange={(e) => setDimensions({ width: e.target.value })}
                aria-invalid={Boolean(errors.width)}
                autoComplete="off"
              />
            </div>
            <span className="flex h-11 items-center text-sm text-muted-foreground">
              {input.lengthUnit}
            </span>
          </div>
          {errors.width ? (
            <p className="mt-1 text-xs text-rose-600">{errors.width}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="acr-area">
          Floor area
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="acr-area"
              className={inputClass}
              inputMode="decimal"
              value={input.floorArea}
              onChange={(e) => set({ floorArea: e.target.value })}
              aria-invalid={Boolean(errors.floorArea)}
              autoComplete="off"
            />
          </div>
          <select
            className={unitClass}
            value={input.areaUnit}
            aria-label="Area unit"
            onChange={(e) =>
              onChange(convertAreaUnit(input, e.target.value as AreaUnit))
            }
          >
            <option value="sqm">m²</option>
            <option value="sqft">ft²</option>
          </select>
        </div>
        {errors.floorArea ? (
          <p className="mt-1 text-xs text-rose-600">{errors.floorArea}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="acr-ceiling">
          Ceiling height
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="acr-ceiling"
              className={inputClass}
              inputMode="decimal"
              value={input.ceilingHeight}
              onChange={(e) => set({ ceilingHeight: e.target.value })}
              aria-invalid={Boolean(errors.ceilingHeight)}
              autoComplete="off"
            />
          </div>
          <select
            className={unitClass}
            value={input.heightUnit}
            aria-label="Ceiling height unit"
            onChange={(e) =>
              onChange(
                convertLengthUnit(
                  input,
                  e.target.value as LengthUnit,
                  'heightUnit',
                ),
              )
            }
          >
            <option value="m">m</option>
            <option value="ft">ft</option>
          </select>
        </div>
        {errors.ceilingHeight ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ceilingHeight}</p>
        ) : null}
      </div>

      {input.mode === 'check' ? (
        <div>
          <label className={labelClass} htmlFor="acr-current">
            Current AC capacity
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="acr-current"
                className={inputClass}
                inputMode="decimal"
                value={input.currentCapacity}
                onChange={(e) => set({ currentCapacity: e.target.value })}
                aria-invalid={Boolean(errors.currentCapacity)}
                autoComplete="off"
              />
            </div>
            <select
              className={unitClass}
              value={input.currentCapacityUnit}
              aria-label="Capacity unit"
              onChange={(e) =>
                set({
                  currentCapacityUnit: e.target.value as CapacityUnit,
                })
              }
            >
              <option value="btu">BTU/h</option>
              <option value="w">W</option>
            </select>
          </div>
          {errors.currentCapacity ? (
            <p className="mt-1 text-xs text-rose-600">{errors.currentCapacity}</p>
          ) : null}
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Recommended size
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result.formattedWatts}
          </p>
          <p className="mt-1 text-center text-sm text-accent">
            {result.formattedBtu}
          </p>
          <p className="mt-2 text-center text-sm text-accent">
            {result.interpretation}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Enter room size and ceiling height to estimate capacity.
        </p>
      )}
    </div>
  );
}
