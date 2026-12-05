'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { formatHiringCost } from './calculation';
import { HiringComparisonChart } from './HiringComparisonChart';
import {
  GUIDANCE_NOTE,
  type ExpertVsFresherFieldErrors,
  type ExpertVsFresherInput,
  type ExpertVsFresherResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm tabular-nums text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

interface Props {
  input: ExpertVsFresherInput;
  errors: ExpertVsFresherFieldErrors;
  result: ExpertVsFresherResult | null;
  onChange: (next: ExpertVsFresherInput) => void;
}

export function ExpertVsFresherForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ExpertVsFresherInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="evf-currency">
          Currency
        </label>
        <CurrencySelect
          id="evf-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
          showDenominationNote
        />
      </div>

      <Section
        title="Cost of hiring an expert"
        open={input.expertOpen}
        onToggle={() => set({ expertOpen: !input.expertOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="evf-ew">
            Wages per month
          </label>
          <input
            id="evf-ew"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.expertWages}
            onChange={(e) => set({ expertWages: e.target.value })}
            aria-invalid={Boolean(errors.expertWages)}
          />
          <FieldError message={errors.expertWages} />
        </div>
        <div>
          <label className={labelClass} htmlFor="evf-eh">
            Hiring cost
          </label>
          <input
            id="evf-eh"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.expertHiring}
            onChange={(e) => set({ expertHiring: e.target.value })}
            aria-invalid={Boolean(errors.expertHiring)}
          />
          <FieldError message={errors.expertHiring} />
        </div>
        <div>
          <label className={labelClass} htmlFor="evf-et">
            Tenure (in months)
          </label>
          <input
            id="evf-et"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.expertTenure}
            onChange={(e) => set({ expertTenure: e.target.value })}
            aria-invalid={Boolean(errors.expertTenure)}
          />
          <FieldError message={errors.expertTenure} />
        </div>
        <div>
          <p className={labelClass}>Total cost incurred during tenure</p>
          <div className={outClass}>
            {result
              ? formatHiringCost(result.expertTotal, result.currency)
              : '—'}
          </div>
        </div>
      </Section>

      <Section
        title="Cost of hiring a fresher"
        open={input.fresherOpen}
        onToggle={() => set({ fresherOpen: !input.fresherOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="evf-fw">
            Wages per month
          </label>
          <input
            id="evf-fw"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.fresherWages}
            onChange={(e) => set({ fresherWages: e.target.value })}
            aria-invalid={Boolean(errors.fresherWages)}
          />
          <FieldError message={errors.fresherWages} />
        </div>
        <div>
          <label className={labelClass} htmlFor="evf-fh">
            Hiring cost
          </label>
          <input
            id="evf-fh"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.fresherHiring}
            onChange={(e) => set({ fresherHiring: e.target.value })}
            aria-invalid={Boolean(errors.fresherHiring)}
          />
          <FieldError message={errors.fresherHiring} />
        </div>
        <div>
          <label className={labelClass} htmlFor="evf-ft">
            Training cost
          </label>
          <input
            id="evf-ft"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.fresherTraining}
            onChange={(e) => set({ fresherTraining: e.target.value })}
            aria-invalid={Boolean(errors.fresherTraining)}
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            One-time total — not multiplied by the training period.
          </p>
          <FieldError message={errors.fresherTraining} />
        </div>
        <div>
          <label className={labelClass} htmlFor="evf-ftp">
            Training period (in months)
          </label>
          <input
            id="evf-ftp"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.fresherTrainingMonths}
            onChange={(e) => set({ fresherTrainingMonths: e.target.value })}
            aria-invalid={Boolean(errors.fresherTrainingMonths)}
          />
          <FieldError message={errors.fresherTrainingMonths} />
        </div>
        <div>
          <label className={labelClass} htmlFor="evf-ften">
            Tenure (in months)
          </label>
          <input
            id="evf-ften"
            type="text"
            inputMode="numeric"
            className={inputClass}
            value={input.fresherTenure}
            onChange={(e) => set({ fresherTenure: e.target.value })}
            aria-invalid={Boolean(errors.fresherTenure)}
          />
          <FieldError message={errors.fresherTenure} />
        </div>
        <div>
          <p className={labelClass}>Total cost incurred during tenure</p>
          <div className={outClass}>
            {result
              ? formatHiringCost(result.fresherTotal, result.currency)
              : '—'}
          </div>
        </div>
      </Section>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Who costs more?</h3>
        <div className="mt-3 space-y-3">
          <HiringComparisonChart
            points={result?.chartPoints ?? []}
            currency={input.currency}
          />
          {result ? (
            <div className={`${outClass} space-y-1.5`}>
              <p>
                Expert total:{' '}
                <strong>
                  {formatHiringCost(result.expertTotal, result.currency)}
                </strong>
              </p>
              <p>
                Fresher total:{' '}
                <strong>
                  {formatHiringCost(result.fresherTotal, result.currency)}
                </strong>
              </p>
              <p>
                Absolute difference:{' '}
                <strong>
                  {formatHiringCost(
                    result.absoluteDifference,
                    result.currency
                  )}
                </strong>
              </p>
              <p>
                Percentage difference:{' '}
                <strong>
                  {result.percentageDifference == null
                    ? 'n/a (zero lower total)'
                    : `${result.percentageDifference.toFixed(2)}% of the lower total`}
                </strong>
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {result.comparisonMessage}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
