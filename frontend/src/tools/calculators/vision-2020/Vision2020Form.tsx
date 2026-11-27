'use client';

import { InfoTooltip } from '../auto-loan/InfoTooltip';
import type {
  AlcoholBand,
  CerealFishBand,
  DairyBand,
  LeisureActivity,
  MeatBand,
  OliveBand,
  ProduceBand,
  Sex,
  SmokingStatus,
  Vision2020FieldErrors,
  Vision2020Input,
  Vision2020Result,
  WorkActivity,
} from './types';
import {
  ALCOHOL_OPTIONS,
  CEREAL_FISH_OPTIONS,
  LEISURE_OPTIONS,
  MEAT_OPTIONS,
  OLIVE_OPTIONS,
  PRODUCE_OPTIONS,
  SMOKING_OPTIONS,
  WORK_OPTIONS,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultBox =
  'rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-3 text-sm text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-3 text-sm font-medium text-muted-foreground';

interface FormProps {
  input: Vision2020Input;
  errors: Vision2020FieldErrors;
  result: Vision2020Result | null;
  onChange: (input: Vision2020Input) => void;
}

function parseOptional(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function Vision2020Form({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<Vision2020Input>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Lifestyle questionnaire based on the CONSTANCES cohort. This screen
        cannot measure visual acuity — the eye chart is explanatory artwork
        only.
      </p>

      <section className={sectionClass} aria-label="Tell us about your">
        <h3 className="text-sm font-semibold text-accent">Tell us about your…</h3>
        <fieldset>
          <legend className={labelClass}>Sex</legend>
          <div className="flex flex-wrap gap-4" role="radiogroup" aria-label="Sex">
            {([
              ['female', 'Female'],
              ['male', 'Male'],
            ] as const).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="vision-sex"
                  className="h-4 w-4 accent-primary"
                  checked={input.sex === value}
                  onChange={() => set({ sex: value as Sex })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <section className={sectionClass} aria-label="Activity">
        <h3 className="text-sm font-semibold text-accent">
          Activity
          <InfoTooltip text="Regular diversified exercise is associated with lower risk of vision impairment in CONSTANCES." />
        </h3>
        <p className="text-xs text-muted-foreground">
          Regular and diversified exercises are associated with a lower risk of
          vision impairment.
        </p>
        <RadioGroup
          legend="How active are you at work?"
          name="vision-work"
          value={input.workActivity}
          options={WORK_OPTIONS}
          onChange={(v) => set({ workActivity: v as WorkActivity })}
        />
        <RadioGroup
          legend="Household activities"
          name="vision-household"
          value={input.household}
          options={LEISURE_OPTIONS}
          onChange={(v) => set({ household: v as LeisureActivity })}
        />
        <RadioGroup
          legend="Cycling, hiking, walking"
          name="vision-cycling"
          value={input.cycling}
          options={LEISURE_OPTIONS}
          onChange={(v) => set({ cycling: v as LeisureActivity })}
        />
        <RadioGroup
          legend="Gym, team sports"
          name="vision-gym"
          value={input.gym}
          options={LEISURE_OPTIONS}
          onChange={(v) => set({ gym: v as LeisureActivity })}
        />
      </section>

      <section className={sectionClass} aria-label="Diet">
        <h3 className="text-sm font-semibold text-accent">
          Diet
          <InfoTooltip text="Mediterranean-style weekly servings feed the diet sum used in get_risk (healthy when ≥ 31.5)." />
        </h3>
        <p className="text-xs text-muted-foreground">
          A Mediterranean diet is associated with a lower risk of vision
          impairment.
        </p>
        <FieldSelect
          id="vision-produce"
          label="Vegetables, fruits and legumes"
          unit="servings/wk"
          value={input.produce}
          options={PRODUCE_OPTIONS}
          onChange={(v) => set({ produce: v as ProduceBand })}
        />
        <FieldSelect
          id="vision-meat"
          label="Red and white meat"
          unit="servings/wk"
          value={input.meat}
          options={MEAT_OPTIONS}
          onChange={(v) => set({ meat: v as MeatBand })}
        />
        <FieldSelect
          id="vision-cereals"
          label="Cereals"
          unit="servings/wk"
          value={input.cereals}
          options={CEREAL_FISH_OPTIONS}
          onChange={(v) => set({ cereals: v as CerealFishBand })}
        />
        <FieldSelect
          id="vision-fish"
          label="Fish"
          unit="servings/wk"
          value={input.fish}
          options={CEREAL_FISH_OPTIONS}
          onChange={(v) => set({ fish: v as CerealFishBand })}
        />
        <FieldSelect
          id="vision-dairy"
          label="Dairy"
          unit="servings/wk"
          value={input.dairy}
          options={CEREAL_FISH_OPTIONS}
          onChange={(v) => set({ dairy: v as DairyBand })}
        />
        <FieldSelect
          id="vision-olive"
          label="Olive oil"
          unit="servings/wk"
          value={input.oliveOil}
          options={OLIVE_OPTIONS}
          onChange={(v) => set({ oliveOil: v as OliveBand })}
        />
        <FieldSelect
          id="vision-alcohol"
          label="Alcohol"
          unit="glasses/wk"
          value={input.alcohol}
          options={ALCOHOL_OPTIONS}
          onChange={(v) => set({ alcohol: v as AlcoholBand })}
        />
      </section>

      <section className={sectionClass} aria-label="Smoking">
        <h3 className="text-sm font-semibold text-accent">
          Smoking
          <InfoTooltip text="Heavy smoking is ≥20 pack-years (packs/day × years). Shown only after past/current smoking." />
        </h3>
        <p className="text-xs text-muted-foreground">
          Smoking directly accelerates major causes of severe visual impairment.
        </p>
        <RadioGroup
          legend="Do you smoke?"
          name="vision-smoke"
          value={input.smoking}
          options={SMOKING_OPTIONS}
          onChange={(v) => {
            const smoking = v as SmokingStatus;
            set({
              smoking,
              cigarettesPerDay:
                smoking === 'never' ? null : input.cigarettesPerDay,
              smokingYears: smoking === 'never' ? null : input.smokingYears,
            });
          }}
        />
        {input.smoking !== 'never' ? (
          <>
            <div>
              <label className={labelClass} htmlFor="vision-cig">
                How many cigarettes?
              </label>
              <div
                className={`relative flex h-11 items-center rounded-lg border bg-white focus-within:ring-2 focus-within:ring-ring ${
                  errors.cigarettesPerDay ? 'border-rose-400' : 'border-border'
                }`}
              >
                <input
                  id="vision-cig"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.cigarettesPerDay ?? ''}
                  onChange={(e) =>
                    set({ cigarettesPerDay: parseOptional(e.target.value) })
                  }
                />
                <span className={unitClass}>/day</span>
              </div>
              {errors.cigarettesPerDay ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.cigarettesPerDay}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="vision-years">
                For how many years?
              </label>
              <div
                className={`relative flex h-11 items-center rounded-lg border bg-white focus-within:ring-2 focus-within:ring-ring ${
                  errors.smokingYears ? 'border-rose-400' : 'border-border'
                }`}
              >
                <input
                  id="vision-years"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.smokingYears ?? ''}
                  onChange={(e) =>
                    set({ smokingYears: parseOptional(e.target.value) })
                  }
                />
                <span className={unitClass}>years</span>
              </div>
              {errors.smokingYears ? (
                <p className="mt-1 text-xs text-destructive">
                  {errors.smokingYears}
                </p>
              ) : null}
            </div>
          </>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Results">
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {result ? (
          <div className={resultBox}>
            <p className="font-semibold tabular-nums">
              {result.scoreLabel}: {result.score}
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              Interpretation: {result.interpretation}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Diet sum {result.dietScore.toFixed(2)} · Activity{' '}
              {result.activityScore}/6 · Pack-years{' '}
              {result.packYears.toFixed(1)}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.disclaimer}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Complete smoking exposure fields to see the score.
          </p>
        )}
      </section>
    </form>
  );
}

function RadioGroup<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
}: {
  legend: string;
  name: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="space-y-2" role="radiogroup" aria-label={legend}>
        {options.map((opt) => (
          <label
            key={opt.value}
            className="flex cursor-pointer items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              name={name}
              className="h-4 w-4 accent-primary"
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
            />
            {opt.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function FieldSelect<T extends string>({
  id,
  label,
  unit,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        <span>{label}</span>
        <span className="font-normal text-muted-foreground">({unit})</span>
      </label>
      <select
        id={id}
        className={selectClass}
        value={value}
        onChange={(e) => onChange(e.target.value as T)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
