'use client';

import { DOG_QOL_DOMAINS, type DogQolDomainId } from './domains';
import type {
  DogQolScore,
  DogQualityOfLifeFieldErrors,
  DogQualityOfLifeInput,
  DogQualityOfLifeResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: DogQualityOfLifeInput;
  errors: DogQualityOfLifeFieldErrors;
  result: DogQualityOfLifeResult | null;
  onChange: (input: DogQualityOfLifeInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function DogQualityOfLifeForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const setDomain = (id: DogQolDomainId, value: DogQolScore) =>
    onChange({ ...input, [id]: value });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Below are key factors that contribute to your dog&apos;s quality of
        life. Use honest judgment. Educational only — not an end-of-life
        decision tool.
      </p>

      <div className={sectionClass}>
        {DOG_QOL_DOMAINS.map((domain) => (
          <fieldset key={domain.id} className="space-y-2">
            <legend className={labelClass}>{domain.label}</legend>
            <div className="flex flex-col gap-2 text-sm text-accent">
              {domain.options.map((opt) => (
                <label
                  key={opt.value}
                  className="inline-flex items-start gap-2"
                >
                  <input
                    type="radio"
                    className="mt-0.5"
                    name={`dog-qol-${domain.id}`}
                    checked={input[domain.id] === opt.value}
                    onChange={() => setDomain(domain.id, opt.value)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
            <FieldError message={errors[domain.id]} />
          </fieldset>
        ))}

        <div>
          <p className={labelClass}>Result</p>
          <div className={readClass} aria-live="polite">
            {result ? `${result.total} / 12 — ${result.bandLabel}` : '—'}
          </div>
        </div>

        {result ? (
          <p className="text-sm text-muted-foreground">{result.interpretation}</p>
        ) : null}
      </div>
    </div>
  );
}
