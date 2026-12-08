'use client';

import type {
  QpcrEfficiencyFieldErrors,
  QpcrEfficiencyInput,
  QpcrEfficiencyResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: QpcrEfficiencyInput;
  errors: QpcrEfficiencyFieldErrors;
  result: QpcrEfficiencyResult | null;
  onChange: (input: QpcrEfficiencyInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function QpcrEfficiencyForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="qpcr-slope">
            Slope
          </label>
          <div className={shellClass}>
            <input
              id="qpcr-slope"
              className={inputClass}
              inputMode="decimal"
              value={input.slope}
              onChange={(e) => onChange({ ...input, slope: e.target.value })}
              aria-invalid={Boolean(errors.slope)}
              autoComplete="off"
            />
          </div>
          <FieldError message={errors.slope} />
        </div>
      </div>
      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Amplification factor</p>
          <div className={readClass}>
            {result ? result.amplificationFactor : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>qPCR efficiency</p>
          <div className={readClass}>
            {result ? `${result.efficiencyPercent}%` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
