'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertDraftMoneyFields } from '@/tools/shared/convert-currency';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { type SupportedCurrency } from '@/tools/shared/currency';
import {
  CompoundInterestRateForm,
  draftToInput,
  inputToDraft,
  type CompoundInterestRateDraft,
} from './CompoundInterestRateForm';
import { CompoundInterestRateResults } from './CompoundInterestRateResults';
import { calculateCompoundInterestRate, formatResultSummary } from './calculation';
import {
  createDefaultCompoundInterestRateInput,
  type CompoundInterestRateFieldErrors,
  type CompoundInterestRateResult,
} from './types';
import { validateCompoundInterestRate } from './validation';

const MONEY_FIELDS = ['initialBalance', 'finalBalance'] as const;

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts starting and ending balances together using stored exchange rates. The implied interest rate and term stay the same.';

export function CompoundInterestRateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [draft, setDraft] = React.useState<CompoundInterestRateDraft>(() =>
    inputToDraft(createDefaultCompoundInterestRateInput())
  );
  const [errors, setErrors] = React.useState<CompoundInterestRateFieldErrors>({});
  const [result, setResult] = React.useState<CompoundInterestRateResult | null>(() =>
    calculateCompoundInterestRate(createDefaultCompoundInterestRateInput())
  );
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const evaluate = (next: CompoundInterestRateDraft) => {
    setConversionError(null);
    const input = draftToInput(next);
    const nextErrors = validateCompoundInterestRate(input);
    setErrors(nextErrors);
    setDraft(next);
    if (Object.keys(nextErrors).length > 0) {
      setResult(null);
      return;
    }
    setResult(calculateCompoundInterestRate(input));
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === draft.currency) return;
    if (!rates.available) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    const converted = convertDraftMoneyFields(
      {
        initialBalance: draft.initialBalance,
        finalBalance: draft.finalBalance,
      },
      MONEY_FIELDS,
      draft.currency,
      currency,
      rates.rates
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    evaluate({
      ...draft,
      ...converted.values,
      currency,
    });
  };

  const resetAll = () => {
    const fresh = createDefaultCompoundInterestRateInput();
    setDraft(inputToDraft(fresh));
    setErrors({});
    setResult(calculateCompoundInterestRate(fresh));
    setConversionError(null);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result ? formatResultSummary(metadata.title, result, pageUrl) : '';

  const invalid = Object.keys(errors).length > 0;

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Solve the annual nominal compound rate from start/end balances. {currencyNote}
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {conversionError ? (
          <p className="text-xs text-rose-600" role="alert">
            {conversionError}
          </p>
        ) : null}
        {ratesStatus.warning && !conversionError ? (
          <p className="text-xs text-amber-700">{ratesStatus.warning}</p>
        ) : null}
        <CompoundInterestRateForm
          draft={draft}
          errors={errors}
          result={result}
          onDraftChange={evaluate}
          onCurrencyChange={handleCurrencyChange}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={resetAll}
        />
        <CompoundInterestRateResults result={result} invalid={invalid} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={resetAll}
          onClear={resetAll}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}