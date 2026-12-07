'use client';

import * as React from 'react';
import type {
  DihybridCrossFieldErrors,
  DihybridCrossInput,
  DihybridCrossResult,
  GeneA,
  GeneB,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: DihybridCrossInput;
  errors: DihybridCrossFieldErrors;
  result: DihybridCrossResult | null;
  onChange: (input: DihybridCrossInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DihybridCrossForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const [phenoOpen, setPhenoOpen] = React.useState(false);
  const set = (patch: Partial<DihybridCrossInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Dominant alleles A,B and recessive a,b. Defaults are heterozygous for
        both traits (AaBb × AaBb).
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Mother&apos;s traits</p>
        <div>
          <label className={labelClass} htmlFor="dh-ma">
            Trait 1
          </label>
          <select
            id="dh-ma"
            className={selectClass}
            value={input.motherA}
            onChange={(e) => set({ motherA: e.target.value as GeneA })}
          >
            <option value="AA">AA</option>
            <option value="Aa">Aa</option>
            <option value="aa">aa</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="dh-mb">
            Trait 2
          </label>
          <select
            id="dh-mb"
            className={selectClass}
            value={input.motherB}
            onChange={(e) => set({ motherB: e.target.value as GeneB })}
          >
            <option value="BB">BB</option>
            <option value="Bb">Bb</option>
            <option value="bb">bb</option>
          </select>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Father&apos;s traits</p>
        <div>
          <label className={labelClass} htmlFor="dh-fa">
            Trait 1
          </label>
          <select
            id="dh-fa"
            className={selectClass}
            value={input.fatherA}
            onChange={(e) => set({ fatherA: e.target.value as GeneA })}
          >
            <option value="AA">AA</option>
            <option value="Aa">Aa</option>
            <option value="aa">aa</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="dh-fb">
            Trait 2
          </label>
          <select
            id="dh-fb"
            className={selectClass}
            value={input.fatherB}
            onChange={(e) => set({ fatherB: e.target.value as GeneB })}
          >
            <option value="BB">BB</option>
            <option value="Bb">Bb</option>
            <option value="bb">bb</option>
          </select>
        </div>
      </div>

      {result ? (
        <>
          <div className={sectionClass}>
            <p className="text-sm font-semibold text-accent">
              Genotype probabilities
            </p>
            <ul className="space-y-1 text-sm tabular-nums text-accent">
              {result.genotypeShares.map((g) => (
                <li key={g.genotype} className="flex justify-between gap-3">
                  <span>{g.genotype}</span>
                  <span>{g.percent}%</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="min-w-full text-center text-xs sm:text-sm">
              <thead>
                <tr className="bg-muted/40">
                  <th className="border-b border-r border-border p-2" />
                  {result.fatherGametes.map((g) => (
                    <th
                      key={`f-${g}`}
                      className="border-b border-border p-2 font-semibold text-accent"
                    >
                      {g}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.square.map((row, i) => (
                  <tr key={`r-${result.motherGametes[i]}`}>
                    <th className="border-r border-border bg-muted/40 p-2 font-semibold text-accent">
                      {result.motherGametes[i]}
                    </th>
                    {row.map((cell, j) => (
                      <td
                        key={`${i}-${j}`}
                        className="border-b border-border p-2 tabular-nums text-accent"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={sectionClass}>
            <button
              type="button"
              className="flex w-full items-center justify-between text-sm font-semibold text-accent"
              onClick={() => setPhenoOpen((o) => !o)}
              aria-expanded={phenoOpen}
            >
              Phenotype and Genotype
              <span className="text-xs font-normal text-muted-foreground">
                {phenoOpen ? 'Hide' : 'Show'}
              </span>
            </button>
            {phenoOpen ? (
              <ul className="space-y-1 pt-2 text-sm tabular-nums text-accent">
                {result.phenotypeShares.map((p) => (
                  <li
                    key={p.phenotype}
                    className="flex justify-between gap-3"
                  >
                    <span>{p.phenotype}</span>
                    <span>{p.percent}%</span>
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
