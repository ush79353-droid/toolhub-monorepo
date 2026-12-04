'use client';

import type {
  DiabetesRiskFieldErrors,
  DiabetesRiskInput,
  DiabetesRiskResult,
  Ethnicity,
  HeightUnit,
  Sex,
  WeightUnit,
  YesNo,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface Props {
  input: DiabetesRiskInput;
  errors: DiabetesRiskFieldErrors;
  result: DiabetesRiskResult | null;
  onChange: (input: DiabetesRiskInput) => void;
}

export function DiabetesRiskForm({ input, errors, result, onChange }: Props) {
  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Stern 7.5-year diabetes risk model for its validated ethnicity
        indicators. Educational population estimate — not individual diagnosis.
      </p>

      <div>
        <label className={labelClass} htmlFor="dm-sex">
          Sex
        </label>
        <select
          id="dm-sex"
          className={selectClass}
          value={input.sex}
          onChange={(e) => onChange({ ...input, sex: e.target.value as Sex })}
        >
          <option value="">Select</option>
          <option value="female">Female</option>
          <option value="male">Male</option>
        </select>
        {errors.sex ? (
          <p className="mt-1 text-xs text-rose-600">{errors.sex}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dm-age">
          Age
        </label>
        <div className={shellClass}>
          <input
            id="dm-age"
            className={inputClass}
            inputMode="numeric"
            value={input.ageYears}
            onChange={(e) => onChange({ ...input, ageYears: e.target.value })}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">years</span>
        </div>
        {errors.ageYears ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ageYears}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dm-height">
          Height
        </label>
        <div className={shellClass}>
          <input
            id="dm-height"
            className={inputClass}
            inputMode="decimal"
            value={input.heightValue}
            onChange={(e) =>
              onChange({ ...input, heightValue: e.target.value })
            }
            autoComplete="off"
          />
          <select
            className="h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none"
            value={input.heightUnit}
            aria-label="Height unit"
            onChange={(e) =>
              onChange({
                ...input,
                heightUnit: e.target.value as HeightUnit,
              })
            }
          >
            <option value="cm">cm</option>
            <option value="in">in</option>
          </select>
        </div>
        {errors.heightValue ? (
          <p className="mt-1 text-xs text-rose-600">{errors.heightValue}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dm-weight">
          Weight
        </label>
        <div className={shellClass}>
          <input
            id="dm-weight"
            className={inputClass}
            inputMode="decimal"
            value={input.weightValue}
            onChange={(e) =>
              onChange({ ...input, weightValue: e.target.value })
            }
            autoComplete="off"
          />
          <select
            className="h-11 shrink-0 border-l border-border bg-muted/40 px-2 text-xs text-accent outline-none"
            value={input.weightUnit}
            aria-label="Weight unit"
            onChange={(e) =>
              onChange({
                ...input,
                weightUnit: e.target.value as WeightUnit,
              })
            }
          >
            <option value="kg">kg</option>
            <option value="lb">lb</option>
          </select>
        </div>
        {errors.weightValue ? (
          <p className="mt-1 text-xs text-rose-600">{errors.weightValue}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dm-fh">
          Family history (parent or sibling with diabetes)
        </label>
        <select
          id="dm-fh"
          className={selectClass}
          value={input.familyHistory}
          onChange={(e) =>
            onChange({ ...input, familyHistory: e.target.value as YesNo })
          }
        >
          <option value="">Select</option>
          <option value="yes">Yes</option>
          <option value="no">No</option>
        </select>
        {errors.familyHistory ? (
          <p className="mt-1 text-xs text-rose-600">{errors.familyHistory}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dm-eth">
          Ethnicity
        </label>
        <select
          id="dm-eth"
          className={selectClass}
          value={input.ethnicity}
          onChange={(e) =>
            onChange({
              ...input,
              ethnicity: e.target.value as Ethnicity,
            })
          }
        >
          <option value="">Select</option>
          <option value="latin">Latin American</option>
          <option value="nonHispanicWhite">Non-Hispanic white</option>
        </select>
        {errors.ethnicity ? (
          <p className="mt-1 text-xs text-rose-600">{errors.ethnicity}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dm-glu">
          Fasting glucose
        </label>
        <div className={shellClass}>
          <input
            id="dm-glu"
            className={inputClass}
            inputMode="decimal"
            value={input.fastingGlucoseMgDl}
            onChange={(e) =>
              onChange({ ...input, fastingGlucoseMgDl: e.target.value })
            }
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">mg/dL</span>
        </div>
        {errors.fastingGlucoseMgDl ? (
          <p className="mt-1 text-xs text-rose-600">{errors.fastingGlucoseMgDl}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dm-sbp">
          Systolic blood pressure
        </label>
        <div className={shellClass}>
          <input
            id="dm-sbp"
            className={inputClass}
            inputMode="numeric"
            value={input.sbpMmHg}
            onChange={(e) => onChange({ ...input, sbpMmHg: e.target.value })}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">mmHg</span>
        </div>
        {errors.sbpMmHg ? (
          <p className="mt-1 text-xs text-rose-600">{errors.sbpMmHg}</p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="dm-hdl">
          HDL cholesterol
        </label>
        <div className={shellClass}>
          <input
            id="dm-hdl"
            className={inputClass}
            inputMode="decimal"
            value={input.hdlMgDl}
            onChange={(e) => onChange({ ...input, hdlMgDl: e.target.value })}
            autoComplete="off"
          />
          <span className="pr-3 text-xs text-muted-foreground">mg/dL</span>
        </div>
        {errors.hdlMgDl ? (
          <p className="mt-1 text-xs text-rose-600">{errors.hdlMgDl}</p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      {result ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-center text-accent">
          <p className="text-xs font-medium uppercase tracking-wide opacity-80">
            7.5-year risk of diabetes
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">
            {result.formattedPercent}%
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            BMI {result.bmi.toFixed(1)} kg/m²
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Complete all fields to see the Stern 7.5-year diabetes risk estimate.
        </p>
      )}
    </div>
  );
}
