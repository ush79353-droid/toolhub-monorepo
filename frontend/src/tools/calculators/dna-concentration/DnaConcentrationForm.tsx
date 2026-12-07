'use client';

import {
  CONVERSION_FACTORS,
  type DnaConcentrationFieldErrors,
  type DnaConcentrationInput,
  type DnaConcentrationResult,
  type DnaSampleType,
} from './types';

function conversionFactorForType(sampleType: DnaSampleType): string | null {
  if (sampleType === 'custom') return null;
  return String(CONVERSION_FACTORS[sampleType]);
}

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

const SAMPLES: ReadonlyArray<{ id: DnaSampleType; label: string }> = [
  { id: 'ssdna', label: 'Single-stranded DNA' },
  { id: 'dsdna', label: 'Double-stranded DNA' },
  { id: 'rna', label: 'RNA' },
  { id: 'custom', label: 'Custom oligonucleotide' },
];

interface Props {
  input: DnaConcentrationInput;
  errors: DnaConcentrationFieldErrors;
  result: DnaConcentrationResult | null;
  onChange: (input: DnaConcentrationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DnaConcentrationForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<DnaConcentrationInput>) =>
    onChange({ ...input, ...patch });

  const onSample = (sampleType: DnaSampleType) => {
    const cf = conversionFactorForType(sampleType);
    if (cf != null) set({ sampleType, conversionFactor: cf });
    else set({ sampleType });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Sample type</legend>
          <div className="flex flex-col gap-2">
            {SAMPLES.map((s) => (
              <label
                key={s.id}
                className="flex items-center gap-2 text-sm text-accent"
              >
                <input
                  type="radio"
                  name="dna-sample"
                  checked={input.sampleType === s.id}
                  onChange={() => onSample(s.id)}
                />
                {s.label}
                {s.id !== 'custom' ? (
                  <span className="text-xs text-muted-foreground">
                    (CF {CONVERSION_FACTORS[s.id]})
                  </span>
                ) : null}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="dna-cf">
            Conversion factor
          </label>
          <div className={shellClass}>
            <input
              id="dna-cf"
              className={inputClass}
              inputMode="decimal"
              value={input.conversionFactor}
              onChange={(e) =>
                set({ sampleType: 'custom', conversionFactor: e.target.value })
              }
              aria-invalid={Boolean(errors.conversionFactor)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              µg/mL
            </span>
          </div>
          <FieldError message={errors.conversionFactor} />
        </div>

        <div>
          <label className={labelClass} htmlFor="dna-a">
            Absorbance at λmax
          </label>
          <div className={shellClass}>
            <input
              id="dna-a"
              className={inputClass}
              inputMode="decimal"
              value={input.absorbance}
              onChange={(e) => set({ absorbance: e.target.value })}
              aria-invalid={Boolean(errors.absorbance)}
              autoComplete="off"
            />
          </div>
          <FieldError message={errors.absorbance} />
        </div>

        <div>
          <label className={labelClass} htmlFor="dna-l">
            Pathlength
          </label>
          <div className={shellClass}>
            <input
              id="dna-l"
              className={inputClass}
              inputMode="decimal"
              value={input.pathlengthCm}
              onChange={(e) => set({ pathlengthCm: e.target.value })}
              aria-invalid={Boolean(errors.pathlengthCm)}
              autoComplete="off"
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cm
            </span>
          </div>
          <FieldError message={errors.pathlengthCm} />
        </div>

        <div>
          <label className={labelClass} htmlFor="dna-df">
            Dilution factor
          </label>
          <div className={shellClass}>
            <input
              id="dna-df"
              className={inputClass}
              inputMode="decimal"
              value={input.dilutionFactor}
              onChange={(e) => set({ dilutionFactor: e.target.value })}
              aria-invalid={Boolean(errors.dilutionFactor)}
              autoComplete="off"
            />
          </div>
          <FieldError message={errors.dilutionFactor} />
        </div>

        <div>
          <p className={labelClass}>Concentration</p>
          <div className={readClass}>
            {result
              ? `${result.concentrationUgPerMl.toFixed(3)} µg/mL`
              : '—'}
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
