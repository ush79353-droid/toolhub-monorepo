'use client';

import type {
  ElevationGradeFieldErrors,
  ElevationGradeInput,
  ElevationGradeResult,
} from './types';
import type { ElevationGradeEditedField } from './validation';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: ElevationGradeInput;
  errors: ElevationGradeFieldErrors;
  result: ElevationGradeResult | null;
  onChange: (
    input: ElevationGradeInput,
    edited: ElevationGradeEditedField,
  ) => void;
}

function Field({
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
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`eg-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`eg-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function ElevationGradeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set =
    (key: ElevationGradeEditedField) => (value: string) =>
      onChange({ ...input, [key]: value }, key);

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Linked elevation grade from rise and run: decimal grade, percent, angle,
        and 1-in-N ratio. Edit any field to update the others.
      </p>

      <div className={sectionClass}>
        <Field
          id="rise"
          label="Vertical distance (rise)"
          unit="m"
          value={input.riseM}
          error={errors.riseM}
          onChange={set('riseM')}
        />
        <Field
          id="run"
          label="Horizontal distance (run)"
          unit="m"
          value={input.runM}
          error={errors.runM}
          onChange={set('runM')}
        />
        <Field
          id="g"
          label="Grade"
          unit="—"
          value={input.grade}
          error={errors.grade}
          onChange={set('grade')}
        />
        <Field
          id="gp"
          label="Grade in percentage"
          unit="%"
          value={input.gradePercent}
          error={errors.gradePercent}
          onChange={set('gradePercent')}
        />
        <Field
          id="a"
          label="Angle of elevation"
          unit="°"
          value={input.angleDeg}
          error={errors.angleDeg}
          onChange={set('angleDeg')}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">
            You might also see this elevation grade expressed as{' '}
            <span className="font-medium text-accent">{result.ratioText}</span>.
            {` ${result.interpretation}`}
          </p>
        ) : null}
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
