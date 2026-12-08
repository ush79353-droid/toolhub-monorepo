'use client';

import { GRAIN_COMMODITIES } from './commodities';
import type {
  GrainConversionFieldErrors,
  GrainConversionInput,
  GrainConversionResult,
  GrainMassUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: GrainConversionInput;
  errors: GrainConversionFieldErrors;
  result: GrainConversionResult | null;
  onChange: (input: GrainConversionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function GrainConversionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<GrainConversionInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="gc-com">
            Agricultural commodity
          </label>
          <select
            id="gc-com"
            className={selectClass}
            value={input.commodityId}
            onChange={(e) => set({ commodityId: e.target.value })}
          >
            {GRAIN_COMMODITIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <FieldError message={errors.commodityId} />
        </div>
        <div>
          <label className={labelClass} htmlFor="gc-amt">
            Amount
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="gc-amt"
                className={inputClass}
                inputMode="decimal"
                value={input.amount}
                onChange={(e) => set({ amount: e.target.value })}
                aria-invalid={Boolean(errors.amount)}
                autoComplete="off"
              />
            </div>
            <select
              className={`${selectClass} w-24 shrink-0`}
              value={input.amountUnit}
              onChange={(e) =>
                set({ amountUnit: e.target.value as GrainMassUnit })
              }
              aria-label="Amount unit"
            >
              <option value="t">t</option>
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
          <FieldError message={errors.amount} />
        </div>
        <div>
          <p className={labelClass}>Bushels</p>
          <div className={readClass}>
            {result ? `${result.primary.bushels} bu` : '—'}
          </div>
        </div>
        <label className="inline-flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.showPrice}
            onChange={(e) => set({ showPrice: e.target.checked })}
          />
          Calculate price per unit
        </label>
        {input.showPrice ? (
          <>
            <div>
              <label className={labelClass} htmlFor="gc-ppb">
                Price per bushel
              </label>
              <div className={shellClass}>
                <input
                  id="gc-ppb"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.pricePerBushel}
                  onChange={(e) => set({ pricePerBushel: e.target.value })}
                  aria-invalid={Boolean(errors.pricePerBushel)}
                  autoComplete="off"
                />
              </div>
              <FieldError message={errors.pricePerBushel} />
            </div>
            <div>
              <p className={labelClass}>Total price</p>
              <div className={readClass}>
                {result?.primary.priceTotal != null
                  ? String(result.primary.priceTotal)
                  : '—'}
              </div>
            </div>
          </>
        ) : null}
      </div>

      <div className={sectionClass}>
        <label className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
          <input
            type="checkbox"
            checked={input.showSecond}
            onChange={(e) => set({ showSecond: e.target.checked })}
          />
          Second commodity
        </label>
        {input.showSecond ? (
          <>
            <div>
              <label className={labelClass} htmlFor="gc-com2">
                Agricultural commodity
              </label>
              <select
                id="gc-com2"
                className={selectClass}
                value={input.commodityId2}
                onChange={(e) => set({ commodityId2: e.target.value })}
              >
                {GRAIN_COMMODITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <FieldError message={errors.commodityId2} />
            </div>
            <div>
              <label className={labelClass} htmlFor="gc-amt2">
                Amount
              </label>
              <div className="flex gap-2">
                <div className={shellClass}>
                  <input
                    id="gc-amt2"
                    className={inputClass}
                    inputMode="decimal"
                    value={input.amount2}
                    onChange={(e) => set({ amount2: e.target.value })}
                    aria-invalid={Boolean(errors.amount2)}
                    autoComplete="off"
                  />
                </div>
                <select
                  className={`${selectClass} w-24 shrink-0`}
                  value={input.amountUnit2}
                  onChange={(e) =>
                    set({ amountUnit2: e.target.value as GrainMassUnit })
                  }
                  aria-label="Second amount unit"
                >
                  <option value="t">t</option>
                  <option value="kg">kg</option>
                  <option value="lb">lb</option>
                </select>
              </div>
              <FieldError message={errors.amount2} />
            </div>
            <div>
              <p className={labelClass}>Bushels</p>
              <div className={readClass}>
                {result?.secondary
                  ? `${result.secondary.bushels} bu`
                  : '—'}
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                checked={input.showPrice2}
                onChange={(e) => set({ showPrice2: e.target.checked })}
              />
              Calculate price per unit
            </label>
            {input.showPrice2 ? (
              <>
                <div>
                  <label className={labelClass} htmlFor="gc-ppb2">
                    Price per bushel
                  </label>
                  <div className={shellClass}>
                    <input
                      id="gc-ppb2"
                      className={inputClass}
                      inputMode="decimal"
                      value={input.pricePerBushel2}
                      onChange={(e) =>
                        set({ pricePerBushel2: e.target.value })
                      }
                      aria-invalid={Boolean(errors.pricePerBushel2)}
                      autoComplete="off"
                    />
                  </div>
                  <FieldError message={errors.pricePerBushel2} />
                </div>
                <div>
                  <p className={labelClass}>Total price</p>
                  <div className={readClass}>
                    {result?.secondary?.priceTotal != null
                      ? String(result.secondary.priceTotal)
                      : '—'}
                  </div>
                </div>
              </>
            ) : null}
          </>
        ) : null}
      </div>

      {result ? (
        <div className="rounded-xl border border-border bg-white p-3 text-sm text-muted-foreground sm:p-4">
          <p className="font-medium text-accent">{result.interpretation}</p>
          <p className="mt-2 text-xs">{result.disclaimer}</p>
        </div>
      ) : null}
    </div>
  );
}
