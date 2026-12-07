'use client';

import type {
  AlleleFrequencyFieldErrors,
  AlleleFrequencyInput,
  AlleleFrequencyResult,
  DiseaseFrequencyMode,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: AlleleFrequencyInput;
  errors: AlleleFrequencyFieldErrors;
  result: AlleleFrequencyResult | null;
  onChange: (input: AlleleFrequencyInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function formatAllele(n: number): string {
  if (Math.abs(n) >= 0.01 || n === 0) return n.toFixed(4).replace(/\.?0+$/, '') || '0';
  return n.toPrecision(4);
}

export function AlleleFrequencyForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AlleleFrequencyInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Assumes autosomal recessive disease under Hardy–Weinberg: disease
        frequency = q², then q = √f and p = 1 − q.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Frequency of the disease in the population
        </p>

        <fieldset>
          <legend className={labelClass}>Given in</legend>
          <div className="flex flex-wrap gap-4 text-sm text-accent">
            {(
              [
                { id: 'proportion', label: 'Proportion' },
                { id: 'percentage', label: 'Percentage' },
              ] as const
            ).map((opt) => (
              <label
                key={opt.id}
                className="inline-flex items-center gap-2"
              >
                <input
                  type="radio"
                  name="allele-freq-mode"
                  checked={input.mode === opt.id}
                  onChange={() =>
                    set({ mode: opt.id as DiseaseFrequencyMode })
                  }
                />
                {opt.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="allele-occurrence">
            {input.mode === 'proportion'
              ? 'Occurrence of the disease'
              : 'Occurrence of the disease'}
          </label>
          <div className={shellClass}>
            {input.mode === 'proportion' ? (
              <span className="shrink-0 border-r border-border px-2.5 text-xs text-muted-foreground">
                1 in
              </span>
            ) : null}
            <input
              id="allele-occurrence"
              className={inputClass}
              inputMode="decimal"
              value={input.occurrence}
              onChange={(e) => set({ occurrence: e.target.value })}
              aria-invalid={Boolean(errors.occurrence)}
              autoComplete="off"
              placeholder={input.mode === 'proportion' ? '2500' : '0.04'}
            />
            {input.mode === 'percentage' ? (
              <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
                %
              </span>
            ) : null}
          </div>
          <FieldError message={errors.occurrence} />
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Allele frequency</p>

        <div>
          <p className={labelClass}>Healthy allele frequency (p)</p>
          <div className={readClass}>
            <span>{result ? formatAllele(result.p) : '—'}</span>
          </div>
        </div>

        <div>
          <p className={labelClass}>Mutant allele frequency (q)</p>
          <div className={readClass}>
            <span>{result ? formatAllele(result.q) : '—'}</span>
          </div>
        </div>

        {result ? (
          <div className="rounded-lg border border-border bg-white/70 px-3 py-2 text-xs text-muted-foreground">
            Carrier frequency 2pq ≈ {formatAllele(result.twoPq)}
            {result.carrierOneIn != null
              ? ` (≈ 1 in ${Math.round(result.carrierOneIn)})`
              : ''}
            .
          </div>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
