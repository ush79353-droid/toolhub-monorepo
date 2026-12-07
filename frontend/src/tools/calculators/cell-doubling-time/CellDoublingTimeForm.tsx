'use client';

import type {
  CellDoublingTimeFieldErrors,
  CellDoublingTimeInput,
  CellDoublingTimeResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: CellDoublingTimeInput;
  errors: CellDoublingTimeFieldErrors;
  result: CellDoublingTimeResult | null;
  onChange: (input: CellDoublingTimeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Field({
  id,
  label,
  value,
  error,
  suffix,
  onChange,
  solved,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  suffix?: string;
  onChange: (v: string) => void;
  solved?: string | null;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
          placeholder={solved ?? undefined}
        />
        {suffix ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {suffix}
          </span>
        ) : null}
      </div>
      {value.trim() === '' && solved ? (
        <p className="mt-1 text-xs text-muted-foreground">Solved: {solved}</p>
      ) : null}
      <FieldError message={error} />
    </div>
  );
}

export function CellDoublingTimeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CellDoublingTimeInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Leave fields blank to solve them. Reference parameters may be counts,
        concentration, or confluence.
      </p>

      <div className={sectionClass}>
        <Field
          id="cdt-n0"
          label="Initial reference parameter (N₀)"
          value={input.n0}
          error={errors.n0}
          onChange={(n0) => set({ n0 })}
          solved={input.n0.trim() === '' && result ? String(result.n0) : null}
        />
        <Field
          id="cdt-nt"
          label="Final reference parameter (Nₜ)"
          value={input.nt}
          error={errors.nt}
          onChange={(nt) => set({ nt })}
          solved={input.nt.trim() === '' && result ? String(result.nt) : null}
        />
        <Field
          id="cdt-t"
          label="Time duration (t)"
          value={input.timeHours}
          error={errors.timeHours}
          suffix="hours"
          onChange={(timeHours) => set({ timeHours })}
          solved={
            input.timeHours.trim() === '' && result
              ? String(result.timeHours)
              : null
          }
        />
        <Field
          id="cdt-r"
          label="Growth rate (r)"
          value={input.growthRate}
          error={errors.growthRate}
          suffix="/ hr"
          onChange={(growthRate) => set({ growthRate })}
          solved={
            input.growthRate.trim() === '' && result
              ? String(result.growthRate)
              : null
          }
        />
        <Field
          id="cdt-td"
          label="Doubling time (Td)"
          value={input.doublingHours}
          error={errors.doublingHours}
          suffix="hours"
          onChange={(doublingHours) => set({ doublingHours })}
          solved={
            input.doublingHours.trim() === '' && result?.doublingHours != null
              ? String(result.doublingHours)
              : null
          }
        />
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
