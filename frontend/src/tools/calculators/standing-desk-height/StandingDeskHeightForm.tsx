'use client';

import {
  EXAMPLE_PRESETS,
  type CalcFocus,
  type DeskMethod,
  type HeightUnit,
  type StandingDeskHeightFieldErrors,
  type StandingDeskHeightInput,
  type TimeUnit,
  type WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: StandingDeskHeightInput;
  errors: StandingDeskHeightFieldErrors;
  onChange: (next: StandingDeskHeightInput) => void;
}

export function StandingDeskHeightForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<StandingDeskHeightInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Starting estimates only—prefer measured elbow height and fine-tune for
        comfort. Not medical advice.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() =>
              set({
                focus: ex.focus,
                heightValue: ex.heightValue ?? input.heightValue,
                heightUnit: ex.heightUnit ?? input.heightUnit,
                method: ex.method ?? input.method,
                measuredElbowCm: ex.measuredElbowCm ?? input.measuredElbowCm,
                weightValue: ex.weightValue ?? input.weightValue,
                standingDuration: ex.standingDuration ?? input.standingDuration,
              })
            }
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div role="tablist" aria-label="Focus" className="grid grid-cols-3 gap-2">
        {(
          [
            ['standing', 'Standing desk'],
            ['sitting', 'Sitting desk'],
            ['calories', 'Standing calories'],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={input.focus === value}
            className={`h-11 rounded-lg border text-xs font-medium sm:text-sm ${
              input.focus === value
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white text-accent hover:bg-muted/20'
            }`}
            onClick={() => set({ focus: value as CalcFocus })}
          >
            {label}
          </button>
        ))}
      </div>

      {(input.focus === 'standing' || input.focus === 'sitting') && (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">
            Your height (while wearing shoes)
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
            {input.heightUnit === 'ftin' ? (
              <>
                <div>
                  <label className={labelClass} htmlFor="sdh-ft">
                    Feet
                  </label>
                  <input
                    id="sdh-ft"
                    type="number"
                    className={`${inputClass} ${errors.heightFt ? 'border-rose-400' : ''}`}
                    value={input.heightFt}
                    onChange={(e) => set({ heightFt: e.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="sdh-in">
                    Inches
                  </label>
                  <input
                    id="sdh-in"
                    type="number"
                    className={`${inputClass} ${errors.heightIn ? 'border-rose-400' : ''}`}
                    value={input.heightIn}
                    onChange={(e) => set({ heightIn: e.target.value })}
                  />
                </div>
              </>
            ) : (
              <div>
                <label className={labelClass} htmlFor="sdh-h">
                  Height
                </label>
                <input
                  id="sdh-h"
                  type="number"
                  className={`${inputClass} ${errors.heightValue ? 'border-rose-400' : ''}`}
                  value={input.heightValue}
                  onChange={(e) => set({ heightValue: e.target.value })}
                />
              </div>
            )}
            <div>
              <label className={labelClass} htmlFor="sdh-hu">
                Unit
              </label>
              <select
                id="sdh-hu"
                className={inputClass}
                value={input.heightUnit}
                onChange={(e) =>
                  set({ heightUnit: e.target.value as HeightUnit })
                }
              >
                <option value="cm">cm</option>
                <option value="m">m</option>
                <option value="in">inches</option>
                <option value="ftin">ft + in</option>
              </select>
            </div>
          </div>
          <label className="mt-3 inline-flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4"
              checked={input.heightIncludesShoes}
              onChange={(e) => set({ heightIncludesShoes: e.target.checked })}
            />
            Height already includes shoes
          </label>
          {!input.heightIncludesShoes ? (
            <div className="mt-2">
              <label className={labelClass} htmlFor="sdh-shoe">
                Shoe sole height (cm)
              </label>
              <input
                id="sdh-shoe"
                type="number"
                className={`${inputClass} ${errors.shoeHeightCm ? 'border-rose-400' : ''}`}
                value={input.shoeHeightCm}
                onChange={(e) => set({ shoeHeightCm: e.target.value })}
              />
              <p className={hintClass}>
                Added only when height is barefoot—never double-counted with
                shoe-on stature.
              </p>
            </div>
          ) : null}
        </div>
      )}

      {input.focus === 'standing' ? (
        <div className={sectionClass}>
          <fieldset>
            <legend className="text-sm font-semibold text-accent">
              Standing desk method
            </legend>
            <div className="mt-2 flex flex-wrap gap-3 text-sm">
              {(
                [
                  ['estimated', 'Estimate from height'],
                  ['measured-elbow', 'Measured standing elbow'],
                ] as const
              ).map(([value, label]) => (
                <label key={value} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="sdh-method"
                    className="h-4 w-4"
                    checked={input.method === value}
                    onChange={() => set({ method: value as DeskMethod })}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          {input.method === 'measured-elbow' ? (
            <div className="mt-3">
              <label className={labelClass} htmlFor="sdh-elbow">
                Standing elbow height (cm)
              </label>
              <input
                id="sdh-elbow"
                type="number"
                className={`${inputClass} ${errors.measuredElbowCm ? 'border-rose-400' : ''}`}
                value={input.measuredElbowCm}
                onChange={(e) => set({ measuredElbowCm: e.target.value })}
              />
            </div>
          ) : (
            <p className={hintClass}>
              Uses stature × 0.63 as an illustrative starting elbow estimate.
            </p>
          )}
          <div className="mt-3">
            <label className={labelClass} htmlFor="sdh-adj">
              Personal adjustment (cm)
            </label>
            <input
              id="sdh-adj"
              type="number"
              className={`${inputClass} ${errors.personalAdjustmentCm ? 'border-rose-400' : ''}`}
              value={input.personalAdjustmentCm}
              onChange={(e) => set({ personalAdjustmentCm: e.target.value })}
            />
          </div>
        </div>
      ) : null}

      {input.focus === 'sitting' ? (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">
            Sitting desk from seat + elbow
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="sdh-seat">
                Seat height from floor (cm)
              </label>
              <input
                id="sdh-seat"
                type="number"
                className={`${inputClass} ${errors.seatHeightCm ? 'border-rose-400' : ''}`}
                value={input.seatHeightCm}
                onChange={(e) => set({ seatHeightCm: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="sdh-se">
                Seated elbow above seat (cm)
              </label>
              <input
                id="sdh-se"
                type="number"
                className={`${inputClass} ${errors.seatedElbowAboveSeatCm ? 'border-rose-400' : ''}`}
                value={input.seatedElbowAboveSeatCm}
                onChange={(e) =>
                  set({ seatedElbowAboveSeatCm: e.target.value })
                }
              />
            </div>
          </div>
          <p className={hintClass}>
            Desk height ≈ seat height + seated elbow height + adjustment. Not
            the same as standing formulas.
          </p>
        </div>
      ) : null}

      {(input.focus === 'calories' || input.showSchedule) && (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Your weight</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div>
              <label className={labelClass} htmlFor="sdh-w">
                Weight
              </label>
              <input
                id="sdh-w"
                type="number"
                className={`${inputClass} ${errors.weightValue ? 'border-rose-400' : ''}`}
                value={input.weightValue}
                onChange={(e) => set({ weightValue: e.target.value })}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="sdh-wu">
                Unit
              </label>
              <select
                id="sdh-wu"
                className={inputClass}
                value={input.weightUnit}
                onChange={(e) =>
                  set({ weightUnit: e.target.value as WeightUnit })
                }
              >
                <option value="kg">kg</option>
                <option value="lb">lb</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {input.focus === 'calories' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="sdh-time">
            How many hours spent standing
          </label>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <input
              id="sdh-time"
              type="number"
              className={`${inputClass} ${errors.standingDuration ? 'border-rose-400' : ''}`}
              value={input.standingDuration}
              onChange={(e) => set({ standingDuration: e.target.value })}
            />
            <select
              className={inputClass}
              value={input.standingDurationUnit}
              onChange={(e) =>
                set({
                  standingDurationUnit: e.target.value as TimeUnit,
                })
              }
            >
              <option value="hours">hours</option>
              <option value="minutes">minutes</option>
            </select>
          </div>
          <p className={hintClass}>
            Uses MET × kg × hours (standing 1.5 MET, sitting comparison 1.3 MET).
            Total standing kcal is not the same as “extra” kcal vs sitting.
          </p>
        </div>
      ) : null}

      <details
        className={sectionClass}
        open={input.showSchedule}
        onToggle={(e) =>
          set({ showSchedule: (e.target as HTMLDetailsElement).open })
        }
      >
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Sit/stand workday schedule (optional)
        </summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="sdh-wd">
              Workday hours
            </label>
            <input
              id="sdh-wd"
              type="number"
              className={inputClass}
              value={input.workdayHours}
              onChange={(e) => set({ workdayHours: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="sdh-brk">
              Break hours
            </label>
            <input
              id="sdh-brk"
              type="number"
              className={inputClass}
              value={input.breakHours}
              onChange={(e) => set({ breakHours: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="sdh-ss">
              Standing hours
            </label>
            <input
              id="sdh-ss"
              type="number"
              className={inputClass}
              value={input.scheduleStandingHours}
              onChange={(e) => set({ scheduleStandingHours: e.target.value })}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="sdh-sit">
              Sitting hours
            </label>
            <input
              id="sdh-sit"
              type="number"
              className={inputClass}
              value={input.scheduleSittingHours}
              onChange={(e) => set({ scheduleSittingHours: e.target.value })}
            />
          </div>
        </div>
        <p className={hintClass}>
          Customizable schedule—not a medically optimal ratio for everyone.
        </p>
      </details>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
