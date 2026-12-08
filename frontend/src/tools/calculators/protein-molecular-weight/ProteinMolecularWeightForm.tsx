'use client';

import {
  AMINO_ACIDS,
  MAX_RESIDUES,
  type ProteinMolecularWeightFieldErrors,
  type ProteinMolecularWeightInput,
  type ProteinMolecularWeightResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: ProteinMolecularWeightInput;
  errors: ProteinMolecularWeightFieldErrors;
  result: ProteinMolecularWeightResult | null;
  onChange: (input: ProteinMolecularWeightInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function visibleSlotCount(residues: string[]): number {
  let last = -1;
  for (let i = 0; i < residues.length; i++) {
    if (residues[i]) last = i;
  }
  return Math.min(MAX_RESIDUES, Math.max(1, last + 2));
}

export function ProteinMolecularWeightForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const slots = visibleSlotCount(input.residues);

  const setResidue = (index: number, value: string) => {
    const residues = [...input.residues];
    residues[index] = value;
    // Clear trailing gaps after an emptied mid-slot? Keep values; empty means unset.
    onChange({ residues });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      {errors.residues ? <FieldError message={errors.residues} /> : null}

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">
          Amino acids (up to {MAX_RESIDUES})
        </h3>
        {Array.from({ length: slots }, (_, i) => (
          <div key={i}>
            <label className={labelClass} htmlFor={`pmw-${i}`}>
              {i + 1}
              {i === 0 ? 'st' : i === 1 ? 'nd' : i === 2 ? 'rd' : 'th'} amino
              acid
            </label>
            <div className={shellClass}>
              <select
                id={`pmw-${i}`}
                className={inputClass}
                value={input.residues[i] ?? ''}
                onChange={(e) => setResidue(i, e.target.value)}
              >
                <option value="">Select</option>
                {AMINO_ACIDS.map((aa) => (
                  <option key={aa.id} value={aa.id}>
                    {aa.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Molecular weight</p>
          <div className={readClass}>
            {result
              ? `${result.massKDa} kDa = ${result.massDa} u`
              : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Your protein</p>
          <div className={readClass}>
            {result?.sequenceSymbols || '—'}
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
