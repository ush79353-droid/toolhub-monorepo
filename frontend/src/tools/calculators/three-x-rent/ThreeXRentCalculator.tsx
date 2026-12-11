'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  convertDraftMoneyFields,
  convertDraftMoneyList,
} from '@/tools/shared/convert-currency';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { calculateThreeXRent, formatResultSummary } from './calculation';
import { ThreeXRentForm, draftToInput, inputToDraft, type ThreeXRentDraft } from './ThreeXRentForm';
import { ThreeXRentResults } from './ThreeXRentResults';
import {
  DEFAULT_THREE_X_RENT_INPUT,
  type ThreeXRentFieldErrors,
  type ThreeXRentResult,
} from './types';
import { validateThreeXRent } from './validation';

const MONEY_FIELDS = ['monthlyRent', 'grossMonthlyIncome'] as const;

export function ThreeXRentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [draft, setDraft] = React.useState<ThreeXRentDraft>(() => inputToDraft(DEFAULT_THREE_X_RENT_INPUT));
  const [errors, setErrors] = React.useState<ThreeXRentFieldErrors>({});
  const [result, setResult] = React.useState<ThreeXRentResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const evaluate = React.useCallback((next: ThreeXRentDraft) => {
    const parsed = draftToInput(next);
    const validation = validateThreeXRent(parsed);
    setErrors(validation.errors);
    setResult(validation.isValid ? calculateThreeXRent(parsed) : null);
  }, []);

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
    const incomes = convertDraftMoneyList(
      draft.tenantIncomes,
      draft.currency,
      currency,
      rates.rates
    );
    if (!incomes.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    const next: ThreeXRentDraft = {
      ...draft,
      ...converted.values,
      tenantIncomes: incomes.values,
      currency,
    };
    setDraft(next);
    evaluate(next);
  };

  const parsedInput = draftToInput(draft);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, parsedInput, result, pageUrl);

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
          <p className="text-xs font-normal text-muted-foreground">Gross income before taxes</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {headerActions}
          <div className="w-[148px] shrink-0 sm:w-[160px]">
            <label htmlFor="three-x-currency" className="sr-only">
              Display currency
            </label>
            <CurrencySelect
              id="three-x-currency"
              aria-label="Display currency"
              value={draft.currency}
              onChange={handleCurrencyChange}
            />
          </div>
        </div>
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
        <ThreeXRentForm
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
          onReset={() => {
            const fresh = inputToDraft(DEFAULT_THREE_X_RENT_INPUT);
            setDraft(fresh);
            setErrors({});
            setResult(null);
            setConversionError(null);
          }}
        />
        <ThreeXRentResults result={result} invalid={Object.keys(errors).length > 0} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          shareUrl={
            typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}
