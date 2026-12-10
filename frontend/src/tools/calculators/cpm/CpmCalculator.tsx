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
import type { SupportedCurrency } from '@/tools/shared/currency';
import { formatCpmField, formatResultSummary } from './calculation';
import { CpmForm } from './CpmForm';
import { CpmResults } from './CpmResults';
import {
  createDefaultDraft,
  type CpmCampaignDraft,
  type CpmDraft,
  type CpmField,
} from './types';
import { applySolvedDisplay, validateAndSolveCampaign } from './validation';

const MONEY_FIELDS = ['totalCost', 'cpm'] as const;

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts campaign cost and CPM using stored exchange rates. Impressions stay the same.';

function convertCampaignMoney(
  campaign: CpmCampaignDraft,
  currency: SupportedCurrency,
  rates: Record<string, number>
): CpmCampaignDraft | null {
  const converted = convertDraftMoneyFields(
    campaign,
    MONEY_FIELDS,
    campaign.currency,
    currency,
    rates
  );
  if (!converted.ok) return null;
  return { ...campaign, ...converted.values, currency };
}

export function CpmCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [draft, setDraft] = React.useState<CpmDraft>(() => createDefaultDraft());
  const [primaryErrors, setPrimaryErrors] = React.useState<
    Partial<Record<CpmField | 'form', string>>
  >({});
  const [secondaryErrors, setSecondaryErrors] = React.useState<
    Partial<Record<CpmField | 'form', string>>
  >({});
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const runPrimary = (campaign: CpmCampaignDraft) => {
    const solved = validateAndSolveCampaign(campaign);
    setPrimaryErrors(solved.errors);
    const formatted = applySolvedDisplay(campaign, solved.values, (field, value) =>
      formatCpmField(field, value, campaign.currency)
    );
    setDraft((prev) => ({ ...prev, primary: formatted }));
  };

  const runSecondary = (campaign: CpmCampaignDraft) => {
    const solved = validateAndSolveCampaign(campaign);
    setSecondaryErrors(solved.errors);
    const formatted = applySolvedDisplay(campaign, solved.values, (field, value) =>
      formatCpmField(field, value, campaign.currency)
    );
    setDraft((prev) => ({ ...prev, secondary: formatted }));
  };

  const handlePrimaryChange = (campaign: CpmCampaignDraft) => {
    setConversionError(null);
    runPrimary(campaign);
  };

  const handleSecondaryChange = (campaign: CpmCampaignDraft) => {
    setConversionError(null);
    runSecondary(campaign);
  };

  const handlePrimaryCurrencyChange = (currency: SupportedCurrency) => {
    const campaign = draft.primary;
    if (currency === campaign.currency) return;
    if (!rates.available) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    const next = convertCampaignMoney(campaign, currency, rates.rates);
    if (!next) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    handlePrimaryChange(next);
  };

  const handleSecondaryCurrencyChange = (currency: SupportedCurrency) => {
    const campaign = draft.secondary;
    if (currency === campaign.currency) return;
    if (!rates.available) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    const next = convertCampaignMoney(campaign, currency, rates.rates);
    if (!next) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    handleSecondaryChange(next);
  };

  const resetAll = () => {
    setDraft(createDefaultDraft());
    setPrimaryErrors({});
    setSecondaryErrors({});
    setConversionError(null);
  };

  const primarySolved = validateAndSolveCampaign(draft.primary);
  const secondarySolved = validateAndSolveCampaign(draft.secondary);
  const primaryReady =
    !primarySolved.inconsistent &&
    Object.keys(primaryErrors).length === 0 &&
    Object.keys(draft.primary.manual).length >= 2 &&
    primarySolved.values.totalCost !== undefined &&
    primarySolved.values.cpm !== undefined &&
    primarySolved.values.impressions !== undefined;

  const hasBlockingErrors =
    Object.keys(primaryErrors).length > 0 ||
    (draft.secondOpen && Object.keys(secondaryErrors).length > 0);

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(
    metadata.title,
    {
      primary: draft.primary,
      primarySolved,
      primaryHasFieldErrors: Object.keys(primaryErrors).length > 0,
      secondary: draft.secondary,
      secondarySolved,
      secondOpen: draft.secondOpen,
    },
    pageUrl
  );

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
        <CpmForm
          draft={draft}
          primaryErrors={primaryErrors}
          secondaryErrors={secondaryErrors}
          onPrimaryChange={handlePrimaryChange}
          onSecondaryChange={handleSecondaryChange}
          onPrimaryCurrencyChange={handlePrimaryCurrencyChange}
          onSecondaryCurrencyChange={handleSecondaryCurrencyChange}
          onToggleSecond={() =>
            setDraft((prev) => ({ ...prev, secondOpen: !prev.secondOpen }))
          }
          onReset={resetAll}
        />
        <CpmResults
          ready={primaryReady}
          incomplete={!primaryReady && !hasBlockingErrors}
          invalid={hasBlockingErrors}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          copyText={summary}
          shareText={summary}
          shareTitle={metadata.title}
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