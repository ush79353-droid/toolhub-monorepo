'use client';

import { fromFlOz } from './calculation';
import {
  AGE_BAND_OPTIONS,
  type BufferOption,
  type ExclusivePumpingFieldErrors,
  type ExclusivePumpingInput,
  type ExclusivePumpingResult,
  type MilkAgeBand,
  type VolumeUnit,
  type WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-l-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const unitClass =
  'h-11 shrink-0 rounded-r-lg border border-l-0 border-border bg-muted/30 px-2 text-sm text-accent outline-none';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: ExclusivePumpingInput;
  errors: ExclusivePumpingFieldErrors;
  result: ExclusivePumpingResult | null;
  onChange: (input: ExclusivePumpingInput) => void;
}

function fmt(n: number | null | undefined): string {
  if (n == null || !Number.isFinite(n)) return '';
  return String(n);
}

export function ExclusivePumpingForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<ExclusivePumpingInput>) =>
    onChange({ ...input, ...patch });

  const estUnit = input.estimateVolumeUnit;
  const knownUnit = input.knownVolumeUnit;
  const dailyEst =
    estUnit === 'fl_oz'
      ? result?.estimatedDailyFlOz
      : result?.estimatedDailyMl;
  const perFeedEst =
    estUnit === 'fl_oz'
      ? result?.estimatedPerFeedFlOz
      : result?.estimatedPerFeedMl;
  const volumeNeeded =
    result?.volumeNeededFlOz != null
      ? fromFlOz(result.volumeNeededFlOz, knownUnit)
      : null;
  const stopIn = result?.zeroPumping
    ? ''
    : result?.pumpingDays != null
      ? String(result.pumpingDays)
      : '';

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Unknown milk intake">
        <h3 className="text-sm font-semibold text-accent">
          I don&apos;t know my baby&apos;s milk intake
        </h3>
        <div>
          <label className={labelClass} htmlFor="ep-age-band">
            Baby&apos;s age
          </label>
          <select
            id="ep-age-band"
            className={selectClass}
            value={input.ageBand}
            onChange={(e) =>
              set({ ageBand: e.target.value as MilkAgeBand })
            }
          >
            {AGE_BAND_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="ep-weight">
            Baby&apos;s weight
          </label>
          <div className="flex">
            <input
              id="ep-weight"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.weightRaw}
              onChange={(e) => set({ weightRaw: e.target.value })}
            />
            <select
              className={unitClass}
              aria-label="Weight unit"
              value={input.weightUnit}
              onChange={(e) =>
                set({ weightUnit: e.target.value as WeightUnit })
              }
            >
              <option value="lb">lb</option>
              <option value="kg">kg</option>
            </select>
          </div>
          {errors.weightRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.weightRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ep-daily-est">
            Milk needed per day
          </label>
          <div className="flex">
            <div id="ep-daily-est" className={`${resultBox} flex-1 rounded-r-none`}>
              {fmt(dailyEst ?? null)}
            </div>
            <select
              className={unitClass}
              aria-label="Estimated daily volume unit"
              value={input.estimateVolumeUnit}
              onChange={(e) =>
                set({ estimateVolumeUnit: e.target.value as VolumeUnit })
              }
            >
              <option value="fl_oz">US fl oz</option>
              <option value="mL">mL</option>
            </select>
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="ep-feeds">
            Number of feedings in a day
          </label>
          <input
            id="ep-feeds"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
            value={input.feedingsRaw}
            onChange={(e) => set({ feedingsRaw: e.target.value })}
          />
          {errors.feedingsRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.feedingsRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ep-per-feed">
            Milk needed per feeding
          </label>
          <div id="ep-per-feed" className={resultBox}>
            {fmt(perFeedEst ?? null)}
            {perFeedEst != null ? (
              <span className="ml-2 text-xs text-muted-foreground">
                {estUnit === 'fl_oz' ? 'US fl oz' : 'mL'}
              </span>
            ) : null}
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-label="Known milk intake">
        <h3 className="text-sm font-semibold text-accent">
          I know my baby&apos;s milk intake
        </h3>
        <div>
          <label className={labelClass} htmlFor="ep-pumped">
            Milk pumped per day
          </label>
          <div className="flex">
            <input
              id="ep-pumped"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.pumpedRaw}
              onChange={(e) => set({ pumpedRaw: e.target.value })}
            />
            <select
              className={unitClass}
              aria-label="Pumped volume unit"
              value={input.knownVolumeUnit}
              onChange={(e) =>
                set({ knownVolumeUnit: e.target.value as VolumeUnit })
              }
            >
              <option value="fl_oz">US fl oz</option>
              <option value="mL">mL</option>
            </select>
          </div>
          {errors.pumpedRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.pumpedRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ep-consumed">
            Milk needed per day
          </label>
          <div className="flex">
            <input
              id="ep-consumed"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.consumedRaw}
              onChange={(e) => set({ consumedRaw: e.target.value })}
            />
            <span className="flex h-11 items-center rounded-r-lg border border-l-0 border-border bg-muted/30 px-2 text-sm text-muted-foreground">
              {knownUnit === 'fl_oz' ? 'US fl oz' : 'mL'}
            </span>
          </div>
          {errors.consumedRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.consumedRaw}</p>
          ) : null}
        </div>
        <fieldset>
          <legend className={labelClass}>Do you want to add a buffer?</legend>
          <div className="space-y-2">
            {(
              [
                ['1oz', 'Yes (add 1 oz / 30 mL)'],
                ['2oz', 'Yes (add 2 oz / 60 mL)'],
                ['none', 'No'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2 text-sm"
              >
                <input
                  type="radio"
                  name="ep-buffer"
                  className="h-4 w-4 accent-primary"
                  checked={input.buffer === value}
                  onChange={() => set({ buffer: value as BufferOption })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className={labelClass} htmlFor="ep-age-now">
            Baby&apos;s age now
          </label>
          <div className="relative">
            <input
              id="ep-age-now"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              value={input.ageNowMosRaw}
              onChange={(e) => set({ ageNowMosRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mos
            </span>
          </div>
          {errors.ageNowMosRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.ageNowMosRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ep-age-target">
            Baby&apos;s age when your stash is over
          </label>
          <div className="relative">
            <input
              id="ep-age-target"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
              value={input.ageTargetMosRaw}
              onChange={(e) => set({ ageTargetMosRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mos
            </span>
          </div>
          {errors.ageTargetMosRaw ? (
            <p className="mt-1 text-xs text-destructive">
              {errors.ageTargetMosRaw}
            </p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ep-stash">
            Existing freezer stash (optional)
          </label>
          <div className="flex">
            <input
              id="ep-stash"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.stashRaw}
              onChange={(e) => set({ stashRaw: e.target.value })}
            />
            <select
              className={unitClass}
              aria-label="Stash volume unit"
              value={input.stashUnit}
              onChange={(e) =>
                set({ stashUnit: e.target.value as VolumeUnit })
              }
            >
              <option value="fl_oz">US fl oz</option>
              <option value="mL">mL</option>
            </select>
          </div>
          {errors.stashRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.stashRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="ep-volume-needed">
            Volume of milk needed
          </label>
          <div id="ep-volume-needed" className={resultBox}>
            {fmt(volumeNeeded)}
            {volumeNeeded != null ? (
              <span className="ml-2 text-xs text-muted-foreground">
                {knownUnit === 'fl_oz' ? 'US fl oz' : 'mL'}
              </span>
            ) : null}
          </div>
        </div>
        <div>
          <label className={labelClass} htmlFor="ep-stop">
            You will stop pumping in…
          </label>
          <div id="ep-stop" className={resultBox}>
            {stopIn}
            {stopIn !== '' ? (
              <span className="ml-2 text-xs text-muted-foreground">days</span>
            ) : null}
          </div>
          {result?.stashSufficient ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Existing stash already covers the bridge volume.
            </p>
          ) : null}
          {result?.zeroPumping && !result.stashSufficient ? (
            <p className="mt-2 text-xs text-amber-900">
              Daily pumped is zero — pumping duration cannot be computed while
              volume is still needed.
            </p>
          ) : null}
          {result?.deficitNote ? (
            <p className="mt-2 text-xs text-amber-900">{result.deficitNote}</p>
          ) : null}
          {result?.dailySurplusFlOz != null ? (
            <p className="mt-2 text-xs text-muted-foreground">
              Daily surplus (pumped − consumed): {result.dailySurplusFlOz} US fl
              oz (shown separately from stash-bridge duration).
            </p>
          ) : null}
        </div>
      </section>
    </form>
  );
}
