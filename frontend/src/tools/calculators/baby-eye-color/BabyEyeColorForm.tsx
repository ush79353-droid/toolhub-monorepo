'use client';

import type {
  BabyEyeColorFieldErrors,
  BabyEyeColorInput,
  BabyEyeColorResult,
  EyeColor,
  GenotypeId,
  GenotypeMix,
} from './types';
import {
  GENOTYPE_LABELS,
  defaultMixForColor,
  genotypesForColor,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

interface FormProps {
  input: BabyEyeColorInput;
  errors: BabyEyeColorFieldErrors;
  result: BabyEyeColorResult | null;
  onChange: (input: BabyEyeColorInput) => void;
}

export function BabyEyeColorForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const setColor = (who: 'father' | 'mother', color: EyeColor) => {
    if (who === 'father') {
      onChange({
        ...input,
        fatherColor: color,
        fatherGenes: defaultMixForColor(color),
      });
    } else {
      onChange({
        ...input,
        motherColor: color,
        motherGenes: defaultMixForColor(color),
      });
    }
  };

  const setGene = (
    who: 'father' | 'mother',
    id: GenotypeId,
    raw: string,
  ) => {
    const n = raw === '' ? 0 : Number(raw);
    const value = Number.isFinite(n) ? n : 0;
    if (who === 'father') {
      const fatherGenes: GenotypeMix = { ...input.fatherGenes, [id]: value };
      onChange({ ...input, fatherGenes });
    } else {
      const motherGenes: GenotypeMix = { ...input.motherGenes, [id]: value };
      onChange({ ...input, motherGenes });
    }
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Educational 3-allele model (brown &gt; green &gt; blue). By default both
        parents use the heterozygous brown mixture from the reference. Not a
        polygenic genetic test.
      </p>

      <section className={sectionClass} aria-label="Parents">
        <ColorRadios
          legend="Father's eye color"
          name="baby-eye-father"
          value={input.fatherColor}
          onChange={(c) => setColor('father', c)}
        />
        <ColorRadios
          legend="Mother's eye color"
          name="baby-eye-mother"
          value={input.motherColor}
          onChange={(c) => setColor('mother', c)}
        />
      </section>

      <GenePanel
        title="Dad's genes"
        color={input.fatherColor}
        mix={input.fatherGenes}
        error={errors.fatherGenes}
        onChange={(id, raw) => setGene('father', id, raw)}
      />
      <GenePanel
        title="Mum's genes"
        color={input.motherColor}
        mix={input.motherGenes}
        error={errors.motherGenes}
        onChange={(id, raw) => setGene('mother', id, raw)}
      />

      <section className={sectionClass} aria-label="Results">
        <h3 className="text-sm font-semibold text-accent">
          The child&apos;s eye color
        </h3>
        {errors.form ? (
          <p className="text-xs text-destructive">{errors.form}</p>
        ) : null}
        {result ? (
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <tbody>
                <ResultRow label="Brown" value={result.brownPercent} />
                <ResultRow label="Green" value={result.greenPercent} />
                <ResultRow label="Blue" value={result.bluePercent} />
              </tbody>
            </table>
            <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">
              {result.disclaimer}
            </p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Adjust gene percentages so each parent totals 100%.
          </p>
        )}
      </section>
    </form>
  );
}

function ColorRadios({
  legend,
  name,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  value: EyeColor;
  onChange: (c: EyeColor) => void;
}) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="flex flex-wrap gap-3">
        {(['brown', 'green', 'blue'] as const).map((c) => (
          <label
            key={c}
            className="flex cursor-pointer items-center gap-2 text-sm capitalize text-accent"
          >
            <input
              type="radio"
              name={name}
              className="h-4 w-4 accent-primary"
              checked={value === c}
              onChange={() => onChange(c)}
            />
            {c}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function GenePanel({
  title,
  color,
  mix,
  error,
  onChange,
}: {
  title: string;
  color: EyeColor;
  mix: GenotypeMix;
  error?: string;
  onChange: (id: GenotypeId, raw: string) => void;
}) {
  const ids = genotypesForColor(color);
  return (
    <details open className={`group ${sectionClass}`}>
      <summary className="cursor-pointer list-none text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
        {title}
      </summary>
      <div className="mt-3 space-y-3">
        {ids.map((id) => (
          <div key={id}>
            <label className={labelClass} htmlFor={`${title}-${id}`}>
              {GENOTYPE_LABELS[id]}
            </label>
            <div className="relative">
              <input
                id={`${title}-${id}`}
                type="number"
                inputMode="decimal"
                min={0}
                max={100}
                step="any"
                className={inputClass}
                value={mix[id]}
                onChange={(e) => onChange(id, e.target.value)}
              />
              <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                %
              </span>
            </div>
          </div>
        ))}
        {error ? <p className="text-xs text-destructive">{error}</p> : null}
      </div>
    </details>
  );
}

function ResultRow({ label, value }: { label: string; value: number }) {
  return (
    <tr className="border-b border-border last:border-b-0">
      <th className="px-3 py-2.5 text-left font-medium text-accent">{label}</th>
      <td className="px-3 py-2.5 text-right tabular-nums text-accent">
        {formatPercent(value)}
      </td>
    </tr>
  );
}

function formatPercent(n: number): string {
  if (Number.isInteger(n)) return `${n}%`;
  return `${n}%`;
}
