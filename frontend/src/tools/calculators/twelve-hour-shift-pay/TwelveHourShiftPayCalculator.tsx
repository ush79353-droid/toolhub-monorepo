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
import { calculateTwelveHourShiftPay, formatResultSummary } from './calculation';
import {
  DEFAULT_TWELVE_HOUR_SHIFT_PAY_INPUT,
  type TwelveHourShiftPayFieldErrors,
  type TwelveHourShiftPayResult,
} from './types';
import { validateTwelveHourShiftPay } from './validation';
import {
  draftToInput,
  inputToDraft,
  TwelveHourShiftPayForm,
  type TwelveHourShiftPayDraft,
} from './TwelveHourShiftPayForm';
import { TwelveHourShiftPayResults } from './TwelveHourShiftPayResults';

const MONEY_FIELDS = ['hourlyWage', 'overtimeHourlyWage'] as const;

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts wage amounts using stored exchange rates. Hours stay the same.';

export function TwelveHourShiftPayCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [draft, setDraft] = React.useState<TwelveHourShiftPayDraft>(() =>
    inputToDraft(DEFAULT_TWELVE_HOUR_SHIFT_PAY_INPUT)
  );
  const [errors, setErrors] = React.useState<TwelveHourShiftPayFieldErrors>({});
  const [result, setResult] = React.useState<TwelveHourShiftPayResult | null>(() =>
    calculateTwelveHourShiftPay(DEFAULT_TWELVE_HOUR_SHIFT_PAY_INPUT)
  );
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const evaluate = React.useCallback((next: TwelveHourShiftPayDraft) => {
    const parsed = draftToInput(next);
    const validation = validateTwelveHourShiftPay(parsed);
    setErrors(validation.errors);
    setResult(validation.isValid ? calculateTwelveHourShiftPay(parsed) : null);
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
    const next = {
      ...draft,
      ...converted.values,
      currency,
    } as TwelveHourShiftPayDraft;
    setDraft(next);
    evaluate(next);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result
    ? formatResultSummary(metadata.title, draftToInput(draft), result, pageUrl)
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {headerActions}
          <div className="w-[148px] shrink-0 sm:w-[160px]">
            <label htmlFor="shift-pay-currency" className="sr-only">
              Display currency
            </label>
            <CurrencySelect
              id="shift-pay-currency"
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
        <TwelveHourShiftPayForm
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
            const fresh = inputToDraft(DEFAULT_TWELVE_HOUR_SHIFT_PAY_INPUT);
            setDraft(fresh);
            setErrors({});
            setResult(calculateTwelveHourShiftPay(DEFAULT_TWELVE_HOUR_SHIFT_PAY_INPUT));
            setConversionError(null);
          }}
        />
        <TwelveHourShiftPayResults result={result} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          shareUrl={pageUrl}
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