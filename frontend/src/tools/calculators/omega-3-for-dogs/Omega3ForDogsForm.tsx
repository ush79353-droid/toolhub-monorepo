'use client';

import {
  OMEGA3_PURPOSE_DOSE_MG,
  type Omega3DogPurpose,
  type Omega3ForDogsFieldErrors,
  type Omega3ForDogsInput,
  type Omega3ForDogsResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

const PURPOSES: { value: Omega3DogPurpose; label: string }[] = [
  { value: 'nrc', label: 'NRC recommended allowance' },
  { value: 'nrcUpper', label: 'NRC safe upper limit' },
  { value: 'hyperlipidemia', label: 'Idiopathic hyperlipidemia' },
  { value: 'kidney', label: 'Kidney disease' },
  { value: 'cardio', label: 'Cardiovascular disorders' },
  { value: 'osteo', label: 'Osteoarthritis' },
  { value: 'inflammatory', label: 'Inflammatory or immunologic' },
  { value: 'custom', label: 'Custom' },
];

interface Props {
  input: Omega3ForDogsInput;
  errors: Omega3ForDogsFieldErrors;
  result: Omega3ForDogsResult | null;
  onChange: (input: Omega3ForDogsInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function Omega3ForDogsForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<Omega3ForDogsInput>) =>
    onChange({ ...input, ...patch });

  const doseDisplay =
    input.purpose === 'custom'
      ? input.customDoseMg
      : String(OMEGA3_PURPOSE_DOSE_MG[input.purpose]);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950"
        role="note"
      >
        Educational EPA+DHA-style omega-3 estimate using metabolic body weight
        (kg^0.75). Not a prescription.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="o3-w">
            Dog&apos;s weight
          </label>
          <div className={shellClass}>
            <input
              id="o3-w"
              className={inputClass}
              inputMode="decimal"
              value={input.weightKg}
              onChange={(e) => set({ weightKg: e.target.value })}
              aria-invalid={Boolean(errors.weightKg)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              kg
            </span>
          </div>
          <FieldError message={errors.weightKg} />
        </div>
        <div>
          <label className={labelClass} htmlFor="o3-p">
            Purpose / disorder
          </label>
          <select
            id="o3-p"
            className={selectClass}
            value={input.purpose}
            onChange={(e) => {
              const purpose = e.target.value as Omega3DogPurpose;
              if (purpose !== 'custom' && purpose in OMEGA3_PURPOSE_DOSE_MG) {
                set({
                  purpose,
                  customDoseMg: String(OMEGA3_PURPOSE_DOSE_MG[purpose]),
                });
              } else {
                set({ purpose });
              }
            }}
          >
            {PURPOSES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="o3-d">
            Dose
          </label>
          <div className={shellClass}>
            <input
              id="o3-d"
              className={inputClass}
              inputMode="decimal"
              value={doseDisplay}
              readOnly={input.purpose !== 'custom'}
              onChange={(e) => set({ customDoseMg: e.target.value })}
              aria-invalid={Boolean(errors.customDoseMg)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              mg/kg^0.75
            </span>
          </div>
          <FieldError message={errors.customDoseMg} />
        </div>
        <div>
          <p className={labelClass}>Total Omega-3 dose</p>
          <div className={readClass}>
            {result ? `${result.totalDoseMg} mg` : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
