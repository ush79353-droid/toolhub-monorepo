'use client';

import type { ReactNode } from 'react';
import {
  DEFAULT_AREA_PER_GUEST_SQFT,
  EXAMPLE_PATCH,
  type AreaUnit,
  type DanceFloorMode,
  type LengthUnit,
  type SeatingArrangement,
  type TentFieldErrors,
  type TentSizeInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: TentSizeInput;
  errors: TentFieldErrors;
  onChange: (next: TentSizeInput) => void;
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

export function TentSizeForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<TentSizeInput>) =>
    onChange({ ...input, ...patch });

  const defaultHint =
    input.seating === 'custom'
      ? null
      : DEFAULT_AREA_PER_GUEST_SQFT[input.seating];

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate tent floor area from guests, seating style, and service zones.
        Planning assumptions are editable—confirm with a rental professional.
      </p>

      <button
        type="button"
        className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
        onClick={() => onChange({ ...input, ...EXAMPLE_PATCH })}
      >
        Load example (50 banquet + service)
      </button>

      <Section
        title="Seating arrangement"
        open={input.seatingOpen}
        onToggle={() => set({ seatingOpen: !input.seatingOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="tent-seating">
            Seating arrangement
          </label>
          <select
            id="tent-seating"
            className={inputClass}
            value={input.seating}
            onChange={(e) =>
              set({ seating: e.target.value as SeatingArrangement })
            }
          >
            <option value="theater">Theater-style seating</option>
            <option value="banquet">Banquet-style seating</option>
            <option value="cocktail">Cocktail / standing reception</option>
            <option value="classroom">Classroom-style seating</option>
            <option value="conference">Conference-style seating</option>
            <option value="rectangular-dining">
              Dining with rectangular tables
            </option>
            <option value="custom">Custom layout</option>
          </select>
          {defaultHint != null ? (
            <p className={hintClass}>
              Default planning factor: {defaultHint} sq ft / guest (editable
              below).
            </p>
          ) : null}
        </div>

        <div>
          <label className={labelClass} htmlFor="tent-guests">
            Number of people
          </label>
          <input
            id="tent-guests"
            type="number"
            min={0}
            step={1}
            className={inputClass}
            value={input.guests}
            onChange={(e) => set({ guests: e.target.value })}
          />
          {errors.guests ? (
            <p className="mt-1 text-xs text-destructive">{errors.guests}</p>
          ) : null}
        </div>

        {input.seating === 'custom' ? (
          <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="tent-custom-apg">
                Area per guest
              </label>
              <input
                id="tent-custom-apg"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.customAreaPerGuest}
                onChange={(e) => set({ customAreaPerGuest: e.target.value })}
              />
              {errors.customAreaPerGuest ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.customAreaPerGuest}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="tent-apg-unit">
                Unit
              </label>
              <select
                id="tent-apg-unit"
                className={inputClass}
                value={input.areaUnit}
                onChange={(e) =>
                  set({ areaUnit: e.target.value as AreaUnit })
                }
              >
                <option value="sqft">sq ft</option>
                <option value="sqm">m²</option>
              </select>
            </div>
          </div>
        ) : (
          <label className="inline-flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              checked={input.overrideAreaPerGuest}
              onChange={(e) =>
                set({ overrideAreaPerGuest: e.target.checked })
              }
            />
            Override area per guest
          </label>
        )}

        {input.overrideAreaPerGuest && input.seating !== 'custom' ? (
          <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="tent-override-apg">
                Area per guest
              </label>
              <input
                id="tent-override-apg"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.overrideAreaPerGuestValue}
                onChange={(e) =>
                  set({ overrideAreaPerGuestValue: e.target.value })
                }
              />
              {errors.overrideAreaPerGuestValue ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.overrideAreaPerGuestValue}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="tent-override-unit">
                Unit
              </label>
              <select
                id="tent-override-unit"
                className={inputClass}
                value={input.areaUnit}
                onChange={(e) =>
                  set({ areaUnit: e.target.value as AreaUnit })
                }
              >
                <option value="sqft">sq ft</option>
                <option value="sqm">m²</option>
              </select>
            </div>
          </div>
        ) : null}

        <div>
          <label className={labelClass} htmlFor="tent-display-unit">
            Display results in
          </label>
          <select
            id="tent-display-unit"
            className={inputClass}
            value={input.displayUnit}
            onChange={(e) =>
              set({ displayUnit: e.target.value as AreaUnit })
            }
          >
            <option value="sqft">Square feet</option>
            <option value="sqm">Square meters</option>
          </select>
        </div>
      </Section>

      <Section
        title="Service areas"
        open={input.serviceOpen}
        onToggle={() => set({ serviceOpen: !input.serviceOpen })}
      >
        <div className="grid gap-2 sm:grid-cols-3">
          {(
            [
              ['bars', 'Bars', 'bars'],
              ['buffets', 'Buffet tables', 'buffets'],
              ['waiterStations', 'Waiter stations', 'waiterStations'],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <label className={labelClass} htmlFor={`tent-${key}`}>
                {label}
              </label>
              <input
                id={`tent-${key}`}
                type="number"
                min={0}
                step={1}
                className={inputClass}
                value={input[key]}
                onChange={(e) => set({ [key]: e.target.value })}
              />
              {errors[key] ? (
                <p className="mt-1 text-xs text-destructive">{errors[key]}</p>
              ) : null}
            </div>
          ))}
        </div>

        <button
          type="button"
          className="text-xs font-medium text-accent underline-offset-2 hover:underline"
          onClick={() => set({ advancedOpen: !input.advancedOpen })}
        >
          {input.advancedOpen ? 'Hide' : 'Show'} service footprint settings
        </button>
        {input.advancedOpen ? (
          <div className="grid gap-2 sm:grid-cols-3">
            <div>
              <label className={labelClass} htmlFor="tent-apb">
                Sq ft per bar
              </label>
              <input
                id="tent-apb"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.areaPerBar}
                onChange={(e) => set({ areaPerBar: e.target.value })}
              />
              {errors.areaPerBar ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.areaPerBar}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="tent-apbf">
                Sq ft per buffet
              </label>
              <input
                id="tent-apbf"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.areaPerBuffet}
                onChange={(e) => set({ areaPerBuffet: e.target.value })}
              />
              {errors.areaPerBuffet ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.areaPerBuffet}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="tent-apw">
                Sq ft per waiter station
              </label>
              <input
                id="tent-apw"
                type="number"
                min={0}
                step="any"
                className={inputClass}
                value={input.areaPerWaiter}
                onChange={(e) => set({ areaPerWaiter: e.target.value })}
              />
              {errors.areaPerWaiter ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.areaPerWaiter}
                </p>
              ) : null}
            </div>
          </div>
        ) : (
          <p className={hintClass}>
            Defaults: 100 sq ft/bar, 100 sq ft/buffet, 20 sq ft/waiter
            station—planning estimates only.
          </p>
        )}

        <div>
          <label className={labelClass} htmlFor="tent-contingency">
            Contingency (%)
          </label>
          <input
            id="tent-contingency"
            type="number"
            min={0}
            max={100}
            step="any"
            className={inputClass}
            value={input.contingencyPercent}
            onChange={(e) => set({ contingencyPercent: e.target.value })}
          />
          {errors.contingencyPercent ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.contingencyPercent}
            </p>
          ) : null}
        </div>
      </Section>

      <Section
        title="Places that will need space"
        open={input.extrasOpen}
        onToggle={() => set({ extrasOpen: !input.extrasOpen })}
      >
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.needDanceFloor}
            onChange={(e) => set({ needDanceFloor: e.target.checked })}
          />
          Dance floor
        </label>
        {input.needDanceFloor ? (
          <div className="space-y-2 rounded-lg border border-border bg-white p-3">
            <div className="flex gap-2">
              {(
                [
                  ['dancers', 'By dancer count'],
                  ['dimensions', 'By dimensions'],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  className={`h-9 flex-1 rounded-lg border text-xs font-medium ${
                    input.danceFloorMode === value
                      ? 'border-accent bg-accent text-white'
                      : 'border-border bg-white text-accent'
                  }`}
                  onClick={() =>
                    set({ danceFloorMode: value as DanceFloorMode })
                  }
                >
                  {label}
                </button>
              ))}
            </div>
            {input.danceFloorMode === 'dancers' ? (
              <div className="grid gap-2 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="tent-dancers">
                    Estimated dancers
                  </label>
                  <input
                    id="tent-dancers"
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={input.dancers}
                    onChange={(e) => set({ dancers: e.target.value })}
                  />
                  {errors.dancers ? (
                    <p className="mt-1 text-xs text-destructive">
                      {errors.dancers}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className={labelClass} htmlFor="tent-apd">
                    Sq ft per dancer
                  </label>
                  <input
                    id="tent-apd"
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={input.areaPerDancer}
                    onChange={(e) => set({ areaPerDancer: e.target.value })}
                  />
                  {errors.areaPerDancer ? (
                    <p className="mt-1 text-xs text-destructive">
                      {errors.areaPerDancer}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                <div>
                  <label className={labelClass} htmlFor="tent-dl">
                    Length
                  </label>
                  <input
                    id="tent-dl"
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={input.danceLength}
                    onChange={(e) => set({ danceLength: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="tent-dw">
                    Width
                  </label>
                  <input
                    id="tent-dw"
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={input.danceWidth}
                    onChange={(e) => set({ danceWidth: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="tent-dlu">
                    Unit
                  </label>
                  <select
                    id="tent-dlu"
                    className={inputClass}
                    value={input.danceLengthUnit}
                    onChange={(e) =>
                      set({
                        danceLengthUnit: e.target.value as LengthUnit,
                      })
                    }
                  >
                    <option value="ft">ft</option>
                    <option value="m">m</option>
                  </select>
                </div>
              </div>
            )}
            <p className={hintClass}>
              Not every guest dances at once—use an estimated dancer count.
            </p>
          </div>
        ) : null}

        {(
          [
            ['needStage', 'Stage', 'stageLength', 'stageWidth', 'stageLengthUnit'],
            ['needDj', 'DJ booth', 'djLength', 'djWidth', 'djLengthUnit'],
            [
              'needPhoto',
              'Photo booth',
              'photoLength',
              'photoWidth',
              'photoLengthUnit',
            ],
          ] as const
        ).map(([flag, title, lenKey, widKey, unitKey]) => (
          <div key={flag}>
            <label className="inline-flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input[flag]}
                onChange={(e) => set({ [flag]: e.target.checked })}
              />
              {title}
            </label>
            {input[flag] ? (
              <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                <div>
                  <label className={labelClass} htmlFor={`tent-${lenKey}`}>
                    Length
                  </label>
                  <input
                    id={`tent-${lenKey}`}
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={input[lenKey]}
                    onChange={(e) => set({ [lenKey]: e.target.value })}
                  />
                  {errors[lenKey] ? (
                    <p className="mt-1 text-xs text-destructive">
                      {errors[lenKey]}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className={labelClass} htmlFor={`tent-${widKey}`}>
                    Width
                  </label>
                  <input
                    id={`tent-${widKey}`}
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={input[widKey]}
                    onChange={(e) => set({ [widKey]: e.target.value })}
                  />
                  {errors[widKey] ? (
                    <p className="mt-1 text-xs text-destructive">
                      {errors[widKey]}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className={labelClass} htmlFor={`tent-${unitKey}`}>
                    Unit
                  </label>
                  <select
                    id={`tent-${unitKey}`}
                    className={inputClass}
                    value={input[unitKey]}
                    onChange={(e) =>
                      set({ [unitKey]: e.target.value as LengthUnit })
                    }
                  >
                    <option value="ft">ft</option>
                    <option value="m">m</option>
                  </select>
                </div>
              </div>
            ) : null}
          </div>
        ))}

        {(
          [
            ['needEntrance', 'Entrance / reception', 'entranceArea', 'entranceAreaUnit'],
            ['needEquipment', 'Equipment area', 'equipmentArea', 'equipmentAreaUnit'],
            ['needCustom', 'Other custom space', 'customSpaceArea', 'customSpaceAreaUnit'],
          ] as const
        ).map(([flag, title, areaKey, unitKey]) => (
          <div key={flag}>
            <label className="inline-flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input[flag]}
                onChange={(e) => set({ [flag]: e.target.checked })}
              />
              {title}
            </label>
            {input[flag] ? (
              <div className="mt-2 space-y-2">
                {flag === 'needCustom' ? (
                  <div>
                    <label className={labelClass} htmlFor="tent-custom-name">
                      Name
                    </label>
                    <input
                      id="tent-custom-name"
                      type="text"
                      className={inputClass}
                      value={input.customSpaceName}
                      onChange={(e) =>
                        set({ customSpaceName: e.target.value })
                      }
                    />
                  </div>
                ) : null}
                <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
                  <div>
                    <label className={labelClass} htmlFor={`tent-${areaKey}`}>
                      Area
                    </label>
                    <input
                      id={`tent-${areaKey}`}
                      type="number"
                      min={0}
                      step="any"
                      className={inputClass}
                      value={input[areaKey]}
                      onChange={(e) => set({ [areaKey]: e.target.value })}
                    />
                    {errors[areaKey] ? (
                      <p className="mt-1 text-xs text-destructive">
                        {errors[areaKey]}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label className={labelClass} htmlFor={`tent-${unitKey}`}>
                      Unit
                    </label>
                    <select
                      id={`tent-${unitKey}`}
                      className={inputClass}
                      value={input[unitKey]}
                      onChange={(e) =>
                        set({ [unitKey]: e.target.value as AreaUnit })
                      }
                    >
                      <option value="sqft">sq ft</option>
                      <option value="sqm">m²</option>
                    </select>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </Section>
    </div>
  );
}
