'use client';

import {
  convertAreaUnit,
  convertLengthUnit,
  syncAreaFromDimensions,
} from './validation';
import type {
  AcTonnageFieldErrors,
  AcTonnageInput,
  AcTonnageResult,
  AreaUnit,
  Insulation,
  LengthUnit,
  Method,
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
  input: AcTonnageInput;
  errors: AcTonnageFieldErrors;
  result: AcTonnageResult | null;
  onChange: (input: AcTonnageInput) => void;
}

export function AcTonnageForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<AcTonnageInput>) => onChange({ ...input, ...patch });

  const setDimensions = (patch: Partial<AcTonnageInput>) => {
    onChange(syncAreaFromDimensions({ ...input, ...patch }));
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate cooling capacity in tons of refrigeration (1 TR = 12,000 BTU/h).
        Quick estimate follows ENERGY STAR room-AC guidance; Manual J uses a
        simplified volume load. Educational only.
      </p>

      <div>
        <label className={labelClass} htmlFor="ac-method">
          Method
        </label>
        <select
          id="ac-method"
          className={selectClass}
          value={input.method}
          onChange={(e) => set({ method: e.target.value as Method })}
        >
          <option value="quick">Quick estimate</option>
          <option value="manualJ">Industry-standard Manual J (simplified)</option>
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="ac-length">
            Length
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="ac-length"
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
              <option value="ft">ft</option>
              <option value="m">m</option>
            </select>
          </div>
          {errors.length ? (
            <p className="mt-1 text-xs text-rose-600">{errors.length}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ac-width">
            Width
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="ac-width"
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
        <label className={labelClass} htmlFor="ac-area">
          Floor area
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="ac-area"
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
            <option value="sqft">sq ft</option>
            <option value="sqm">m²</option>
          </select>
        </div>
        {errors.floorArea ? (
          <p className="mt-1 text-xs text-rose-600">{errors.floorArea}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="ac-ceiling">
          Ceiling height
        </label>
        <div className="flex gap-2">
          <div className={shellClass}>
            <input
              id="ac-ceiling"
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
            <option value="ft">ft</option>
            <option value="m">m</option>
          </select>
        </div>
        {errors.ceilingHeight ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ceilingHeight}</p>
        ) : null}
      </div>

      {input.method === 'quick' ? (
        <>
          <div>
            <label className={labelClass} htmlFor="ac-room">
              Room type
            </label>
            <select
              id="ac-room"
              className={selectClass}
              value={input.roomType}
              onChange={(e) => set({ roomType: e.target.value as RoomType })}
            >
              <option value="living">Living room</option>
              <option value="bedroom">Bedroom</option>
              <option value="kitchen">Kitchen</option>
              <option value="dining">Dining room</option>
              <option value="bathroom">Bathroom</option>
              <option value="office">Office</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className={labelClass} htmlFor="ac-sun">
              Sunlight exposure
            </label>
            <select
              id="ac-sun"
              className={selectClass}
              value={input.sunlight}
              onChange={(e) => set({ sunlight: e.target.value as Sunlight })}
            >
              <option value="shaded">Shaded</option>
              <option value="normal">Neither shaded nor sunny</option>
              <option value="sunny">Sunny</option>
            </select>
          </div>

          <fieldset>
            <legend className={labelClass}>Insulation</legend>
            <div className="flex flex-wrap gap-4 pt-1">
              {(
                [
                  ['average', 'Bad / average'],
                  ['good', 'Good'],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={value}
                  className="flex items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="ac-insulation"
                    checked={input.insulation === value}
                    onChange={() =>
                      set({ insulation: value as Insulation })
                    }
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="ac-windows">
              Windows
            </label>
            <div className={shellClass}>
              <input
                id="ac-windows"
                className={inputClass}
                inputMode="numeric"
                value={input.windows}
                onChange={(e) => set({ windows: e.target.value })}
                aria-invalid={Boolean(errors.windows)}
                autoComplete="off"
              />
            </div>
            {errors.windows ? (
              <p className="mt-1 text-xs text-rose-600">{errors.windows}</p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ac-doors">
              Exterior doors
            </label>
            <div className={shellClass}>
              <input
                id="ac-doors"
                className={inputClass}
                inputMode="numeric"
                value={input.exteriorDoors}
                onChange={(e) => set({ exteriorDoors: e.target.value })}
                aria-invalid={Boolean(errors.exteriorDoors)}
                autoComplete="off"
              />
            </div>
            {errors.exteriorDoors ? (
              <p className="mt-1 text-xs text-rose-600">{errors.exteriorDoors}</p>
            ) : null}
          </div>
        </div>
      )}

      <div>
        <label className={labelClass} htmlFor="ac-occupants">
          Number of occupants
        </label>
        <div className={shellClass}>
          <input
            id="ac-occupants"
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

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-4">
          <p className="text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
            AC tonnage
          </p>
          <p className="mt-1 text-center text-3xl font-semibold tabular-nums text-accent">
            {result.formattedTons}{' '}
            <span className="text-lg font-medium">tons</span>
          </p>
          <p className="mt-2 text-center text-sm text-accent">
            Required cooling power: {result.formattedBtu} BTU/h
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
          Enter room size and ceiling height to estimate tonnage.
        </p>
      )}
    </div>
  );
}
