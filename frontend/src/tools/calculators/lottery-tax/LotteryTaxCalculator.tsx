'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { LotteryTaxForm } from './LotteryTaxForm';
import {
  createDefaultDraft,
  type LotteryTaxDraft,
  type LotteryTaxFieldErrors,
  type LotteryTaxResult,
} from './types';
import { validateLotteryTaxInput } from './validation';

function draftsEqual(a: LotteryTaxDraft, b: LotteryTaxDraft): boolean {
  return (
    a.annuityPayout === b.annuityPayout &&
    a.annuityCurrency === b.annuityCurrency &&
    a.lumpSumPercent === b.lumpSumPercent &&
    a.lumpSumCurrency === b.lumpSumCurrency &&
    a.taxMode === b.taxMode &&
    a.taxRateI === b.taxRateI &&
    a.taxRateII === b.taxRateII &&
    a.years === b.years &&
    a.growthPercent === b.growthPercent
  );
}

const FX_NOTE =
  'Annuity and lump-sum currencies are independent. Amounts normalize into the annuity currency for schedule math; percentages and years never convert.';

export function LotteryTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultDraft();
  const initial = validateLotteryTaxInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<LotteryTaxDraft>(() => defaults);
  const [input, setInput] = React.useState<LotteryTaxDraft>(() => defaults);
  const [errors, setErrors] = React.useState<LotteryTaxFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<LotteryTaxResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: LotteryTaxDraft) => {
    setInput(next);
    const validation = validateLotteryTaxInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultDraft();
    const validation = validateLotteryTaxInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const dirty = !draftsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.summaryText,
        `Tax mode: ${result.taxMode}`,
        `Tax I ${result.effectiveTaxRateI}% · Tax II ${result.effectiveTaxRateII}%`,
        currencyNote,
        result.usTaxNote ?? '',
      ]
        .filter(Boolean)
        .join('\n')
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
          <p className="text-xs font-normal text-muted-foreground">
            Lump sum vs annuity · custom or US withholding · Phase 2 FX
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{currencyNote}</p>
        <LotteryTaxForm input={input} errors={errors} result={result} onChange={apply} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
