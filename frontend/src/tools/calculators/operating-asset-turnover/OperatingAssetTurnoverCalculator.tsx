'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertDraftMoneyFields } from '@/tools/shared/convert-currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { type SupportedCurrency } from '@/tools/shared/currency';
import {
  draftToInput,
  emptyDraft,
  OperatingAssetTurnoverForm,
  type OperatingAssetTurnoverDraft,
} from './OperatingAssetTurnoverForm';
import { OperatingAssetTurnoverResults } from './OperatingAssetTurnoverResults';
import {
  calculateOperatingAssetTurnover,
  formatResultSummary,
} from './calculation';
import type {
  OperatingAssetTurnoverFieldErrors,
  OperatingAssetTurnoverResult,
} from './types';
import { validateOperatingAssetTurnover } from './validation';

const MONEY_FIELDS = [
  'cash',
  'accountsReceivable',
  'inventory',
  'prepaidExpenses',
  'fixedAssets',
  'sales',
] as const;

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts operating asset components and sales using stored exchange rates. Operating asset turnover ratio stays the same.';

export function OperatingAssetTurnoverCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [draft, setDraft] = React.useState<OperatingAssetTurnoverDraft>(() => emptyDraft());
  const [errors, setErrors] = React.useState<OperatingAssetTurnoverFieldErrors>({});
  const [result, setResult] = React.useState<OperatingAssetTurnoverResult | null>(null);
  const [incomplete, setIncomplete] = React.useState(true);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const evaluate = React.useCallback(
    (next: OperatingAssetTurnoverDraft, reportBlanks = false) => {
      const parsed = draftToInput(next);
      const validation = validateOperatingAssetTurnover(parsed, { reportBlanks });
      setDraft(next);
      setErrors(validation.errors);
      setIncomplete(validation.incomplete);
      setResult(validation.isValid ? calculateOperatingAssetTurnover(parsed) : null);
    },
    [],
  );

  const handleDraftChange = (next: OperatingAssetTurnoverDraft) => {
    setConversionError(null);
    evaluate(next);
  };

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
    handleDraftChange({ ...draft, ...converted.values, currency });
  };

  const resetAll = () => {
    setDraft(emptyDraft());
    setErrors({});
    setResult(null);
    setIncomplete(true);
    setConversionError(null);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, result, pageUrl);

  const hasFieldErrors = Object.keys(errors).length > 0;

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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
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
        <OperatingAssetTurnoverForm
          draft={draft}
          errors={errors}
          result={result}
          onDraftChange={handleDraftChange}
          onCurrencyChange={handleCurrencyChange}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft, true);
          }}
          onReset={resetAll}
        />
        <OperatingAssetTurnoverResults
          result={result}
          invalid={hasFieldErrors}
          incomplete={incomplete}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={resetAll}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}