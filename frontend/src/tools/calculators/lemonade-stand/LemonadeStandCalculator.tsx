'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { convertDraftMoneyFields } from '@/tools/shared/convert-currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { type SupportedCurrency } from '@/tools/shared/currency';
import { LemonadeStandForm } from './LemonadeStandForm';
import { LemonadeStandResults } from './LemonadeStandResults';
import {
  createDefaultDraft,
  type LemonadeStandDraft,
  type LemonadeStandFieldErrors,
  type LemonadeStandResult,
} from './types';
import { validateLemonadeStandDraft } from './validation';

const MONEY_FIELDS = [
  'targetProfit',
  'costPerCup',
  'cupsTotalOverride',
  'permitCost',
  'ingredientsCost',
  'lemonsCost',
  'sugarCost',
  'waterCost',
  'otherCosts',
  'sellingPrice',
] as const;

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts ingredient costs, selling price, startup costs, and profit using stored exchange rates. Servings and cup size stay the same.';

function summaryText(metadataTitle: string, result: LemonadeStandResult, currencyNote: string): string {
  return [
    `${metadataTitle} | Omega Calculators`,
    `Servings: ${result.servings}`,
    `Cup costs: ${result.cupsDisplay}`,
    `Ingredients: ${result.ingredientsDisplay}`,
    `Permit: ${result.permitCost}`,
    `Other: ${result.otherCosts}`,
    `Total cost: ${result.shareTotalCost}`,
    `Cost per serving: ${result.costPerServingDisplay}`,
    `Selling price: ${result.sellingPrice}`,
    `Total profit: ${result.shareProfit}`,
    result.explanation,
    currencyNote,
  ].join('\n');
}

export function LemonadeStandCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [draft, setDraft] = React.useState<LemonadeStandDraft>(() => createDefaultDraft());
  const [errors, setErrors] = React.useState<LemonadeStandFieldErrors>({});
  const [result, setResult] = React.useState<LemonadeStandResult | null>(null);
  const [incomplete, setIncomplete] = React.useState(true);
  const [sectionOpen, setSectionOpen] = React.useState<Record<string, boolean>>({
    target: true,
    volume: true,
    permit: true,
    ingredients: true,
    other: false,
    profit: true,
  });
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const run = (next: LemonadeStandDraft) => {
    const validation = validateLemonadeStandDraft(next);
    setDraft(next);
    setErrors(validation.errors);
    setIncomplete(validation.incomplete);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleDraftChange = (next: LemonadeStandDraft) => {
    setConversionError(null);
    run(next);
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
    handleDraftChange({
      ...draft,
      ...converted.values,
      currency,
    });
  };

  const resetAll = () => {
    setDraft(createDefaultDraft());
    setErrors({});
    setResult(null);
    setIncomplete(true);
    setSectionOpen({
      target: true,
      volume: true,
      permit: true,
      ingredients: true,
      other: false,
      profit: true,
    });
    setCopied(false);
    setShared(false);
    setConversionError(null);
  };

  const sharePayload = result ? summaryText(metadata.title, result, currencyNote) : '';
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
        <LemonadeStandForm
          draft={draft}
          errors={errors}
          result={result}
          sectionOpen={sectionOpen}
          onDraftChange={handleDraftChange}
          onCurrencyChange={handleCurrencyChange}
          onToggleSection={(key) => {
            setSectionOpen((prev) => {
              const nextOpen = prev[key] === false;
              if (key === 'other') {
                setDraft((d) => ({ ...d, otherOpen: nextOpen }));
              }
              return { ...prev, [key]: nextOpen };
            });
          }}
          onSubmit={(event) => {
            event.preventDefault();
            run(draft);
          }}
          onReset={resetAll}
        />
        <LemonadeStandResults
          result={result}
          invalid={hasFieldErrors}
          incomplete={incomplete}
          copied={copied}
          shared={shared}
          canShare={canShare}
          onCopy={() => {
            if (!result) return;
            void copyTextToClipboard(summaryText(metadata.title, result, currencyNote)).then((ok) => {
              if (!ok) return;
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            });
          }}
          onShare={() => {
            if (!result || typeof navigator.share !== 'function') return;
            void navigator
              .share({
                title: metadata.title,
                text: sharePayload,
                url: typeof window !== 'undefined' ? window.location.href : undefined,
              })
              .then(() => {
                setShared(true);
                window.setTimeout(() => setShared(false), 2000);
              })
              .catch(() => {
                void copyTextToClipboard(
                  `${sharePayload}\n${typeof window !== 'undefined' ? window.location.href : ''}`
                ).then((ok) => {
                  if (!ok) return;
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2000);
                });
              });
          }}
        />
            <CalculatorActionsBar toolSlug={metadata.slug} feedbackStorageKey={`tool-feedback:${metadata.slug}`}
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
