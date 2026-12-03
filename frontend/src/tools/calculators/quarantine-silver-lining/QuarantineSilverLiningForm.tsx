'use client';

import {
  EXAMPLE_PATCH,
  type BenefitType,
  type CommuteMethod,
  type CongestionLevel,
  type CurrencyCode,
  type DurationUnit,
  type EmissionsMode,
  type EngineType,
  type FuelEconomyUnit,
  type PublicTransportType,
  type QuarantineFieldErrors,
  type QuarantineSilverLiningInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: QuarantineSilverLiningInput;
  errors: QuarantineFieldErrors;
  onChange: (next: QuarantineSilverLiningInput) => void;
}

export function QuarantineSilverLiningForm({
  input,
  errors,
  onChange,
}: Props) {
  const set = (patch: Partial<QuarantineSilverLiningInput>) =>
    onChange({ ...input, ...patch });

  const toggleBenefit = (b: BenefitType) => {
    const benefits = input.benefits.includes(b)
      ? input.benefits.filter((x) => x !== b)
      : [...input.benefits, b];
    set({ benefits });
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Educational estimates of commute time, cost, and emissions that might be
        avoided during remote work or a historical lockdown. Lockdowns often
        involve serious hardship—this is not a net benefit verdict or medical
        advice.
      </p>

      <button
        type="button"
        className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
        onClick={() => onChange({ ...input, ...EXAMPLE_PATCH })}
      >
        Load example (8 weeks)
      </button>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ lockdownOpen: !input.lockdownOpen })}
          aria-expanded={input.lockdownOpen}
        >
          Lockdown or remote-work period
          <span className="text-xs font-normal text-muted-foreground">
            {input.lockdownOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.lockdownOpen ? (
          <div className="mt-3 space-y-3">
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <div>
                <label className={labelClass} htmlFor="q-dur">
                  Total duration
                </label>
                <input
                  id="q-dur"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.durationValue}
                  onChange={(e) => set({ durationValue: e.target.value })}
                />
                {errors.durationValue ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.durationValue}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="q-dur-unit">
                  Unit
                </label>
                <select
                  id="q-dur-unit"
                  className={inputClass}
                  value={input.durationUnit}
                  onChange={(e) =>
                    set({ durationUnit: e.target.value as DurationUnit })
                  }
                >
                  <option value="days">Days</option>
                  <option value="weeks">Weeks</option>
                  <option value="months">Months (avg)</option>
                  <option value="years">Years (avg)</option>
                </select>
              </div>
            </div>
            <p className={hintClass}>
              1 week = 7 days; 1 month = 365.2425/12 days; 1 year = 365.2425
              days.
            </p>
            <fieldset>
              <legend className={labelClass}>What would you like to calculate?</legend>
              <div className="flex flex-wrap gap-3">
                {(
                  [
                    ['time', 'Time savings'],
                    ['financial', 'Financial savings'],
                    ['ecological', 'Ecological benefits'],
                  ] as const
                ).map(([id, label]) => (
                  <label
                    key={id}
                    className="inline-flex items-center gap-2 text-sm text-accent"
                  >
                    <input
                      type="checkbox"
                      checked={input.benefits.includes(id)}
                      onChange={() => toggleBenefit(id)}
                    />
                    {label}
                  </label>
                ))}
              </div>
              {errors.benefits ? (
                <p className="mt-1 text-xs text-destructive">{errors.benefits}</p>
              ) : null}
            </fieldset>
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ commuteOpen: !input.commuteOpen })}
          aria-expanded={input.commuteOpen}
        >
          Your usual commute
          <span className="text-xs font-normal text-muted-foreground">
            {input.commuteOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.commuteOpen ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="q-method">
                Commuting method
              </label>
              <select
                id="q-method"
                className={inputClass}
                value={input.commuteMethod}
                onChange={(e) =>
                  set({ commuteMethod: e.target.value as CommuteMethod })
                }
              >
                <option value="car">Car</option>
                <option value="public-transport">Public transport</option>
                <option value="walking">Walking</option>
                <option value="cycling">Cycling</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="q-days">
                Commuting days per week
              </label>
              <input
                id="q-days"
                type="number"
                min={0}
                max={7}
                step={1}
                className={inputClass}
                value={input.commuteDaysPerWeek}
                onChange={(e) => set({ commuteDaysPerWeek: e.target.value })}
              />
              {errors.commuteDaysPerWeek ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.commuteDaysPerWeek}
                </p>
              ) : null}
            </div>
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <div>
                <label className={labelClass} htmlFor="q-time">
                  Total daily round-trip commute time
                </label>
                <input
                  id="q-time"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.dailyRoundTripTime}
                  onChange={(e) =>
                    set({ dailyRoundTripTime: e.target.value })
                  }
                />
                {errors.dailyRoundTripTime ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.dailyRoundTripTime}
                  </p>
                ) : (
                  <p className={hintClass}>Round-trip, not one-way.</p>
                )}
              </div>
              <div>
                <label className={labelClass} htmlFor="q-time-unit">
                  Unit
                </label>
                <select
                  id="q-time-unit"
                  className={inputClass}
                  value={input.dailyRoundTripUnit}
                  onChange={(e) =>
                    set({
                      dailyRoundTripUnit: e.target.value as 'minutes' | 'hours',
                    })
                  }
                >
                  <option value="minutes">Minutes/day</option>
                  <option value="hours">Hours/day</option>
                </select>
              </div>
            </div>
            <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
              <div>
                <label className={labelClass} htmlFor="q-dist">
                  One-way commute distance
                </label>
                <input
                  id="q-dist"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.oneWayDistance}
                  onChange={(e) => set({ oneWayDistance: e.target.value })}
                />
                {errors.oneWayDistance ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.oneWayDistance}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="q-dist-unit">
                  Unit
                </label>
                <select
                  id="q-dist-unit"
                  className={inputClass}
                  value={input.distanceUnit}
                  onChange={(e) =>
                    set({
                      distanceUnit: e.target.value as 'km' | 'miles',
                    })
                  }
                >
                  <option value="km">Kilometers</option>
                  <option value="miles">Miles</option>
                </select>
              </div>
            </div>
            {input.commuteMethod === 'car' ? (
              <div>
                <label className={labelClass} htmlFor="q-cong">
                  Congestion level
                </label>
                <select
                  id="q-cong"
                  className={inputClass}
                  value={input.congestion}
                  onChange={(e) =>
                    set({ congestion: e.target.value as CongestionLevel })
                  }
                >
                  <option value="free">Free-flow</option>
                  <option value="light">Light</option>
                  <option value="moderate">Moderate</option>
                  <option value="heavy">Heavy</option>
                  <option value="rush">Rush-hour</option>
                </select>
                <p className={hintClass}>
                  Applies only as an illustrative fuel-use multiplier when fuel
                  consumption is entered—not a measured emissions model.
                </p>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {input.commuteMethod === 'car' ? (
        <div className={sectionClass}>
          <button
            type="button"
            className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
            onClick={() => set({ vehicleOpen: !input.vehicleOpen })}
            aria-expanded={input.vehicleOpen}
          >
            My car
            <span className="text-xs font-normal text-muted-foreground">
              {input.vehicleOpen ? 'Hide' : 'Show'}
            </span>
          </button>
          {input.vehicleOpen ? (
            <div className="mt-3 space-y-3">
              <div>
                <label className={labelClass} htmlFor="q-engine">
                  Engine type
                </label>
                <select
                  id="q-engine"
                  className={inputClass}
                  value={input.engineType}
                  onChange={(e) =>
                    set({ engineType: e.target.value as EngineType })
                  }
                >
                  <option value="petrol">Petrol/Gasoline</option>
                  <option value="diesel">Diesel</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="phev">Plug-in hybrid</option>
                  <option value="electric">Electric</option>
                  <option value="other">Other/Unknown</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="q-year">
                  Production year (optional)
                </label>
                <input
                  id="q-year"
                  type="number"
                  className={inputClass}
                  value={input.productionYear}
                  onChange={(e) => set({ productionYear: e.target.value })}
                />
                <p className={hintClass}>
                  Descriptive only—not used to invent emissions.
                </p>
                {errors.productionYear ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.productionYear}
                  </p>
                ) : null}
              </div>
              <div className="grid gap-2 sm:grid-cols-[1fr_auto]">
                <div>
                  <label className={labelClass} htmlFor="q-fuel">
                    Average fuel consumption (optional)
                  </label>
                  <input
                    id="q-fuel"
                    type="number"
                    min={0}
                    step="any"
                    className={inputClass}
                    value={input.fuelEconomy}
                    onChange={(e) => set({ fuelEconomy: e.target.value })}
                  />
                  {errors.fuelEconomy ? (
                    <p className="mt-1 text-xs text-destructive">
                      {errors.fuelEconomy}
                    </p>
                  ) : null}
                </div>
                <div>
                  <label className={labelClass} htmlFor="q-fuel-unit">
                    Unit
                  </label>
                  <select
                    id="q-fuel-unit"
                    className={inputClass}
                    value={input.fuelEconomyUnit}
                    onChange={(e) =>
                      set({
                        fuelEconomyUnit: e.target.value as FuelEconomyUnit,
                      })
                    }
                  >
                    <option value="l100km">L/100 km</option>
                    <option value="kmL">km/L</option>
                    <option value="mpgUS">mpg (US)</option>
                    <option value="mpgImp">mpg (Imperial)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className={labelClass} htmlFor="q-fuel-price">
                  Fuel price per liter (optional)
                </label>
                <input
                  id="q-fuel-price"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.fuelPrice}
                  onChange={(e) => set({ fuelPrice: e.target.value })}
                />
                {errors.fuelPrice ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.fuelPrice}
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor="q-em-mode">
                  Emissions mode
                </label>
                <select
                  id="q-em-mode"
                  className={inputClass}
                  value={input.emissionsMode}
                  onChange={(e) =>
                    set({ emissionsMode: e.target.value as EmissionsMode })
                  }
                >
                  <option value="custom-gkm">Custom g CO₂/km</option>
                  <option value="factor">Fuel-based estimate</option>
                </select>
              </div>
              <div>
                <label className={labelClass} htmlFor="q-gkm">
                  Vehicle emissions (g CO₂/km)
                </label>
                <input
                  id="q-gkm"
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={input.emissionsGPerKm}
                  onChange={(e) => set({ emissionsGPerKm: e.target.value })}
                />
                {errors.emissionsGPerKm ? (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.emissionsGPerKm}
                  </p>
                ) : (
                  <p className={hintClass}>
                    Custom values override fuel-based CO₂ when provided.
                  </p>
                )}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {input.commuteMethod === 'public-transport' ? (
        <div className={sectionClass}>
          <p className="text-sm font-semibold text-accent">Public transport</p>
          <div className="mt-3">
            <label className={labelClass} htmlFor="q-pt">
              Transport type
            </label>
            <select
              id="q-pt"
              className={inputClass}
              value={input.publicTransportType}
              onChange={(e) =>
                set({
                  publicTransportType: e.target.value as PublicTransportType,
                })
              }
            >
              <option value="bus">Bus</option>
              <option value="train">Train</option>
              <option value="metro">Metro/Subway</option>
              <option value="tram">Tram</option>
              <option value="other">Other</option>
            </select>
            <p className={hintClass}>
              Uses approximate passenger-km emissions factors (estimates).
            </p>
          </div>
        </div>
      ) : null}

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ moneyOpen: !input.moneyOpen })}
          aria-expanded={input.moneyOpen}
        >
          Potential commute cost savings
          <span className="text-xs font-normal text-muted-foreground">
            {input.moneyOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.moneyOpen ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="q-cur">
                Currency (labels only)
              </label>
              <select
                id="q-cur"
                className={inputClass}
                value={input.currency}
                onChange={(e) =>
                  set({ currency: e.target.value as CurrencyCode })
                }
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="PKR">PKR</option>
                <option value="INR">INR</option>
              </select>
            </div>
            {(
              [
                ['dailyParking', 'Daily parking', input.dailyParking, 'dailyParking'],
                ['dailyToll', 'Daily tolls', input.dailyToll, 'dailyToll'],
                ['dailyTicket', 'Daily ticket cost', input.dailyTicket, 'dailyTicket'],
                [
                  'dailyOtherCommute',
                  'Other daily commute costs',
                  input.dailyOtherCommute,
                  'dailyOtherCommute',
                ],
                [
                  'dailyHomeExtra',
                  'Additional daily home-working costs',
                  input.dailyHomeExtra,
                  'dailyHomeExtra',
                ],
              ] as const
            ).map(([key, label, value, err]) => (
              <div key={key}>
                <label className={labelClass} htmlFor={`q-${key}`}>
                  {label}
                </label>
                <input
                  id={`q-${key}`}
                  type="number"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={value}
                  onChange={(e) => set({ [key]: e.target.value })}
                />
                {errors[err] ? (
                  <p className="mt-1 text-xs text-destructive">{errors[err]}</p>
                ) : null}
              </div>
            ))}
            <p className={hintClass}>
              Commute costs × avoided commute days; home extras × calendar days
              in the period.
            </p>
          </div>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-destructive" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
