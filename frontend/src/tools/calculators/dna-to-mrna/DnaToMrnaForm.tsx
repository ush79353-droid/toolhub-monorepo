'use client';

import type {
  DnaMrnaDirection,
  DnaToMrnaFieldErrors,
  DnaToMrnaInput,
  DnaToMrnaResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'min-h-11 break-all rounded-lg border border-border bg-muted/30 px-3 py-2 font-mono text-sm text-accent';

interface Props {
  input: DnaToMrnaInput;
  errors: DnaToMrnaFieldErrors;
  result: DnaToMrnaResult | null;
  onChange: (input: DnaToMrnaInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DnaToMrnaForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DnaToMrnaInput>) =>
    onChange({ ...input, ...patch });

  const setDirection = (direction: DnaMrnaDirection) =>
    set({ direction, sequence: '' });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Convert sequence from</legend>
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-4">
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="dna-mrna-dir"
                checked={input.direction === 'dna_to_mrna'}
                onChange={() => setDirection('dna_to_mrna')}
              />
              DNA to mRNA
            </label>
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="radio"
                name="dna-mrna-dir"
                checked={input.direction === 'mrna_to_dna'}
                onChange={() => setDirection('mrna_to_dna')}
              />
              mRNA to DNA
            </label>
          </div>
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="dna-mrna-seq">
            {input.direction === 'dna_to_mrna'
              ? 'Input DNA sequence'
              : 'Input mRNA sequence'}
          </label>
          <textarea
            id="dna-mrna-seq"
            className="min-h-24 w-full rounded-lg border border-border bg-white px-3 py-2 font-mono text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={input.sequence}
            onChange={(e) => set({ sequence: e.target.value })}
            placeholder={
              input.direction === 'dna_to_mrna' ? 'e.g. ACGT' : 'e.g. UGCA'
            }
            aria-invalid={Boolean(errors.sequence)}
            autoComplete="off"
            spellCheck={false}
          />
          <FieldError message={errors.sequence} />
        </div>

        <div>
          <p className={labelClass}>DNA sequence</p>
          <div className={readClass}>{result?.dnaSequence || '—'}</div>
        </div>
        <div>
          <p className={labelClass}>mRNA sequence</p>
          <div className={readClass}>{result?.mrnaSequence || '—'}</div>
        </div>
        <div>
          <p className={labelClass}>Protein (amino acids)</p>
          <div className={readClass}>{result?.protein || '—'}</div>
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
