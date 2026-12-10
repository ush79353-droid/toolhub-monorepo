'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import { convertDraftMoneyFields } from '@/tools/shared/convert-currency';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { calculateFourZeroOneK, formatResultSummary } from './calculation';
import {
  DEFAULT_FOUR_ZERO_ONE_K_DRAFT,
  draftToInput,
  FourZeroOneKForm,
  type FourZeroOneKDraft,
} from './FourZeroOneKForm';
import { FourZeroOneKResults } from './FourZeroOneKResults';
import type { FourZeroOneKFieldErrors, FourZeroOneKResult } from './types';
import { validateFourZeroOneK } from './validation';

/** Money fields in the selected currency. USD statutory limit fields stay in USD. */
const MONEY_FIELDS = [
  'balance',
  'annualSalary',
  'salaryCap',
  'employeeFixedAnnual',
  'extraEmployerAnnual',
  'targetBalance',
] as const;

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts balances, salary, and dollar contributions using stored exchange rates. Percents, ages, and USD statutory limits stay as entered.';

export function FourZeroOneKCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [draft, setDraft] = React.useState<FourZeroOneKDraft>(DEFAULT_FOUR_ZERO_ONE_K_DRAFT);
  const [errors, setErrors] = React.useState<FourZeroOneKFieldErrors>({});
  const [result, setResult] = React.useState<FourZeroOneKResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const evaluate = React.useCallback((next: FourZeroOneKDraft) => {
    const parsed = draftToInput(next);
    const validation = validateFourZeroOneK(parsed);
    setErrors(validation.errors);
    setResult(validation.isValid ? calculateFourZeroOneK(parsed) : null);
  }, []);

  React.useEffect(() => {
    evaluate(DEFAULT_FOUR_ZERO_ONE_K_DRAFT);
  }, [evaluate]);

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === draft.currency) return;
    if (!rates.available) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    const converted = convertDraftMoneyFields(
      draft,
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
    const next = { ...draft, ...converted.values, currency } as FourZeroOneKDraft;
    setDraft(next);
    evaluate(next);
  };

  const resetAll = () => {
    setDraft(DEFAULT_FOUR_ZERO_ONE_K_DRAFT);
    setConversionError(null);
    evaluate(DEFAULT_FOUR_ZERO_ONE_K_DRAFT);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;

  const parsedInput = React.useMemo(() => draftToInput(draft), [draft]);
  const summary = result
    ? formatResultSummary(metadata.title, parsedInput, result, pageUrl)
    : '';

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
          <p className="text-xs font-normal text-muted-foreground">Projection from your assumptions</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {headerActions}
          <div className="w-[148px] shrink-0 sm:w-[160px]">
            <label htmlFor="fok-currency" className="sr-only">
              Display currency
            </label>
            <CurrencySelect
              id="fok-currency"
              aria-label="Display currency"
              value={draft.currency}
              onChange={handleCurrencyChange}
            />
          </div>
        </div>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs font-normal leading-relaxed text-muted-foreground">{currencyNote}</p>
        {conversionError ? (
          <p className="text-xs text-rose-600" role="alert">
            {conversionError}
          </p>
        ) : null}
        {ratesStatus.warning && !conversionError ? (
          <p className="text-xs text-amber-700">{ratesStatus.warning}</p>
        ) : null}
        <FourZeroOneKForm
          draft={draft}
          errors={errors}
          onDraftChange={(next) => {
            setConversionError(null);
            setDraft(next);
            evaluate(next);
          }}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={resetAll}
        />
        <FourZeroOneKResults
          result={result}
          currency={draft.currency}
          invalid={Object.keys(errors).length > 0}
        />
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