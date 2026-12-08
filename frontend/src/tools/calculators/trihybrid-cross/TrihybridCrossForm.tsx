'use client';

import * as React from 'react';
import type {
  GeneA,
  GeneB,
  GeneC,
  TrihybridCrossFieldErrors,
  TrihybridCrossInput,
  TrihybridCrossResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const radioRow = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: TrihybridCrossInput;
  errors: TrihybridCrossFieldErrors;
  result: TrihybridCrossResult | null;
  onChange: (input: TrihybridCrossInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function GeneRadios<T extends string>({
  name,
  label,
  value,
  options,
  onChange,
}: {
  name: string;
  label: string;
  value: T;
  options: readonly T[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{label}</legend>
      <div className={radioRow}>
        {options.map((opt) => (
          <label key={opt} className="inline-flex items-center gap-2">
            <input
              type="radio"
              name={name}
              checked={value === opt}
              onChange={() => onChange(opt)}
            />
            {opt}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function TrihybridCrossForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [genoOpen, setGenoOpen] = React.useState(false);
  const [phenoOpen, setPhenoOpen] = React.useState(false);
  const set = (patch: Partial<TrihybridCrossInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Dominant A,B,C and recessive a,b,c. Defaults are heterozygous (AaBbCc ×
        AaBbCc).
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Mother&apos;s traits</p>
        <GeneRadios
          name="th-ma"
          label="Trait 1"
          value={input.motherA}
          options={['AA', 'Aa', 'aa'] as const}
          onChange={(v) => set({ motherA: v as GeneA })}
        />
        <GeneRadios
          name="th-mb"
          label="Trait 2"
          value={input.motherB}
          options={['BB', 'Bb', 'bb'] as const}
          onChange={(v) => set({ motherB: v as GeneB })}
        />
        <GeneRadios
          name="th-mc"
          label="Trait 3"
          value={input.motherC}
          options={['CC', 'Cc', 'cc'] as const}
          onChange={(v) => set({ motherC: v as GeneC })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Father&apos;s traits</p>
        <GeneRadios
          name="th-fa"
          label="Trait 1"
          value={input.fatherA}
          options={['AA', 'Aa', 'aa'] as const}
          onChange={(v) => set({ fatherA: v as GeneA })}
        />
        <GeneRadios
          name="th-fb"
          label="Trait 2"
          value={input.fatherB}
          options={['BB', 'Bb', 'bb'] as const}
          onChange={(v) => set({ fatherB: v as GeneB })}
        />
        <GeneRadios
          name="th-fc"
          label="Trait 3"
          value={input.fatherC}
          options={['CC', 'Cc', 'cc'] as const}
          onChange={(v) => set({ fatherC: v as GeneC })}
        />
      </div>

      {result ? (
        <>
          <div className={sectionClass}>
            <p className="text-sm font-semibold text-accent">Punnett square</p>
            <div className="overflow-x-auto">
              <table className="min-w-max border-collapse text-xs">
                <thead>
                  <tr>
                    <th className="border border-border bg-muted/40 px-2 py-1" />
                    {result.fatherGametes.map((g, i) => (
                      <th
                        key={`f-${i}-${g}`}
                        className="border border-border bg-muted/40 px-2 py-1 font-medium"
                      >
                        {g}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.square.map((row, ri) => (
                    <tr key={`r-${ri}`}>
                      <th className="border border-border bg-muted/40 px-2 py-1 font-medium">
                        {result.motherGametes[ri]}
                      </th>
                      {row.map((cell, ci) => (
                        <td
                          key={`c-${ri}-${ci}`}
                          className="border border-border px-2 py-1 tabular-nums"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={sectionClass}>
            <button
              type="button"
              className="text-sm font-semibold text-accent"
              onClick={() => setGenoOpen((o) => !o)}
            >
              Offspring genotype frequency {genoOpen ? '▾' : '▸'}
            </button>
            {genoOpen ? (
              <ul className="space-y-1 text-sm text-accent">
                {result.genotypeShares.map((g) => (
                  <li key={g.genotype} className="flex justify-between gap-4">
                    <span className="font-mono">{g.genotype}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {g.percent.toFixed(2)}%
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className={sectionClass}>
            <button
              type="button"
              className="text-sm font-semibold text-accent"
              onClick={() => setPhenoOpen((o) => !o)}
            >
              Phenotype and genotype {phenoOpen ? '▾' : '▸'}
            </button>
            {phenoOpen ? (
              <ul className="space-y-1 text-sm text-accent">
                {result.phenotypeShares.map((p) => (
                  <li key={p.phenotype} className="flex justify-between gap-4">
                    <span className="font-mono">{p.phenotype}</span>
                    <span className="tabular-nums text-muted-foreground">
                      {p.percent.toFixed(2)}%
                    </span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        </>
      ) : null}
    </div>
  );
}
