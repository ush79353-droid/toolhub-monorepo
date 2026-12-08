'use client';

import type {
  AreaUnit,
  ChargeType,
  LawnMowingCostFieldErrors,
  LawnMowingCostInput,
  LawnMowingCostResult,
  MowingMode,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

const AREA_UNITS: { value: AreaUnit; label: string }[] = [
  { value: 'm2', label: 'm²' },
  { value: 'ha', label: 'ha' },
  { value: 'acre', label: 'acre' },
];

interface Props {
  input: LawnMowingCostInput;
  errors: LawnMowingCostFieldErrors;
  result: LawnMowingCostResult | null;
  onChange: (input: LawnMowingCostInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function LawnMowingCostForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<LawnMowingCostInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">
          Select mowing calculation
        </legend>
        <div className="flex flex-col gap-2 text-sm text-accent">
          {(
            [
              ['cost', 'Lawn mowing cost'],
              ['efficiency', 'Mower efficiency and time'],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="mow-mode"
                checked={input.mode === value}
                onChange={() => set({ mode: value as MowingMode })}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {input.mode === 'cost' ? (
        <div className={sectionClass}>
          <fieldset>
            <legend className={labelClass}>The company charges</legend>
            <div className="flex flex-wrap gap-4 text-sm text-accent">
              {(
                [
                  ['perArea', 'Per area'],
                  ['perHour', 'Per hour'],
                ] as const
              ).map(([value, label]) => (
                <label key={value} className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    name="mow-charge"
                    checked={input.chargeType === value}
                    onChange={() => set({ chargeType: value as ChargeType })}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          {input.chargeType === 'perArea' ? (
            <>
              <div>
                <label className={labelClass} htmlFor="mow-price">
                  Mowing price
                </label>
                <div className="flex gap-2">
                  <div className={shellClass}>
                    <input
                      id="mow-price"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.pricePerArea}
                      onChange={(e) => set({ pricePerArea: e.target.value })}
                      aria-invalid={Boolean(errors.pricePerArea)}
                      autoComplete="off"
                    />
                  </div>
                  <select
                    className={selectClass}
                    value={input.priceUnit}
                    onChange={(e) =>
                      set({ priceUnit: e.target.value as AreaUnit })
                    }
                    aria-label="Price area unit"
                  >
                    {AREA_UNITS.map((u) => (
                      <option key={u.value} value={u.value}>
                        {`PKR/${u.label}`}
                      </option>
                    ))}
                  </select>
                </div>
                <FieldError message={errors.pricePerArea} />
              </div>
              <div>
                <label className={labelClass} htmlFor="mow-area">
                  Area to mow
                </label>
                <div className="flex gap-2">
                  <div className={shellClass}>
                    <input
                      id="mow-area"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.areaValue}
                      onChange={(e) => set({ areaValue: e.target.value })}
                      aria-invalid={Boolean(errors.areaValue)}
                      autoComplete="off"
                    />
                  </div>
                  <select
                    className={selectClass}
                    value={input.areaUnit}
                    onChange={(e) =>
                      set({ areaUnit: e.target.value as AreaUnit })
                    }
                    aria-label="Area unit"
                  >
                    {AREA_UNITS.map((u) => (
                      <option key={u.value} value={u.value}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                </div>
                <FieldError message={errors.areaValue} />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className={labelClass} htmlFor="mow-ph">
                  Mowing price per hour
                </label>
                <div className={shellClass}>
                  <input
                    id="mow-ph"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.pricePerHour}
                    onChange={(e) => set({ pricePerHour: e.target.value })}
                    aria-invalid={Boolean(errors.pricePerHour)}
                    autoComplete="off"
                  />
                  <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                    PKR/h
                  </span>
                </div>
                <FieldError message={errors.pricePerHour} />
              </div>
              <div>
                <label className={labelClass} htmlFor="mow-hrs">
                  Hours of work
                </label>
                <div className={shellClass}>
                  <input
                    id="mow-hrs"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.hours}
                    onChange={(e) => set({ hours: e.target.value })}
                    aria-invalid={Boolean(errors.hours)}
                    autoComplete="off"
                  />
                  <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                    h
                  </span>
                </div>
                <FieldError message={errors.hours} />
              </div>
            </>
          )}

          <div>
            <p className={labelClass}>Total cost</p>
            <div className={readClass}>
              {result?.totalCost != null
                ? `${result.totalCost.toFixed(2)} PKR`
                : '—'}
            </div>
          </div>
        </div>
      ) : (
        <div className={sectionClass}>
          <div>
            <label className={labelClass} htmlFor="eff-area">
              Area to mow
            </label>
            <div className="flex gap-2">
              <div className={shellClass}>
                <input
                  id="eff-area"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.mowAreaValue}
                  onChange={(e) => set({ mowAreaValue: e.target.value })}
                  aria-invalid={Boolean(errors.mowAreaValue)}
                  autoComplete="off"
                />
              </div>
              <select
                className={selectClass}
                value={input.mowAreaUnit}
                onChange={(e) =>
                  set({ mowAreaUnit: e.target.value as AreaUnit })
                }
              >
                {AREA_UNITS.map((u) => (
                  <option key={u.value} value={u.value}>
                    {u.label}
                  </option>
                ))}
              </select>
            </div>
            <FieldError message={errors.mowAreaValue} />
          </div>
          <div>
            <label className={labelClass} htmlFor="eff-spd">
              Mower speed
            </label>
            <div className={shellClass}>
              <input
                id="eff-spd"
                className={inputClass}
                inputMode="decimal"
                value={input.mowSpeedMps}
                onChange={(e) => set({ mowSpeedMps: e.target.value })}
                aria-invalid={Boolean(errors.mowSpeedMps)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                m/s
              </span>
            </div>
            <FieldError message={errors.mowSpeedMps} />
          </div>
          <div>
            <label className={labelClass} htmlFor="eff-w">
              Cutting width
            </label>
            <div className={shellClass}>
              <input
                id="eff-w"
                className={inputClass}
                inputMode="decimal"
                value={input.mowWidthM}
                onChange={(e) => set({ mowWidthM: e.target.value })}
                aria-invalid={Boolean(errors.mowWidthM)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                m
              </span>
            </div>
            <FieldError message={errors.mowWidthM} />
          </div>
          <div>
            <label className={labelClass} htmlFor="eff-m">
              Efficiency margin
            </label>
            <div className={shellClass}>
              <input
                id="eff-m"
                className={inputClass}
                inputMode="decimal"
                value={input.errorMarginPercent}
                onChange={(e) => set({ errorMarginPercent: e.target.value })}
                aria-invalid={Boolean(errors.errorMarginPercent)}
                autoComplete="off"
              />
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                %
              </span>
            </div>
            <FieldError message={errors.errorMarginPercent} />
          </div>
          <div>
            <p className={labelClass}>Mowing efficiency</p>
            <div className={readClass}>
              {result?.mowingEfficiencyM2s != null
                ? `${result.mowingEfficiencyM2s} m²/s`
                : '—'}
            </div>
          </div>
          <div>
            <p className={labelClass}>Mowing time</p>
            <div className={readClass}>
              {result?.mowingTimeHours != null
                ? `${result.mowingTimeHours} h`
                : '—'}
            </div>
          </div>
        </div>
      )}

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
    </div>
  );
}
