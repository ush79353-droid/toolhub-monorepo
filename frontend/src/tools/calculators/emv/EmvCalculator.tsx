'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertDraftMoneyList } from '@/tools/shared/convert-currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { type SupportedCurrency } from '@/tools/shared/currency';
import { EmvForm } from './EmvForm';
import { EmvResults } from './EmvResults';
import { formatResultSummary } from './calculation';
import {
  createDefaultDraft,
  type EmvDraft,
  type EmvFieldErrors,
  type EmvResult,
} from './types';
import { validateEmvDraft } from './validation';

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts risk impact amounts using stored exchange rates. Probabilities unchanged.';

export function EmvCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [draft, setDraft] = React.useState<EmvDraft>(() => createDefaultDraft());
  const [errors, setErrors] = React.useState<EmvFieldErrors>({});
  const [result, setResult] = React.useState<EmvResult | null>(null);
  const [incomplete, setIncomplete] = React.useState(true);
  const [openRisks, setOpenRisks] = React.useState<Record<number, boolean>>({ 0: true });
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const run = (next: EmvDraft) => {
    const validation = validateEmvDraft(next);
    setDraft(next);
    setErrors(validation.errors);
    setIncomplete(validation.incomplete);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleDraftChange = (next: EmvDraft) => {
    setConversionError(null);
    run(next);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === draft.currency) return;
    if (!rates.available) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    const impacts = draft.risks.map((risk) => risk.impact);
    const convertedImpacts = convertDraftMoneyList(
      impacts,
      draft.currency,
      currency,
      rates.rates
    );
    if (!convertedImpacts.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    const risks = draft.risks.map((risk, index) => ({
      ...risk,
      impact: convertedImpacts.values[index] ?? risk.impact,
    }));
    run({ ...draft, risks, currency });
  };

  const resetAll = () => {
    setDraft(createDefaultDraft());
    setErrors({});
    setResult(null);
    setIncomplete(true);
    setOpenRisks({ 0: true });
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
        <EmvForm
          draft={draft}
          errors={errors}
          result={result}
          openRisks={openRisks}
          onDraftChange={handleDraftChange}
          onCurrencyChange={handleCurrencyChange}
          onToggleRisk={(index) =>
            setOpenRisks((prev) => ({
              ...prev,
              [index]: prev[index] === false ? true : false,
            }))
          }
          onSubmit={(event) => {
            event.preventDefault();
            run(draft);
          }}
          onReset={resetAll}
        />
        <EmvResults
          result={result}
          invalid={hasFieldErrors}
          incomplete={incomplete}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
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