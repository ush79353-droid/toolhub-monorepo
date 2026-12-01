'use client';

import { InfoTooltip } from '../auto-loan/InfoTooltip';
import type {
  ApacheIiFieldErrors,
  ApacheIiInput,
  ApacheIiResult,
  Fio2Branch,
  PaO2Band,
  RenalFailure,
  SurgeryCategory,
  TempUnit,
  YesNo,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-3 text-sm font-medium text-muted-foreground';
const resultBox =
  'flex h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 text-sm tabular-nums text-accent';

interface FormProps {
  input: ApacheIiInput;
  errors: ApacheIiFieldErrors;
  result: ApacheIiResult | null;
  onChange: (input: ApacheIiInput) => void;
}

function parseOptional(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function ApacheIiForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<ApacheIiInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational Knaus APACHE II. Fill all required fields to see the score.
        Not an individual mortality prediction.
      </p>

      <section className={sectionClass} aria-label="Patient characteristics">
        <h3 className="text-sm font-semibold text-accent">
          Patient&apos;s characteristics
        </h3>
        <NumField
          id="apache-age"
          label="Age"
          unit="years"
          value={input.age}
          error={errors.age}
          onChange={(v) => set({ age: v })}
        />
        <fieldset>
          <legend className={labelClass}>
            History of severe organ insufficiency
            <InfoTooltip text="If Yes, elective surgery scores 2 chronic-health points; non-operative or emergency scores 5." />
          </legend>
          <YesNoRadios
            name="apache-organ"
            value={input.organInsufficiency}
            onChange={(v) =>
              set({
                organInsufficiency: v,
                surgeryCategory: v === 'no' ? 'none' : input.surgeryCategory,
              })
            }
          />
        </fieldset>
        {input.organInsufficiency === 'yes' ? (
          <fieldset>
            <legend className={labelClass}>Surgery required?</legend>
            <div className="space-y-2">
              {(
                [
                  ['none', 'No / non-operative'],
                  ['elective', 'Elective'],
                  ['emergency', 'Emergency'],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="apache-surg"
                    className="h-4 w-4 accent-primary"
                    checked={input.surgeryCategory === value}
                    onChange={() =>
                      set({ surgeryCategory: value as SurgeryCategory })
                    }
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}
        <fieldset>
          <legend className={labelClass}>Renal failure</legend>
          <div className="space-y-2">
            {(
              [
                ['none', 'No'],
                ['acute', 'Acute renal failure'],
                ['chronic', 'Chronic renal failure'],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className="flex cursor-pointer items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="apache-renal"
                  className="h-4 w-4 accent-primary"
                  checked={input.renalFailure === value}
                  onChange={() => set({ renalFailure: value as RenalFailure })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <section className={sectionClass} aria-label="On examination">
        <h3 className="text-sm font-semibold text-accent">On examination</h3>
        <div>
          <label className={labelClass} htmlFor="apache-temp">
            Temperature
          </label>
          <div
            className={`relative flex h-11 items-center rounded-lg border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors.temperature ? 'border-rose-400' : 'border-border'
            }`}
          >
            <input
              id="apache-temp"
              className={inputClass}
              inputMode="decimal"
              value={input.temperature ?? ''}
              onChange={(e) =>
                set({ temperature: parseOptional(e.target.value) })
              }
            />
            <select
              className="h-11 border-l border-border bg-transparent px-2 text-sm"
              value={input.temperatureUnit}
              onChange={(e) =>
                set({ temperatureUnit: e.target.value as TempUnit })
              }
              aria-label="Temperature unit"
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
            </select>
          </div>
          {errors.temperature ? (
            <p className="mt-1 text-xs text-destructive">{errors.temperature}</p>
          ) : null}
        </div>
        <NumField
          id="apache-gcs"
          label="Glasgow Coma Scale"
          unit=""
          value={input.gcs}
          error={errors.gcs}
          onChange={(v) => set({ gcs: v })}
        />
        <NumField
          id="apache-map"
          label="Mean arterial pressure"
          unit="mmHg"
          value={input.map}
          error={errors.map}
          onChange={(v) => set({ map: v })}
        />
        <NumField
          id="apache-hr"
          label="Heart rate"
          unit="bpm"
          value={input.heartRate}
          error={errors.heartRate}
          onChange={(v) => set({ heartRate: v })}
        />
        <NumField
          id="apache-rr"
          label="Respiratory rate"
          unit="breaths per min"
          value={input.respiratoryRate}
          error={errors.respiratoryRate}
          onChange={(v) => set({ respiratoryRate: v })}
        />
        <fieldset>
          <legend className={labelClass}>
            FiO₂ (Fraction of inspired oxygen)
          </legend>
          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="apache-fio2"
                className="h-4 w-4 accent-primary"
                checked={input.fio2Branch === 'lt50'}
                onChange={() => set({ fio2Branch: 'lt50' as Fio2Branch })}
              />
              &lt;50%
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="apache-fio2"
                className="h-4 w-4 accent-primary"
                checked={input.fio2Branch === 'gte50'}
                onChange={() => set({ fio2Branch: 'gte50' as Fio2Branch })}
              />
              ≥50%
            </label>
          </div>
        </fieldset>
        {input.fio2Branch === 'lt50' ? (
          <fieldset>
            <legend className={labelClass}>PaO₂ (Partial pressure of oxygen)</legend>
            <div className="space-y-2">
              {(
                [
                  ['lt55', '<55'],
                  ['55-60', '55-60'],
                  ['61-70', '61-70'],
                  ['gt70', '>70'],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="apache-pao2"
                    className="h-4 w-4 accent-primary"
                    checked={input.pao2Band === value}
                    onChange={() => set({ pao2Band: value as PaO2Band })}
                  />
                  {label}
                </label>
              ))}
            </div>
            {errors.pao2Band ? (
              <p className="mt-1 text-xs text-destructive">{errors.pao2Band}</p>
            ) : null}
          </fieldset>
        ) : (
          <NumField
            id="apache-aa"
            label="A–a gradient"
            unit="mmHg"
            value={input.aaGradient}
            error={errors.aaGradient}
            onChange={(v) => set({ aaGradient: v })}
          />
        )}
      </section>

      <section className={sectionClass} aria-label="Lab tests">
        <h3 className="text-sm font-semibold text-accent">Lab tests</h3>
        <NumField
          id="apache-hct"
          label="Hematocrit"
          unit="%"
          value={input.hematocrit}
          error={errors.hematocrit}
          onChange={(v) => set({ hematocrit: v })}
        />
        <NumField
          id="apache-wbc"
          label="White blood count"
          unit="/µL"
          value={input.wbcPerUl}
          error={errors.wbcPerUl}
          onChange={(v) => set({ wbcPerUl: v })}
        />
        <NumField
          id="apache-ph"
          label="Arterial pH"
          unit=""
          value={input.arterialPh}
          error={errors.arterialPh}
          onChange={(v) => set({ arterialPh: v })}
        />
        <NumField
          id="apache-k"
          label="Potassium (K+)"
          unit="mmol/L"
          value={input.potassium}
          error={errors.potassium}
          onChange={(v) => set({ potassium: v })}
        />
        <NumField
          id="apache-na"
          label="Sodium (Na+)"
          unit="mmol/L"
          value={input.sodium}
          error={errors.sodium}
          onChange={(v) => set({ sodium: v })}
        />
        <NumField
          id="apache-cr"
          label="Creatinine"
          unit="mg/dL"
          value={input.creatinine}
          error={errors.creatinine}
          onChange={(v) => set({ creatinine: v })}
        />
      </section>

      <section className={sectionClass} aria-label="Results">
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        <p className={labelClass}>Apache II score</p>
        {result ? (
          <div className="space-y-2">
            <div className={resultBox}>{result.total}</div>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </div>
        ) : (
          <div className={resultBox}>
            <span className="text-muted-foreground">Complete all fields</span>
          </div>
        )}
      </section>
    </form>
  );
}

function YesNoRadios({
  name,
  value,
  onChange,
}: {
  name: string;
  value: YesNo | null;
  onChange: (v: YesNo) => void;
}) {
  return (
    <div className="flex flex-wrap gap-4">
      {(['no', 'yes'] as const).map((v) => (
        <label
          key={v}
          className="flex cursor-pointer items-center gap-2 text-sm capitalize text-accent"
        >
          <input
            type="radio"
            name={name}
            className="h-4 w-4 accent-primary"
            checked={value === v}
            onChange={() => onChange(v)}
          />
          {v === 'yes' ? 'Yes' : 'No'}
        </label>
      ))}
    </div>
  );
}

function NumField({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: number | null;
  error?: string;
  onChange: (v: number | null) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div
        className={`relative flex h-11 items-center rounded-lg border bg-white focus-within:ring-2 focus-within:ring-ring ${
          error ? 'border-rose-400' : 'border-border'
        }`}
      >
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value ?? ''}
          onChange={(e) => onChange(parseOptional(e.target.value))}
        />
        {unit ? <span className={unitClass}>{unit}</span> : null}
      </div>
      {error ? <p className="mt-1 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
