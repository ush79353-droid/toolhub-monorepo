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
  AdditionalFundsNeededForm,
  draftToInput,
  inputToDraft,
  type AfnDraft,
} from './AdditionalFundsNeededForm';
import { AdditionalFundsNeededResults } from './AdditionalFundsNeededResults';
import { calculateAfn, formatResultSummary } from './calculation';
import { DEFAULT_AFN_INPUT, type AfnFieldErrors, type AfnResult } from './types';
import { validateAfn } from './validation';

const MONEY_FIELDS = ['changeInAssets', 'changeInLiabilities', 'changeInRetainedEarnings'] as const;

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts asset, liability, and retained-earnings changes using stored exchange rates. AFN formula and growth assumptions are unchanged.';

export function AdditionalFundsNeededCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [draft, setDraft] = React.useState<AfnDraft>(() => inputToDraft(DEFAULT_AFN_INPUT));
  const [errors, setErrors] = React.useState<AfnFieldErrors>({});
  const [result, setResult] = React.useState<AfnResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const evaluate = React.useCallback((next: AfnDraft, reportBlanks = false) => {
    const parsed = draftToInput(next);
    const validation = validateAfn(parsed, { reportBlanks });
    setErrors(validation.errors);
    setResult(validation.isValid ? calculateAfn(parsed) : null);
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
    setConversionError(null);
    const next: AfnDraft = {
      ...draft,
      ...converted.values,
      currency,
    };
    setDraft(next);
    evaluate(next);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result ? formatResultSummary(metadata.title, result, pageUrl) : '';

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
          <p className="text-xs font-normal text-muted-foreground">AFN = ΔA − ΔL − ΔRE · {currencyNote}</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">{headerActions}</div>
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
        <AdditionalFundsNeededForm
          draft={draft}
          errors={errors}
          result={result}
          onDraftChange={(next) => {
            setConversionError(null);
            setDraft(next);
            evaluate(next);
          }}
          onCurrencyChange={handleCurrencyChange}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft, true);
          }}
          onReset={() => {
            const fresh = inputToDraft(DEFAULT_AFN_INPUT);
            setDraft(fresh);
            setErrors({});
            setResult(null);
            setConversionError(null);
          }}
        />
        <AdditionalFundsNeededResults
          result={result}
          invalid={Object.keys(errors).length > 0}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}