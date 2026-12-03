'use client';

import type { ReactNode } from 'react';
import {
  LENGTH_UNITS,
  RATE_UNITS,
  TIME_UNITS,
  type HairGrowthFieldErrors,
  type HairGrowthInput,
  type LengthUnit,
  type RateUnit,
  type TimeUnit,
} from './types';
import {
  normalizeGrowthRateCmPerDay,
  rateCmPerDayToDisplay,
} from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: HairGrowthInput;
  errors: HairGrowthFieldErrors;
  onChange: (next: HairGrowthInput) => void;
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

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function unitLabel(u: string): string {
  return u;
}

export function HairGrowthForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<HairGrowthInput>) =>
    onChange({ ...input, ...patch });

  const changeRateUnit = (next: RateUnit) => {
    const n = Number(input.growthRate.trim().replace(/,/g, ''));
    if (!Number.isFinite(n) || n < 0) {
      set({ rateUnit: next });
      return;
    }
    const cmDay = normalizeGrowthRateCmPerDay(n, input.rateUnit);
    const converted = rateCmPerDayToDisplay(cmDay, next);
    const rounded =
      Math.abs(converted) >= 10
        ? String(Math.round(converted * 1000) / 1000)
        : String(Math.round(converted * 1e6) / 1e6);
    set({ rateUnit: next, growthRate: rounded });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate growth over a period and time to a target length using a rate
        you enter. Defaults like 1 cm/month are illustrative averages—not
        guaranteed personal results.
      </p>

      <Section
        title="Hair growth details"
        open={input.detailsOpen}
        onToggle={() => set({ detailsOpen: !input.detailsOpen })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="hg-rate">
              Hair growth rate
            </label>
            <input
              id="hg-rate"
              className={inputClass}
              inputMode="decimal"
              value={input.growthRate}
              onChange={(e) => set({ growthRate: e.target.value })}
            />
            <FieldError message={errors.growthRate} />
          </div>
          <div>
            <label className={labelClass} htmlFor="hg-rate-unit">
              Rate unit
            </label>
            <select
              id="hg-rate-unit"
              className={inputClass}
              value={input.rateUnit}
              onChange={(e) => changeRateUnit(e.target.value as RateUnit)}
            >
              {RATE_UNITS.map((u) => (
                <option key={u} value={u}>
                  {unitLabel(u)}
                </option>
              ))}
            </select>
            <p className={hintClass}>
              Switching units preserves the physical rate.
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="hg-duration">
              Growth duration
            </label>
            <input
              id="hg-duration"
              className={inputClass}
              inputMode="decimal"
              value={input.duration}
              onChange={(e) => set({ duration: e.target.value })}
            />
            <FieldError message={errors.duration} />
          </div>
          <div>
            <label className={labelClass} htmlFor="hg-dur-unit">
              Duration unit
            </label>
            <select
              id="hg-dur-unit"
              className={inputClass}
              value={input.durationUnit}
              onChange={(e) =>
                set({ durationUnit: e.target.value as TimeUnit })
              }
            >
              {TIME_UNITS.map((u) => (
                <option key={u} value={u}>
                  {u === 'month'
                    ? 'months (avg ≈ 30.44 d)'
                    : u === 'year'
                      ? 'years (365.2425 d)'
                      : `${u}s`}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="hg-display">
            Display length unit
          </label>
          <select
            id="hg-display"
            className={inputClass}
            value={input.displayUnit}
            onChange={(e) =>
              set({ displayUnit: e.target.value as LengthUnit })
            }
          >
            {LENGTH_UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </Section>

      <Section
        title="Current and target length"
        open={input.lengthOpen}
        onToggle={() => set({ lengthOpen: !input.lengthOpen })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="hg-current">
              Current hair length
            </label>
            <input
              id="hg-current"
              className={inputClass}
              inputMode="decimal"
              value={input.currentLength}
              onChange={(e) => set({ currentLength: e.target.value })}
            />
            <FieldError message={errors.currentLength} />
          </div>
          <div>
            <label className={labelClass} htmlFor="hg-current-unit">
              Current unit
            </label>
            <select
              id="hg-current-unit"
              className={inputClass}
              value={input.currentUnit}
              onChange={(e) =>
                set({ currentUnit: e.target.value as LengthUnit })
              }
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="hg-target">
              Target hair length (optional)
            </label>
            <input
              id="hg-target"
              className={inputClass}
              inputMode="decimal"
              value={input.targetLength}
              onChange={(e) => set({ targetLength: e.target.value })}
            />
            <FieldError message={errors.targetLength} />
          </div>
          <div>
            <label className={labelClass} htmlFor="hg-target-unit">
              Target unit
            </label>
            <select
              id="hg-target-unit"
              className={inputClass}
              value={input.targetUnit}
              onChange={(e) =>
                set({ targetUnit: e.target.value as LengthUnit })
              }
            >
              {LENGTH_UNITS.map((u) => (
                <option key={u} value={u}>
                  {u}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="hg-start">
            Calculation start date (optional)
          </label>
          <input
            id="hg-start"
            type="date"
            className={inputClass}
            value={input.startDate}
            onChange={(e) => set({ startDate: e.target.value })}
          />
          <p className={hintClass}>
            Used to estimate a calendar target date from time-to-target (whole
            days).
          </p>
          <FieldError message={errors.startDate} />
        </div>
      </Section>

      <Section
        title="Haircut planning (optional)"
        open={input.haircutOpen}
        onToggle={() => set({ haircutOpen: !input.haircutOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.haircutEnabled}
            onChange={(e) => set({ haircutEnabled: e.target.checked })}
          />
          Subtract planned haircuts from period growth
        </label>
        {input.haircutEnabled ? (
          <div className="space-y-3">
            <p className={hintClass}>
              Planning only—not a prediction of hair health. Haircuts are counted
              as floor(duration ÷ interval).
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="hg-cut-int">
                  Haircut interval
                </label>
                <input
                  id="hg-cut-int"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.haircutInterval}
                  onChange={(e) => set({ haircutInterval: e.target.value })}
                />
                <FieldError message={errors.haircutInterval} />
              </div>
              <div>
                <label className={labelClass} htmlFor="hg-cut-unit">
                  Interval unit
                </label>
                <select
                  id="hg-cut-unit"
                  className={inputClass}
                  value={input.haircutIntervalUnit}
                  onChange={(e) =>
                    set({
                      haircutIntervalUnit: e.target.value as TimeUnit,
                    })
                  }
                >
                  {TIME_UNITS.map((u) => (
                    <option key={u} value={u}>
                      {u}s
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="hg-cut-len">
                  Length removed per haircut
                </label>
                <input
                  id="hg-cut-len"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.lengthRemovedPerCut}
                  onChange={(e) =>
                    set({ lengthRemovedPerCut: e.target.value })
                  }
                />
                <FieldError message={errors.lengthRemovedPerCut} />
              </div>
              <div>
                <label className={labelClass} htmlFor="hg-cut-len-unit">
                  Removal unit
                </label>
                <select
                  id="hg-cut-len-unit"
                  className={inputClass}
                  value={input.haircutLengthUnit}
                  onChange={(e) =>
                    set({
                      haircutLengthUnit: e.target.value as LengthUnit,
                    })
                  }
                >
                  {LENGTH_UNITS.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        ) : null}
      </Section>

      <FieldError message={errors.form} />
      <FieldError message={errors.target} />
    </div>
  );
}
