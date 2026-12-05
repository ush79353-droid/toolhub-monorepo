'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  type AgeGroup,
  type BodyCoverage,
  type DurationUnit,
  type HeightUnit,
  type PackageUnit,
  type SunscreenFieldErrors,
  type SunscreenInput,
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
  input: SunscreenInput;
  errors: SunscreenFieldErrors;
  onChange: (next: SunscreenInput) => void;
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

export function SunscreenForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<SunscreenInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Estimate sunscreen quantity from body size, exposed area, outdoor time,
        and reapplication. Defaults (2 mg/cm², 1 g/mL) are labeled assumptions—not
        medical prescriptions or product guarantees.
      </p>

      <Section
        title="Personal details"
        open={input.detailsOpen}
        onToggle={() => set({ detailsOpen: !input.detailsOpen })}
      >
        <fieldset>
          <legend className={labelClass}>Who needs sunscreen?</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="ss-age"
                checked={input.ageGroup === 'adult'}
                onChange={() => set({ ageGroup: 'adult' satisfies AgeGroup })}
              />
              Adult
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="ss-age"
                checked={input.ageGroup === 'child'}
                onChange={() => set({ ageGroup: 'child' })}
              />
              Child
            </label>
          </div>
          <p className={hintClass}>
            Mosteller BSA is used for both as an estimate. Infants under 6 months:
            prioritize shade/clothing and ask a pediatric clinician.
          </p>
        </fieldset>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ss-weight">
              Body weight
            </label>
            <input
              id="ss-weight"
              className={inputClass}
              inputMode="decimal"
              value={input.weight}
              onChange={(e) => set({ weight: e.target.value })}
            />
            <FieldError message={errors.weight} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ss-weight-unit">
              Weight unit
            </label>
            <select
              id="ss-weight-unit"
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

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ss-height">
              Body height
            </label>
            <input
              id="ss-height"
              className={inputClass}
              inputMode="decimal"
              value={input.height}
              onChange={(e) => set({ height: e.target.value })}
            />
            <FieldError message={errors.height} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ss-height-unit">
              Height unit
            </label>
            <select
              id="ss-height-unit"
              className={inputClass}
              value={input.heightUnit}
              onChange={(e) =>
                set({ heightUnit: e.target.value as HeightUnit })
              }
            >
              <option value="cm">cm</option>
              <option value="m">m</option>
              <option value="in">in</option>
              <option value="ft">ft</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="ss-coverage">
            Body coverage
          </label>
          <select
            id="ss-coverage"
            className={inputClass}
            value={input.bodyCoverage}
            onChange={(e) =>
              set({ bodyCoverage: e.target.value as BodyCoverage })
            }
          >
            <option value="full-body">Full body (~100%)</option>
            <option value="face-neck">Face & neck (~9%)</option>
            <option value="face-neck-ears">Face, neck & ears (~10%)</option>
            <option value="arms">Arms (~14%)</option>
            <option value="legs">Legs (~32%)</option>
            <option value="arms-legs">Arms & legs (~46%)</option>
            <option value="custom">Custom exposed %</option>
          </select>
          <p className={hintClass}>
            Regional fractions are illustrations—not precise anatomy.
          </p>
        </div>

        {input.bodyCoverage === 'custom' ? (
          <div>
            <label className={labelClass} htmlFor="ss-custom">
              Exposed body percentage
            </label>
            <input
              id="ss-custom"
              className={inputClass}
              inputMode="decimal"
              value={input.customExposedPercent}
              onChange={(e) => set({ customExposedPercent: e.target.value })}
            />
            <FieldError message={errors.customExposedPercent} />
          </div>
        ) : null}
      </Section>

      <Section
        title="Sunscreen application"
        open={input.applicationOpen}
        onToggle={() => set({ applicationOpen: !input.applicationOpen })}
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ss-outdoor">
              Time outdoors
            </label>
            <input
              id="ss-outdoor"
              className={inputClass}
              inputMode="decimal"
              value={input.outdoorAmount}
              onChange={(e) => set({ outdoorAmount: e.target.value })}
            />
            <FieldError message={errors.outdoorAmount} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ss-outdoor-unit">
              Outdoor unit
            </label>
            <select
              id="ss-outdoor-unit"
              className={inputClass}
              value={input.outdoorUnit}
              onChange={(e) =>
                set({ outdoorUnit: e.target.value as DurationUnit })
              }
            >
              <option value="hours">Hours</option>
              <option value="minutes">Minutes</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="ss-interval">
            Reapplication interval (hours)
          </label>
          <input
            id="ss-interval"
            className={inputClass}
            inputMode="decimal"
            value={input.reapplicationIntervalHours}
            onChange={(e) =>
              set({ reapplicationIntervalHours: e.target.value })
            }
            disabled={input.manualApplications}
          />
          <p className={hintClass}>
            Common guidance ≈ every 2 hours outdoors, and sooner after swimming,
            sweating, or towel drying (product label). Water-resistant ≠ waterproof.
          </p>
          <FieldError message={errors.reapplicationIntervalHours} />
        </div>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.manualApplications}
            onChange={(e) => set({ manualApplications: e.target.checked })}
          />
          Override applications per day manually
        </label>
        {input.manualApplications ? (
          <div>
            <label className={labelClass} htmlFor="ss-apps">
              Applications per day
            </label>
            <input
              id="ss-apps"
              className={inputClass}
              inputMode="numeric"
              value={input.applicationsPerDay}
              onChange={(e) => set({ applicationsPerDay: e.target.value })}
            />
            <FieldError message={errors.applicationsPerDay} />
          </div>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ss-days">
              Number of days
            </label>
            <input
              id="ss-days"
              className={inputClass}
              inputMode="decimal"
              value={input.vacationDays}
              onChange={(e) => set({ vacationDays: e.target.value })}
            />
            <FieldError message={errors.vacationDays} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ss-people">
              Number of people
            </label>
            <input
              id="ss-people"
              className={inputClass}
              inputMode="numeric"
              value={input.people}
              onChange={(e) => set({ people: e.target.value })}
            />
            <FieldError message={errors.people} />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ss-pack">
              Package size
            </label>
            <input
              id="ss-pack"
              className={inputClass}
              inputMode="decimal"
              value={input.packageSize}
              onChange={(e) => set({ packageSize: e.target.value })}
            />
            <FieldError message={errors.packageSize} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ss-pack-unit">
              Package unit
            </label>
            <select
              id="ss-pack-unit"
              className={inputClass}
              value={input.packageUnit}
              onChange={(e) =>
                set({ packageUnit: e.target.value as PackageUnit })
              }
            >
              <option value="ml">mL</option>
              <option value="g">g</option>
              <option value="us-fl-oz">US fl oz</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ss-app-dens">
              Application density (mg/cm²)
            </label>
            <input
              id="ss-app-dens"
              className={inputClass}
              inputMode="decimal"
              value={input.applicationDensityMgCm2}
              onChange={(e) =>
                set({ applicationDensityMgCm2: e.target.value })
              }
            />
            <p className={hintClass}>SPF test reference often 2 mg/cm².</p>
            <FieldError message={errors.applicationDensityMgCm2} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ss-prod-dens">
              Product density (g/mL)
            </label>
            <input
              id="ss-prod-dens"
              className={inputClass}
              inputMode="decimal"
              value={input.sunscreenDensityGPerMl}
              onChange={(e) =>
                set({ sunscreenDensityGPerMl: e.target.value })
              }
            />
            <p className={hintClass}>
              Default 1 g/mL is an estimate—not universal for all formulas.
            </p>
            <FieldError message={errors.sunscreenDensityGPerMl} />
          </div>
        </div>
      </Section>

      <Section
        title="Cost (optional)"
        open={input.costOpen}
        onToggle={() => set({ costOpen: !input.costOpen })}
      >
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.includeCost}
            onChange={(e) => set({ includeCost: e.target.checked })}
          />
          Estimate package purchase cost
        </label>
        {input.includeCost ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="ss-price">
                Price per package
              </label>
              <input
                id="ss-price"
                className={inputClass}
                inputMode="decimal"
                value={input.packagePrice}
                onChange={(e) => set({ packagePrice: e.target.value })}
              />
              <FieldError message={errors.packagePrice} />
            </div>
            <div>
              <label className={labelClass} htmlFor="ss-currency">
                Currency
              </label>
              <CurrencySelect
                id="ss-currency"
                value={input.currency}
                onChange={(currency: SupportedCurrency) => set({ currency })}
              />
              <p className={hintClass}>Labels amounts only—no FX conversion.</p>
            </div>
          </div>
        ) : null}
      </Section>

      <FieldError message={errors.form} />
    </div>
  );
}
