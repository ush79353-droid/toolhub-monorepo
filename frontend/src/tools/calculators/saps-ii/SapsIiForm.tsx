'use client';

import type { ReactNode } from 'react';
import type {
  AdmissionType,
  ChronicDisease,
  SapsIiFieldErrors,
  SapsIiInput,
  SapsIiResult,
  TempUnit,
  UreaMode,
  UrineUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const selectClass =
  'h-11 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: SapsIiInput;
  errors: SapsIiFieldErrors;
  result: SapsIiResult | null;
  onChange: (input: SapsIiInput) => void;
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  unit,
  unitSelect,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  unit?: string;
  unitSelect?: ReactNode;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <input
            id={id}
            type="number"
            inputMode="decimal"
            className={inputClass}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
          {unit && !unitSelect ? (
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              {unit}
            </span>
          ) : null}
        </div>
        {unitSelect}
      </div>
      {error ? <p className="mt-1 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

export function SapsIiForm({ input, errors, result, onChange }: FormProps) {
  const set = (patch: Partial<SapsIiInput>) => onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational SAPS II (Le Gall 1993) for adults in ICU — worst first-day
        values. Not a care protocol.
      </p>

      <section className={sectionClass} aria-label="Age">
        <Field
          id="saps-age"
          label="Age"
          value={input.ageRaw}
          onChange={(ageRaw) => set({ ageRaw })}
          error={errors.ageRaw}
          unit="years"
        />
      </section>

      <section className={sectionClass} aria-label="Vitals">
        <Field
          id="saps-hr"
          label="Heart rate"
          value={input.hrRaw}
          onChange={(hrRaw) => set({ hrRaw })}
          error={errors.hrRaw}
          unit="bpm"
        />
        <Field
          id="saps-sbp"
          label="Systolic blood pressure"
          value={input.sbpRaw}
          onChange={(sbpRaw) => set({ sbpRaw })}
          error={errors.sbpRaw}
          unit="mmHg"
        />
        <Field
          id="saps-temp"
          label="Temperature"
          value={input.tempRaw}
          onChange={(tempRaw) => set({ tempRaw })}
          error={errors.tempRaw}
          unitSelect={
            <select
              aria-label="Temperature unit"
              className={selectClass}
              value={input.tempUnit}
              onChange={(e) =>
                set({ tempUnit: e.target.value as TempUnit })
              }
            >
              <option value="C">°C</option>
              <option value="F">°F</option>
            </select>
          }
        />
        <Field
          id="saps-gcs"
          label="Glasgow Coma Score"
          value={input.gcsRaw}
          onChange={(gcsRaw) => set({ gcsRaw })}
          error={errors.gcsRaw}
        />
      </section>

      <section className={sectionClass} aria-label="Oxygenation">
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.ventilated}
            onChange={(e) => set({ ventilated: e.target.checked })}
          />
          On mechanical ventilation or CPAP
        </label>
        {input.ventilated ? (
          <Field
            id="saps-pf"
            label="PaO₂/FiO₂ ratio"
            value={input.pao2Fio2Raw}
            onChange={(pao2Fio2Raw) => set({ pao2Fio2Raw })}
            error={errors.pao2Fio2Raw}
            unit="mmHg"
          />
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Renal">
        <Field
          id="saps-urine"
          label="Urine"
          value={input.urineRaw}
          onChange={(urineRaw) => set({ urineRaw })}
          error={errors.urineRaw}
          unitSelect={
            <select
              aria-label="Urine unit"
              className={selectClass}
              value={input.urineUnit}
              onChange={(e) =>
                set({ urineUnit: e.target.value as UrineUnit })
              }
            >
              <option value="mL/day">mL/day</option>
              <option value="L/day">L/day</option>
            </select>
          }
        />
        <fieldset>
          <legend className={labelClass}>Urea marker</legend>
          <div className="flex flex-wrap gap-4">
            {([
              ['bun', 'BUN'],
              ['urea', 'Serum urea'],
            ] as const).map(([v, lab]) => (
              <label key={v} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="saps-urea-mode"
                  checked={input.ureaMode === v}
                  onChange={() => set({ ureaMode: v as UreaMode })}
                />
                {lab}
              </label>
            ))}
          </div>
        </fieldset>
        <Field
          id="saps-urea"
          label={input.ureaMode === 'bun' ? 'BUN' : 'Serum urea'}
          value={input.ureaRaw}
          onChange={(ureaRaw) => set({ ureaRaw })}
          error={errors.ureaRaw}
          unit={input.ureaMode === 'bun' ? 'mg/dL' : 'mmol/L'}
        />
      </section>

      <section className={sectionClass} aria-label="Chemistry">
        <Field
          id="saps-na"
          label="Sodium"
          value={input.sodiumRaw}
          onChange={(sodiumRaw) => set({ sodiumRaw })}
          error={errors.sodiumRaw}
          unit="mEq/L"
        />
        <Field
          id="saps-k"
          label="Potassium"
          value={input.potassiumRaw}
          onChange={(potassiumRaw) => set({ potassiumRaw })}
          error={errors.potassiumRaw}
          unit="mEq/L"
        />
        <Field
          id="saps-hco3"
          label="Bicarbonate"
          value={input.bicarbonateRaw}
          onChange={(bicarbonateRaw) => set({ bicarbonateRaw })}
          error={errors.bicarbonateRaw}
          unit="mEq/L"
        />
        <Field
          id="saps-bili"
          label="Bilirubin"
          value={input.bilirubinRaw}
          onChange={(bilirubinRaw) => set({ bilirubinRaw })}
          error={errors.bilirubinRaw}
          unit="mg/dL"
        />
      </section>

      <section className={sectionClass} aria-label="Other">
        <Field
          id="saps-wbc"
          label="White blood count"
          value={input.wbcRaw}
          onChange={(wbcRaw) => set({ wbcRaw })}
          error={errors.wbcRaw}
          unit="×10⁹/L"
        />
        <fieldset>
          <legend className={labelClass}>Chronic diseases</legend>
          <div className="flex flex-col gap-2">
            {(
              [
                ['none', 'None'],
                ['metastatic', 'Metastatic cancer'],
                ['hematologic', 'Hematologic malignancy'],
                ['aids', 'AIDS'],
              ] as const
            ).map(([v, lab]) => (
              <label key={v} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="saps-chronic"
                  checked={input.chronic === v}
                  onChange={() => set({ chronic: v as ChronicDisease })}
                />
                {lab}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={labelClass}>Type of admission</legend>
          <div className="flex flex-col gap-2">
            {(
              [
                ['scheduled', 'Scheduled surgical'],
                ['medical', 'Medical'],
                ['unscheduled', 'Unscheduled surgical'],
              ] as const
            ).map(([v, lab]) => (
              <label key={v} className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="saps-admission"
                  checked={input.admission === v}
                  onChange={() => set({ admission: v as AdmissionType })}
                />
                {lab}
              </label>
            ))}
          </div>
        </fieldset>
      </section>

      <section className={sectionClass} aria-label="Results">
        <div>
          <p className={labelClass}>Total score</p>
          <div className={resultBox} aria-live="polite">
            {result ? String(result.totalScore) : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Estimated mortality</p>
          <div className={resultBox} aria-live="polite">
            {result ? `${result.mortalityPercent}%` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs text-muted-foreground">
            {result.formulaNote} {result.disclaimer}
          </p>
        ) : null}
      </section>
    </form>
  );
}
