'use client';

import { BASIS_OPTIONS, FREQUENCY_OPTIONS } from './calculation';
import { PediatricDoseResults } from './PediatricDoseResults';
import { convertWeightDisplay } from './validation';
import type {
  DoseBasis,
  DoseFrequency,
  DoseMassUnit,
  PediatricDoseFieldErrors,
  PediatricDoseInput,
  PediatricDoseResult,
  WeightUnit,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 shrink-0 rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const optionClass =
  'flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-sm text-accent';

interface Props {
  input: PediatricDoseInput;
  errors: PediatricDoseFieldErrors;
  result: PediatricDoseResult | null;
  onChange: (input: PediatricDoseInput) => void;
}

export function PediatricDoseForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PediatricDoseInput>) =>
    onChange({ ...input, ...patch });

  const needsWeight =
    input.doseBasis === 'perKgDay' || input.doseBasis === 'perKgDose';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Converts a clinician- or label-supplied pediatric dose into liquid
        volume using concentration. No drug or dose is suggested. Values stay in
        this browser session only.
      </p>

      <fieldset>
        <legend className={labelClass}>Dosage prescribed</legend>
        <div className="space-y-3">
          <div>
            <label className={labelClass} htmlFor="ped-dose-amount">
              Dose
            </label>
            <div className="flex gap-2">
              <div className={shellClass}>
                <input
                  id="ped-dose-amount"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.doseAmount}
                  onChange={(e) => set({ doseAmount: e.target.value })}
                  aria-invalid={Boolean(errors.doseAmount)}
                  autoComplete="off"
                />
              </div>
              <select
                className={selectClass}
                value={input.doseMassUnit}
                aria-label="Dose mass unit"
                onChange={(e) =>
                  set({ doseMassUnit: e.target.value as DoseMassUnit })
                }
              >
                <option value="mg">mg</option>
                <option value="ug">µg</option>
              </select>
            </div>
            {errors.doseAmount ? (
              <p className="mt-1 text-xs text-rose-600">{errors.doseAmount}</p>
            ) : null}
          </div>

          <div>
            <div className={labelClass}>Dosage type</div>
            <div className="grid gap-2 sm:grid-cols-2">
              {BASIS_OPTIONS.map((opt) => (
                <label key={opt.value} className={optionClass}>
                  <input
                    type="radio"
                    name="ped-dose-basis"
                    checked={input.doseBasis === opt.value}
                    onChange={() => set({ doseBasis: opt.value as DoseBasis })}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </fieldset>

      {needsWeight ? (
        <div>
          <label className={labelClass} htmlFor="ped-weight">
            Weight of child
          </label>
          <div className="flex gap-2">
            <div className={shellClass}>
              <input
                id="ped-weight"
                className={inputClass}
                inputMode="decimal"
                value={input.weight}
                onChange={(e) => set({ weight: e.target.value })}
                aria-invalid={Boolean(errors.weight)}
                autoComplete="off"
              />
            </div>
            <select
              className={selectClass}
              value={input.weightUnit}
              aria-label="Weight unit"
              onChange={(e) => {
                const next = e.target.value as WeightUnit;
                set({
                  weightUnit: next,
                  weight: convertWeightDisplay(
                    input.weight,
                    input.weightUnit,
                    next,
                  ),
                });
              }}
            >
              <option value="kg">kg</option>
              <option value="lb">lb</option>
            </select>
          </div>
          {errors.weight ? (
            <p className="mt-1 text-xs text-rose-600">{errors.weight}</p>
          ) : null}
        </div>
      ) : null}

      <div>
        <label className={labelClass} htmlFor="ped-frequency">
          Frequency
        </label>
        <select
          id="ped-frequency"
          className={`${selectClass} w-full`}
          value={input.frequency}
          onChange={(e) =>
            set({ frequency: e.target.value as DoseFrequency })
          }
        >
          {FREQUENCY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <fieldset>
        <legend className={labelClass}>Drug concentration</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="ped-conc-mass">
              Mass
            </label>
            <div className="flex gap-2">
              <div className={shellClass}>
                <input
                  id="ped-conc-mass"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.concentrationMass}
                  onChange={(e) => set({ concentrationMass: e.target.value })}
                  aria-invalid={Boolean(errors.concentrationMass)}
                  autoComplete="off"
                />
              </div>
              <select
                className={selectClass}
                value={input.concentrationMassUnit}
                aria-label="Concentration mass unit"
                onChange={(e) =>
                  set({
                    concentrationMassUnit: e.target.value as DoseMassUnit,
                  })
                }
              >
                <option value="mg">mg</option>
                <option value="ug">µg</option>
              </select>
            </div>
            {errors.concentrationMass ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.concentrationMass}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="ped-conc-vol">
              Volume
            </label>
            <div className="flex gap-2">
              <div className={shellClass}>
                <input
                  id="ped-conc-vol"
                  className={inputClass}
                  inputMode="decimal"
                  value={input.concentrationVolume}
                  onChange={(e) => set({ concentrationVolume: e.target.value })}
                  aria-invalid={Boolean(errors.concentrationVolume)}
                  autoComplete="off"
                />
              </div>
              <span className="flex h-11 items-center text-sm text-muted-foreground">
                mL
              </span>
            </div>
            {errors.concentrationVolume ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors.concentrationVolume}
              </p>
            ) : null}
          </div>
        </div>
      </fieldset>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <PediatricDoseResults result={result} />
    </div>
  );
}
