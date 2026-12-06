'use client';

import { Lock } from 'lucide-react';
import {
  ANNUAL_US_AVERAGE_MSV,
  EXAMS_BY_PROCEDURE,
  NATURAL_BACKGROUND_MSV,
  PROCEDURE_CATEGORIES,
  isCustomExam,
} from './dose-catalog';
import { coerceInputForProcedureChange } from './validation';
import type {
  MedicalRadiationFieldErrors,
  MedicalRadiationInput,
  MedicalRadiationResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultShell =
  'rounded-xl border border-sky-200 bg-sky-50/60 px-4 py-3 text-sm text-accent';

interface Props {
  input: MedicalRadiationInput;
  errors: MedicalRadiationFieldErrors;
  result: MedicalRadiationResult | null;
  resolvedEffectiveDoseMSv: number | null;
  onChange: (input: MedicalRadiationInput) => void;
}

export function MedicalRadiationForm({
  input,
  errors,
  result,
  resolvedEffectiveDoseMSv,
  onChange,
}: Props) {
  const set = (patch: Partial<MedicalRadiationInput>) =>
    onChange({ ...input, ...patch });

  const exams = EXAMS_BY_PROCEDURE[input.procedure];
  const custom = isCustomExam(input.examId);
  const presetDose =
    !custom && resolvedEffectiveDoseMSv != null
      ? String(resolvedEffectiveDoseMSv)
      : input.customEffectiveDoseMSv;

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Typical effective doses per exam ({DOSE_SOURCE_SHORT}). Educational
        averages — not individualized risk and not a reason to decline indicated
        imaging.
      </p>

      <fieldset>
        <legend className={labelClass}>Procedure</legend>
        <div
          className="flex flex-col gap-2"
          role="radiogroup"
          aria-label="Procedure"
        >
          {PROCEDURE_CATEGORIES.map((cat) => (
            <label
              key={cat.id}
              className="flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent"
            >
              <input
                type="radio"
                name="med-rad-procedure"
                checked={input.procedure === cat.id}
                onChange={() =>
                  onChange(coerceInputForProcedureChange(input, cat.id))
                }
              />
              {cat.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="med-rad-exam-type">
          Type
        </label>
        <select
          id="med-rad-exam-type"
          className={selectClass}
          value={input.examId}
          onChange={(e) => {
            const examId = e.target.value;
            onChange({
              ...input,
              examId,
              customEffectiveDoseMSv: isCustomExam(examId)
                ? input.customEffectiveDoseMSv
                : '',
            });
          }}
        >
          {exams.map((exam) => (
            <option key={exam.id} value={exam.id}>
              {exam.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass} htmlFor="med-rad-effective-dose">
          Effective dose (mSv)
        </label>
        <div className={shellClass}>
          <input
            id="med-rad-effective-dose"
            className={`${inputClass} ${!custom ? 'text-muted-foreground' : ''}`}
            inputMode="decimal"
            value={custom ? input.customEffectiveDoseMSv : presetDose}
            readOnly={!custom}
            onChange={(e) =>
              custom && set({ customEffectiveDoseMSv: e.target.value })
            }
            aria-invalid={Boolean(errors.customEffectiveDoseMSv)}
            autoComplete="off"
          />
          <span className="flex items-center gap-1 pr-3 text-xs text-muted-foreground">
            {!custom ? (
              <Lock className="h-3.5 w-3.5" aria-hidden />
            ) : null}
            mSv
          </span>
        </div>
        {errors.customEffectiveDoseMSv ? (
          <p className="mt-1 text-xs text-rose-600">
            {errors.customEffectiveDoseMSv}
          </p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">
            Preset exams use catalog averages; choose Custom to enter your own
            per-exam value.
          </p>
        )}
      </div>

      <div>
        <label className={labelClass} htmlFor="med-rad-exam-count">
          Number of exams
        </label>
        <div className={shellClass}>
          <input
            id="med-rad-exam-count"
            className={inputClass}
            inputMode="numeric"
            value={input.examCount}
            onChange={(e) => set({ examCount: e.target.value })}
            aria-invalid={Boolean(errors.examCount)}
            autoComplete="off"
          />
        </div>
        {errors.examCount ? (
          <p className="mt-1 text-xs text-rose-600">{errors.examCount}</p>
        ) : null}
      </div>

      <div className={resultShell}>
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Total effective dose
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums">
          {result ? `${result.formattedTotalDose} mSv` : '—'}
        </p>
        {result ? (
          <div className="mt-3 space-y-1 text-sm leading-relaxed">
            <p>
              <strong>{result.formattedPercentAnnual}%</strong> of the annual
              radiation dose ({ANNUAL_US_AVERAGE_MSV} mSv/year)
            </p>
            <p>
              <strong>{result.formattedPercentBackground}%</strong> of the
              natural background radiation ({NATURAL_BACKGROUND_MSV} mSv/year)
            </p>
            <p className="pt-2 text-xs text-muted-foreground">
              {result.disclaimer} {result.sourceNote}
            </p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter the number of exams to see total dose and comparisons.
          </p>
        )}
        {errors.form ? (
          <p className="mt-2 text-xs text-rose-600">{errors.form}</p>
        ) : null}
      </div>
    </div>
  );
}

const DOSE_SOURCE_SHORT =
  'xrayrisk.com catalog, cited by Omni Medical Radiation Calculator';