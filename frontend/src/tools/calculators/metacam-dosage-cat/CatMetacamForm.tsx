'use client';

import type {
  CatMetacamFieldErrors,
  CatMetacamIndication,
  CatMetacamInput,
  CatMetacamResult,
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
const radioRowClass = 'flex flex-col gap-2 text-sm text-accent';

const INDICATIONS: { value: CatMetacamIndication; label: string }[] = [
  { value: 'postOp', label: 'Post-operative pain' },
  { value: 'acuteMs', label: 'Acute musculo-skeletal disorders' },
  { value: 'chronicMs', label: 'Chronic musculo-skeletal disorders' },
];

interface Props {
  input: CatMetacamInput;
  errors: CatMetacamFieldErrors;
  result: CatMetacamResult | null;
  onChange: (input: CatMetacamInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CatMetacamForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<CatMetacamInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p
        className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950"
        role="note"
      >
        Educational Metacam (meloxicam) estimate only — veterinarian direction
        required. Not a prescription. Cats are NSAID-sensitive.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cat-metacam-weight">
            Cat&apos;s weight
          </label>
          <div className={shellClass}>
            <input
              id="cat-metacam-weight"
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

        <fieldset>
          <legend className={labelClass}>Indication</legend>
          <div className={radioRowClass}>
            {INDICATIONS.map((opt) => (
              <label key={opt.value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="cat-metacam-indication"
                  checked={input.indication === opt.value}
                  onChange={() => set({ indication: opt.value })}
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">First 24 hours</h3>
        <p className="text-xs text-muted-foreground">
          Before surgery use 2 mg/mL solution (single subcutaneous injection).
        </p>
        <div>
          <p className={labelClass}>Dosage for the first 24 hours</p>
          <div className={readClass}>
            {result ? `${result.firstDayMg} mg` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Volume needed</p>
          <div className={readClass}>
            {result ? `${result.firstDayMl} mL` : '—'}
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Following treatment</h3>
        <p className="text-xs text-muted-foreground">
          After surgery use 0.5 mg/mL oral suspension — typically 0.05 mg/kg at
          24-hour intervals (up to 4 days per labeling).
        </p>
        <div>
          <p className={labelClass}>Dosage after 24 hours</p>
          <div className={readClass}>
            {result ? `${result.laterMg} mg` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Drops needed</p>
          <div className={readClass}>
            {result ? String(result.laterDrops) : '—'}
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
