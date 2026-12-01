'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  VariableAnnuityActions,
  VariableAnnuityForm,
} from './VariableAnnuityForm';
import {
  createDefaultInput,
  type VariableAnnuityFieldErrors,
  type VariableAnnuityInput,
  type VariableAnnuityResult,
} from './types';
import { validateVariableAnnuityInput } from './validation';

const FX_NOTE =
  'Starting balance, contribution, and annual income each have their own currency. Amounts are normalized into the starting-balance currency before annuity and tax math. Rates, ages, and durations are never converted.';

function inputsEqual(a: VariableAnnuityInput, b: VariableAnnuityInput): boolean {
  return (Object.keys(a) as (keyof VariableAnnuityInput)[]).every(
    (key) => a[key] === b[key]
  );
}

export function VariableAnnuityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateVariableAnnuityInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<VariableAnnuityInput>(() => defaults);
  const [input, setInput] = React.useState<VariableAnnuityInput>(() => defaults);
  const [errors, setErrors] = React.useState<VariableAnnuityFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<VariableAnnuityResult | null>(
    () => initial.result
  );
  const [copied, setCopied] = React.useState(false);

  const apply = (next: VariableAnnuityInput) => {
    setInput(next);
    const validation = validateVariableAnnuityInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateVariableAnnuityInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const symbol = result ? getCurrencySymbol(result.currency) : '';
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        result.summaryText,
        `Opening balance: ${symbol}${result.formattedOpeningBalance}`,
        `Final balance before tax: ${symbol}${result.formattedFinalBalanceBeforeTax}`,
        `Final balance if taxable: ${symbol}${result.formattedFinalBalanceTaxable}`,
        `Total return: ${symbol}${result.formattedTotalReturn}`,
        `Contributions: ${result.numberOfContributions}`,
        `Annual contribution: ${symbol}${result.formattedAnnualContribution}`,
        `Total contribution: ${symbol}${result.formattedTotalContribution}`,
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <VariableAnnuityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />
        <VariableAnnuityActions
          canShare={Boolean(summary)}
          shareLabel={copied ? 'Copied!' : 'Share result'}
          clearDisabled={!dirty}
          onShare={async () => {
            if (!summary) return;
            if (await copyTextToClipboard(summary)) {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2000);
            }
          }}
          onReload={handleReload}
          onClear={handleReload}
        />

                <CalculatorActionsBar
          toolSlug={typeof metadata !== 'undefined' ? metadata.slug : undefined}
          shareUrl={typeof window !== 'undefined' ? window.location.href : undefined}
          shareTitle={typeof metadata !== 'undefined' ? metadata.title : undefined}
          onReload={handleReload}
          onClear={handleReload}
          clearDisabled={inputsEqual(input, baseline)}
        />
      </div>
    </section>
  );
}
