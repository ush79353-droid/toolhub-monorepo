'use client';

import { Button } from '@/components/ui/button';
import {
  PREDICTION_RANGE_CM,
  type ChildFieldErrors,
  type ChildHeightInput,
  type ChildHeightResult,
  type ConverterMetricErrors,
  type ConverterMetricInput,
  type ConverterMetricResult,
  type ConverterUsErrors,
  type ConverterUsInput,
  type ConverterUsResult,
  type LengthUnit,
  type ParentFieldErrors,
  type ParentHeightInput,
  type ParentHeightResult,
  type UnitSystem,
  type WeightUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const bannerClass =
  'rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-sky-950';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';
const h2 = 'text-base font-semibold text-sky-800';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function UnitTabs({
  value,
  onChange,
  idPrefix,
}: {
  value: UnitSystem;
  onChange: (v: UnitSystem) => void;
  idPrefix: string;
}) {
  const tabs: { id: UnitSystem; label: string }[] = [
    { id: 'us', label: 'US Units' },
    { id: 'metric', label: 'Metric Units' },
    { id: 'other', label: 'Other Units' },
  ];
  return (
    <div
      className="flex flex-wrap gap-1 rounded-lg border border-border bg-white p-1"
      role="tablist"
      aria-label="Unit system"
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          id={`${idPrefix}-${t.id}`}
          type="button"
          role="tab"
          aria-selected={value === t.id}
          className={`h-9 flex-1 rounded-md px-2 text-xs font-medium sm:text-sm ${
            value === t.id
              ? 'bg-sky-700 text-white'
              : 'text-accent hover:bg-muted/60'
          }`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

function HeightFields({
  idPrefix,
  label,
  unitSystem,
  single,
  unit,
  feet,
  inches,
  error,
  onSingle,
  onUnit,
  onFeet,
  onInches,
}: {
  idPrefix: string;
  label: string;
  unitSystem: UnitSystem;
  single: string;
  unit: LengthUnit;
  feet: string;
  inches: string;
  error?: string;
  onSingle: (v: string) => void;
  onUnit: (v: LengthUnit) => void;
  onFeet: (v: string) => void;
  onInches: (v: string) => void;
}) {
  if (unitSystem === 'us') {
    return (
      <div>
        <span className={labelClass}>{label}</span>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="sr-only" htmlFor={`${idPrefix}-ft`}>
              Feet
            </label>
            <input
              id={`${idPrefix}-ft`}
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={feet}
              placeholder="ft"
              onChange={(e) => onFeet(e.target.value)}
            />
          </div>
          <div>
            <label className="sr-only" htmlFor={`${idPrefix}-in`}>
              Inches
            </label>
            <input
              id={`${idPrefix}-in`}
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={inches}
              placeholder="in"
              onChange={(e) => onInches(e.target.value)}
            />
          </div>
        </div>
        <FieldError message={error} />
      </div>
    );
  }

  const units: LengthUnit[] =
    unitSystem === 'metric' ? ['cm'] : ['cm', 'm', 'in', 'ft'];

  return (
    <div>
      <label className={labelClass} htmlFor={`${idPrefix}-h`}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={`${idPrefix}-h`}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          className={inputClass}
          value={single}
          onChange={(e) => onSingle(e.target.value)}
        />
        {unitSystem === 'other' ? (
          <select
            className="h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm"
            value={unit}
            aria-label={`${label} unit`}
            onChange={(e) => onUnit(e.target.value as LengthUnit)}
          >
            {units.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        ) : (
          <span className="flex h-11 items-center text-sm text-muted-foreground">
            cm
          </span>
        )}
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function ChildHeightModule({
  input,
  errors,
  result,
  onChange,
  onUnitSystem,
  onCalculate,
  onClear,
}: {
  input: ChildHeightInput;
  errors: ChildFieldErrors;
  result: ChildHeightResult | null;
  onChange: (next: ChildHeightInput) => void;
  onUnitSystem: (v: UnitSystem) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<ChildHeightInput>) =>
    onChange({ ...input, ...patch });

  return (
    <section className="space-y-3">
      <h2 className={h2}>Child Adult Height Predictor</h2>
      <p className={bannerClass}>{GUIDANCE_BANNER}</p>
      <div className={panelClass}>
        <UnitTabs
          idPrefix="child-units"
          value={input.unitSystem}
          onChange={onUnitSystem}
        />
        {errors.form ? <FieldError message={errors.form} /> : null}

        <div>
          <label className={labelClass} htmlFor="child-age">
            Child&apos;s Age
          </label>
          <div className="flex items-center gap-2">
            <input
              id="child-age"
              type="number"
              inputMode="decimal"
              min={0}
              max={18}
              step="any"
              className={inputClass}
              value={input.age}
              onChange={(e) => set({ age: e.target.value })}
            />
            <span className="text-sm text-muted-foreground">years</span>
          </div>
          <FieldError message={errors.age} />
        </div>

        <fieldset>
          <legend className={labelClass}>Child&apos;s Gender</legend>
          <div className="flex flex-wrap gap-4 pt-1">
            {([
              ['male', 'Male'],
              ['female', 'Female'],
            ] as const).map(([value, label]) => (
              <label
                key={value}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="child-sex"
                  checked={input.sex === value}
                  onChange={() => set({ sex: value })}
                  className="h-4 w-4 accent-primary"
                />
                {label}
              </label>
            ))}
          </div>
          <FieldError message={errors.sex} />
        </fieldset>

        <HeightFields
          idPrefix="child-h"
          label="Child's Height"
          unitSystem={input.unitSystem}
          single={input.childHeight}
          unit={input.childHeightUnit}
          feet={input.childFeet}
          inches={input.childInches}
          error={errors.childHeight}
          onSingle={(v) => set({ childHeight: v })}
          onUnit={(v) => set({ childHeightUnit: v })}
          onFeet={(v) => set({ childFeet: v })}
          onInches={(v) => set({ childInches: v })}
        />

        <div>
          <label className={labelClass} htmlFor="child-w">
            Child&apos;s Weight
          </label>
          <div className="flex gap-2">
            <input
              id="child-w"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.childWeight}
              onChange={(e) => set({ childWeight: e.target.value })}
            />
            {input.unitSystem === 'other' ? (
              <select
                className="h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm"
                value={input.childWeightUnit}
                aria-label="Weight unit"
                onChange={(e) =>
                  set({ childWeightUnit: e.target.value as WeightUnit })
                }
              >
                <option value="kg">kg</option>
                <option value="lb">lb</option>
              </select>
            ) : (
              <span className="flex h-11 items-center text-sm text-muted-foreground">
                {input.unitSystem === 'us' ? 'lb' : 'kg'}
              </span>
            )}
          </div>
          <FieldError message={errors.childWeight} />
        </div>

        <HeightFields
          idPrefix="mother-h"
          label="Mother's Height"
          unitSystem={input.unitSystem}
          single={input.motherHeight}
          unit={input.motherHeightUnit}
          feet={input.motherFeet}
          inches={input.motherInches}
          error={errors.motherHeight}
          onSingle={(v) => set({ motherHeight: v })}
          onUnit={(v) => set({ motherHeightUnit: v })}
          onFeet={(v) => set({ motherFeet: v })}
          onInches={(v) => set({ motherInches: v })}
        />

        <HeightFields
          idPrefix="father-h"
          label="Father's Height"
          unitSystem={input.unitSystem}
          single={input.fatherHeight}
          unit={input.fatherHeightUnit}
          feet={input.fatherFeet}
          inches={input.fatherInches}
          error={errors.fatherHeight}
          onSingle={(v) => set({ fatherHeight: v })}
          onUnit={(v) => set({ fatherHeightUnit: v })}
          onFeet={(v) => set({ fatherFeet: v })}
          onInches={(v) => set({ fatherInches: v })}
        />

        <div className="flex flex-wrap gap-2">
          <Button type="button" className={btnGreen} onClick={onCalculate}>
            Calculate
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear
          </Button>
        </div>

        {result ? (
          <div className={outClass}>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Predicted Adult Height
            </p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">
              {result.prediction.displayImperial}
            </p>
            <p className="text-lg tabular-nums text-muted-foreground">
              {result.prediction.displayMetric}
            </p>
            <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
              <li>
                Gender: {result.sex === 'male' ? 'Male' : 'Female'} · Age:{' '}
                {result.ageYears} yr
              </li>
              <li>
                Current height: {result.childHeightCm.toFixed(1)} cm · Weight:{' '}
                {result.childWeightKg.toFixed(1)} kg
              </li>
              <li>
                Mother: {result.motherHeightCm.toFixed(1)} cm · Father:{' '}
                {result.fatherHeightCm.toFixed(1)} cm
              </li>
              <li>
                Mid-parental target: {result.prediction.displayMetric} (
                {result.prediction.formula})
              </li>
              <li>
                Indicative range ±{PREDICTION_RANGE_CM} cm:{' '}
                {result.prediction.rangeLowCm.toFixed(1)}–
                {result.prediction.rangeHighCm.toFixed(1)} cm
              </li>
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.methodNote}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}

const GUIDANCE_BANNER =
  'Modify the values and click the Calculate button to use.';

export function ParentHeightModule({
  input,
  errors,
  result,
  onChange,
  onUnitSystem,
  onCalculate,
  onClear,
}: {
  input: ParentHeightInput;
  errors: ParentFieldErrors;
  result: ParentHeightResult | null;
  onChange: (next: ParentHeightInput) => void;
  onUnitSystem: (v: UnitSystem) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<ParentHeightInput>) =>
    onChange({ ...input, ...patch });

  return (
    <section className="space-y-3">
      <h2 className={h2}>Predicting Based on the Parents&apos; Heights Only</h2>
      <p className="text-sm text-muted-foreground">
        Estimates potential adult height from mother and father heights using
        the mid-parental method. Both boy and girl predictions are shown.
      </p>
      <div className={panelClass}>
        <UnitTabs
          idPrefix="parent-units"
          value={input.unitSystem}
          onChange={onUnitSystem}
        />
        <HeightFields
          idPrefix="p-mother"
          label="Mother's Height"
          unitSystem={input.unitSystem}
          single={input.motherHeight}
          unit={input.motherHeightUnit}
          feet={input.motherFeet}
          inches={input.motherInches}
          error={errors.motherHeight}
          onSingle={(v) => set({ motherHeight: v })}
          onUnit={(v) => set({ motherHeightUnit: v })}
          onFeet={(v) => set({ motherFeet: v })}
          onInches={(v) => set({ motherInches: v })}
        />
        <HeightFields
          idPrefix="p-father"
          label="Father's Height"
          unitSystem={input.unitSystem}
          single={input.fatherHeight}
          unit={input.fatherHeightUnit}
          feet={input.fatherFeet}
          inches={input.fatherInches}
          error={errors.fatherHeight}
          onSingle={(v) => set({ fatherHeight: v })}
          onUnit={(v) => set({ fatherHeightUnit: v })}
          onFeet={(v) => set({ fatherFeet: v })}
          onInches={(v) => set({ fatherInches: v })}
        />
        <div className="flex flex-wrap gap-2">
          <Button type="button" className={btnGreen} onClick={onCalculate}>
            Calculate
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear
          </Button>
        </div>
        {result ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <div className={outClass}>
              <p className="font-semibold">Boy prediction</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">
                {result.boy.displayImperial}
              </p>
              <p className="tabular-nums text-muted-foreground">
                {result.boy.displayMetric}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {result.boy.formula} · ±{PREDICTION_RANGE_CM} cm (
                {result.boy.rangeLowCm.toFixed(1)}–
                {result.boy.rangeHighCm.toFixed(1)} cm)
              </p>
            </div>
            <div className={outClass}>
              <p className="font-semibold">Girl prediction</p>
              <p className="mt-1 text-2xl font-semibold tabular-nums">
                {result.girl.displayImperial}
              </p>
              <p className="tabular-nums text-muted-foreground">
                {result.girl.displayMetric}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {result.girl.formula} · ±{PREDICTION_RANGE_CM} cm (
                {result.girl.rangeLowCm.toFixed(1)}–
                {result.girl.rangeHighCm.toFixed(1)} cm)
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function HeightConverterModule({
  us,
  metric,
  usErrors,
  metricErrors,
  usResult,
  metricResult,
  onUsChange,
  onMetricChange,
  onConvertUs,
  onConvertMetric,
  onClearUs,
  onClearMetric,
}: {
  us: ConverterUsInput;
  metric: ConverterMetricInput;
  usErrors: ConverterUsErrors;
  metricErrors: ConverterMetricErrors;
  usResult: ConverterUsResult | null;
  metricResult: ConverterMetricResult | null;
  onUsChange: (next: ConverterUsInput) => void;
  onMetricChange: (next: ConverterMetricInput) => void;
  onConvertUs: () => void;
  onConvertMetric: () => void;
  onClearUs: () => void;
  onClearMetric: () => void;
}) {
  return (
    <section className="space-y-3">
      <h2 className={h2}>Height Converter</h2>
      <p className="text-sm text-muted-foreground">
        Convert body height between metric and US customary units.
      </p>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className={panelClass}>
          <p className="text-sm font-semibold text-accent">
            US → Metric
          </p>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className={labelClass} htmlFor="conv-ft">
                Feet
              </label>
              <input
                id="conv-ft"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className={inputClass}
                value={us.feet}
                onChange={(e) => onUsChange({ ...us, feet: e.target.value })}
              />
              <FieldError message={usErrors.feet} />
            </div>
            <div>
              <label className={labelClass} htmlFor="conv-in">
                Inches
              </label>
              <input
                id="conv-in"
                type="number"
                inputMode="decimal"
                min={0}
                step="any"
                className={inputClass}
                value={us.inches}
                onChange={(e) => onUsChange({ ...us, inches: e.target.value })}
              />
              <FieldError message={usErrors.inches} />
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" className={btnGreen} onClick={onConvertUs}>
              Convert to Metric Unit
            </Button>
            <Button type="button" variant="outline" onClick={onClearUs}>
              Clear
            </Button>
          </div>
          {usResult ? (
            <div className={outClass}>
              <p className="text-lg font-semibold tabular-nums">
                {usResult.display}
              </p>
              <p className="text-xs text-muted-foreground">
                Total inches: {usResult.totalInches.toFixed(2)}
              </p>
            </div>
          ) : null}
        </div>

        <div className={panelClass}>
          <p className="text-sm font-semibold text-accent">
            Metric → US
          </p>
          <div>
            <label className={labelClass} htmlFor="conv-cm">
              Height (cm)
            </label>
            <input
              id="conv-cm"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={metric.centimeters}
              onChange={(e) =>
                onMetricChange({ centimeters: e.target.value })
              }
            />
            <FieldError message={metricErrors.centimeters} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              className={btnGreen}
              onClick={onConvertMetric}
            >
              Convert to US Unit
            </Button>
            <Button type="button" variant="outline" onClick={onClearMetric}>
              Clear
            </Button>
          </div>
          {metricResult ? (
            <div className={outClass}>
              <p className="text-lg font-semibold tabular-nums">
                {metricResult.display}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
