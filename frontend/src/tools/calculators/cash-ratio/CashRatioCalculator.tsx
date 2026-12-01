'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { CashRatioForm } from './CashRatioForm';
import {
  createDefaultInput,
  type CashRatioFieldErrors,
  type CashRatioInput,
  type CashRatioResult,
} from './types';
import { validateCashRatioInput } from './validation';

const FX_NOTE =
  'Cash and current liabilities each have their own currency. Cash normalizes into the liabilities currency before dividing. Changing a currency converts that amount so the cash ratio stays the same. The dimensionless cash ratio (x) is never converted.';

function inputsEqual(a: CashRatioInput, b: CashRatioInput): boolean {
  return (
    a.cashAndEquivalents === b.cashAndEquivalents &&
    a.cashCurrency === b.cashCurrency &&
    a.currentLiabilities === b.currentLiabilities &&
    a.liabilitiesCurrency === b.liabilitiesCurrency &&
    a.cashBreakdownOpen === b.cashBreakdownOpen
  );
}

export function CashRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateCashRatioInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<CashRatioInput>(() => defaults);
  const [input, setInput] = React.useState<CashRatioInput>(() => defaults);
  const [errors, setErrors] = React.useState<CashRatioFieldErrors>(() => initial.errors);
  const [result, setResult] = React.useState<CashRatioResult | null>(() => initial.result);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CashRatioInput) => {
    setInput(next);
    const validation = validateCashRatioInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCashRatioInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Cash and cash equivalents: ${getCurrencySymbol(input.cashCurrency)}${input.cashAndEquivalents}`,
        `Current liabilities: ${getCurrencySymbol(input.liabilitiesCurrency)}${input.currentLiabilities}`,
        `Cash ratio: ${result.formattedCashRatio}x`,
        result.summaryText,
        currencyNote,
      ].join('\n')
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
            Cash ÷ current liabilities as a multiple (x). Independent FX on money fields.
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{currencyNote}</p>

        <CashRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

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
