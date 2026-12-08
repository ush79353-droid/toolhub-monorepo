'use client';

import type {
  Genotype,
  PunnettSquareFieldErrors,
  PunnettSquareInput,
  PunnettSquareResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const radioRow = 'flex flex-wrap gap-4 text-sm text-accent';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: PunnettSquareInput;
  errors: PunnettSquareFieldErrors;
  result: PunnettSquareResult | null;
  onChange: (input: PunnettSquareInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function GenotypeRadios({
  name,
  label,
  value,
  error,
  onChange,
}: {
  name: string;
  label: string;
  value: Genotype;
  error?: string;
  onChange: (g: Genotype) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className={radioRow}>
        {(['AA', 'Aa', 'aa'] as const).map((g) => (
          <label key={g} className="inline-flex items-center gap-2">
            <input
              type="radio"
              name={name}
              checked={value === g}
              onChange={() => onChange(g)}
            />
            {g}
          </label>
        ))}
      </div>
      <FieldError message={error} />
    </fieldset>
  );
}

export function PunnettSquareForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PunnettSquareInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <p className="text-xs leading-relaxed text-muted-foreground">
          A = dominant allele, a = recessive allele.
        </p>
        <GenotypeRadios
          name="mother"
          label="Mother's genotype"
          value={input.mother}
          error={errors.mother}
          onChange={(mother) => set({ mother })}
        />
        <GenotypeRadios
          name="father"
          label="Father's genotype"
          value={input.father}
          error={errors.father}
          onChange={(father) => set({ father })}
        />
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Chance for AA</p>
          <div className={readClass}>
            {result ? `${result.chanceAA}%` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Chance for Aa</p>
          <div className={readClass}>
            {result ? `${result.chanceAa}%` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Chance for aa</p>
          <div className={readClass}>
            {result ? `${result.chanceaa}%` : '—'}
          </div>
        </div>
      </div>

      {result ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Punnett square</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[240px] border-collapse text-center text-sm text-accent">
              <caption className="sr-only">
                Punnett square for {input.mother} × {input.father}
              </caption>
              <thead>
                <tr>
                  <th className="border border-border bg-muted/40 p-2" scope="col">
                    {' '}
                  </th>
                  {result.fatherGametes.map((g, i) => (
                    <th
                      key={`f-${i}`}
                      className="border border-border bg-muted/40 p-2 font-semibold"
                      scope="col"
                    >
                      {g}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.cells.map((row, ri) => (
                  <tr key={`r-${ri}`}>
                    <th
                      className="border border-border bg-muted/40 p-2 font-semibold"
                      scope="row"
                    >
                      {result.motherGametes[ri]}
                    </th>
                    {row.map((cell, ci) => (
                      <td key={`c-${ri}-${ci}`} className="border border-border p-2">
                        {cell.genotype}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground">
            Phenotype map: AA → A, Aa → A, aa → a.
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        </div>
      ) : null}
    </div>
  );
}
