'use client';

import {
  EMPTY_RESULT_MESSAGE,
  GUIDANCE_NOTE,
  type ImpactFactorFieldErrors,
  type ImpactFactorInput,
  type ImpactFactorResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const headingClass = 'mb-3 text-sm font-semibold text-accent';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: ImpactFactorInput;
  errors: ImpactFactorFieldErrors;
  result: ImpactFactorResult | null;
  incomplete: boolean;
  onEdit: (patch: Partial<ImpactFactorInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function ImpactFactorForm({
  input,
  errors,
  result,
  incomplete,
  onEdit,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="if-citations">
            Total citations in a given year
          </label>
          <input
            id="if-citations"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.citations}
            placeholder="e.g. 98"
            onChange={(e) => onEdit({ citations: e.target.value })}
          />
          <p className={hintClass}>
            Citations in the calculation year to eligible items from the prior
            two years.
          </p>
          <FieldError message={errors.citations} />
        </div>

        <div>
          <label className={labelClass} htmlFor="if-p1">
            Citable publications in previous year
          </label>
          <input
            id="if-p1"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.previousYearPubs}
            placeholder="e.g. 36"
            onChange={(e) => onEdit({ previousYearPubs: e.target.value })}
          />
          <p className={hintClass}>
            Eligible citable publications published during the previous year.
          </p>
          <FieldError message={errors.previousYearPubs} />
        </div>

        <div>
          <label className={labelClass} htmlFor="if-p2">
            Citable publications in year before previous year
          </label>
          <input
            id="if-p2"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.twoYearsBeforePubs}
            placeholder="e.g. 38"
            onChange={(e) => onEdit({ twoYearsBeforePubs: e.target.value })}
          />
          <p className={hintClass}>
            Eligible citable publications published two years before the
            calculation year.
          </p>
          <FieldError message={errors.twoYearsBeforePubs} />
        </div>

        <div>
          <label className={labelClass} htmlFor="if-result">
            Impact factor
          </label>
          <input
            id="if-result"
            className={resultInputClass}
            readOnly
            value={result?.impactFactorDisplay ?? ''}
            placeholder="—"
            aria-live="polite"
          />
        </div>
      </div>

      <div className={outClass}>
        <h3 className={headingClass}>Your Journal Impact Factor</h3>
        {result ? (
          <div className="space-y-3 text-sm text-accent">
            <p className="text-3xl font-semibold tabular-nums">
              {result.impactFactorDisplay}
            </p>
            <ul className="space-y-1 text-xs text-muted-foreground">
              <li>Total citations: {result.citations}</li>
              <li>
                Previous-year publications: {result.previousYearPubs}
              </li>
              <li>
                Two-years-before publications: {result.twoYearsBeforePubs}
              </li>
              <li>Total citable publications: {result.totalCitable}</li>
              <li>Impact Factor: {result.impactFactorDisplay}</li>
            </ul>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
            <pre className="whitespace-pre-wrap rounded-lg border border-border/60 bg-white/70 px-3 py-2 font-mono text-[11px] leading-5 text-muted-foreground">
              {result.breakdownText}
            </pre>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            {incomplete
              ? EMPTY_RESULT_MESSAGE
              : 'Unable to calculate impact factor.'}
          </p>
        )}
      </div>
    </div>
  );
}
