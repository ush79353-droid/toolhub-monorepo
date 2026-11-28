'use client';

import type {
  NedocsFieldErrors,
  NedocsInput,
  NedocsResult,
  TimeUnit,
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
  input: NedocsInput;
  errors: NedocsFieldErrors;
  result: NedocsResult | null;
  unavailableReason: string | null;
  onChange: (input: NedocsInput) => void;
}

function TimeField({
  id,
  label,
  value,
  unit,
  error,
  onValue,
  onUnit,
}: {
  id: string;
  label: string;
  value: string;
  unit: TimeUnit;
  error?: string;
  onValue: (v: string) => void;
  onUnit: (u: TimeUnit) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className="flex gap-2">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={0}
          step="any"
          className={inputClass}
          value={value}
          onChange={(e) => onValue(e.target.value)}
        />
        <select
          aria-label={`${label} unit`}
          className={selectClass}
          value={unit}
          onChange={(e) => onUnit(e.target.value as TimeUnit)}
        >
          <option value="hrs">hrs</option>
          <option value="min">min</option>
        </select>
      </div>
      {error ? <p className="mt-1 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}

export function NedocsForm({
  input,
  errors,
  result,
  unavailableReason,
  onChange,
}: FormProps) {
  const set = (patch: Partial<NedocsInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Weiss NEDOCS (2004). Admit boarding wait uses 0.93; waiting-room /
        door-to-bed wait uses 5.64 — coefficients bound to the publication.
      </p>

      <section className={sectionClass} aria-label="NEDOCS inputs">
        {(
          [
            ['edBedsRaw', 'Total number of beds in ED', errors.edBedsRaw],
            [
              'hospitalBedsRaw',
              'Total number of beds in the hospital',
              errors.hospitalBedsRaw,
            ],
            [
              'edPatientsRaw',
              'Total number of the patients in ED',
              errors.edPatientsRaw,
            ],
            [
              'criticalCareRaw',
              'Critical care patients',
              errors.criticalCareRaw,
            ],
            ['admitsRaw', 'Number of admits in the ED', errors.admitsRaw],
          ] as const
        ).map(([key, label, error]) => (
          <div key={key}>
            <label className={labelClass} htmlFor={`nedocs-${key}`}>
              {label}
            </label>
            <input
              id={`nedocs-${key}`}
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input[key]}
              onChange={(e) => set({ [key]: e.target.value })}
            />
            {error ? (
              <p className="mt-1 text-xs text-destructive">{error}</p>
            ) : null}
          </div>
        ))}

        <TimeField
          id="nedocs-admit-wait"
          label="Waiting time of the last admitted patient"
          value={input.lastAdmitWaitRaw}
          unit={input.lastAdmitWaitUnit}
          error={errors.lastAdmitWaitRaw}
          onValue={(v) => set({ lastAdmitWaitRaw: v })}
          onUnit={(u) => set({ lastAdmitWaitUnit: u })}
        />
        <TimeField
          id="nedocs-wr-wait"
          label="Waiting time of longest waiting room patient"
          value={input.longestWrWaitRaw}
          unit={input.longestWrWaitUnit}
          error={errors.longestWrWaitRaw}
          onValue={(v) => set({ longestWrWaitRaw: v })}
          onUnit={(u) => set({ longestWrWaitUnit: u })}
        />
      </section>

      <section className={sectionClass} aria-label="Result">
        <p className={labelClass}>NEDOCS score</p>
        <div className={resultBox} aria-live="polite">
          {unavailableReason
            ? unavailableReason
            : result
              ? String(result.score)
              : '—'}
        </div>
        {result ? (
          <>
            <p className="mt-2 text-xs text-muted-foreground">
              {result.bandLabel}
            </p>
            <p className="text-xs text-muted-foreground">{result.sourceNote}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </section>
    </form>
  );
}
