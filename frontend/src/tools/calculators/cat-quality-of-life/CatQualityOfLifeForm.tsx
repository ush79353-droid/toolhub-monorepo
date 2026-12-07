'use client';

import { QOL_DOMAINS } from './domains';
import type {
  CatQualityOfLifeFieldErrors,
  CatQualityOfLifeInput,
  CatQualityOfLifeResult,
  QolDomainId,
  QolScore,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

const SCORE_OPTIONS: readonly QolScore[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
];

interface Props {
  input: CatQualityOfLifeInput;
  errors: CatQualityOfLifeFieldErrors;
  result: CatQualityOfLifeResult | null;
  onChange: (input: CatQualityOfLifeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CatQualityOfLifeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const setDomain = (id: QolDomainId, score: QolScore) => {
    onChange({ ...input, [id]: score });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Score each item 1 (unacceptable) to 10 (excellent). This Villalobos
        HHHHHMM screen must not replace a veterinarian&apos;s recommendation.
      </p>

      <div className={sectionClass}>
        {QOL_DOMAINS.map((domain) => (
          <div key={domain.id}>
            <label className={labelClass} htmlFor={`qol-${domain.id}`}>
              {domain.label}
            </label>
            <p className="mb-1.5 text-xs text-muted-foreground">{domain.hint}</p>
            <select
              id={`qol-${domain.id}`}
              className={selectClass}
              value={input[domain.id]}
              onChange={(e) =>
                setDomain(domain.id, Number(e.target.value) as QolScore)
              }
            >
              {SCORE_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        ))}

        <div>
          <p className={labelClass}>Quality of life score</p>
          <div className={readClass}>
            {result ? `${result.total} / 70` : '—'}
          </div>
          {result ? (
            <p className="mt-1 text-xs text-muted-foreground">
              {result.bandLabel}
            </p>
          ) : null}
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
