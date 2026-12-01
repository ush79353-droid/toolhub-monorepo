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
import { SavingsPlanForm } from './SavingsPlanForm';
import { SavingsPlanResults } from './SavingsPlanResults';
import {
  createDefaultInput,
  type SavingsPlanFieldErrors,
  type SavingsPlanInput,
  type SavingsPlanResult,
} from './types';
import { validateSavingsPlanInput } from './validation';

const FX_NOTE =
  'Deposit, increase, and target each have their own currency. Amounts are normalized into the plan currency before the principal series runs. Period counts never convert. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: SavingsPlanInput, b: SavingsPlanInput): boolean {
  return (
    a.frequency === b.frequency &&
    a.periods === b.periods &&
    a.mode === b.mode &&
    a.depositAmount === b.depositAmount &&
    a.depositCurrency === b.depositCurrency &&
    a.increaseAmount === b.increaseAmount &&
    a.increaseCurrency === b.increaseCurrency &&
    a.targetBalance === b.targetBalance &&
    a.targetCurrency === b.targetCurrency
  );
}

export function SavingsPlanCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SavingsPlanInput>(() => defaults);
  const [input, setInput] = React.useState<SavingsPlanInput>(() => defaults);
  const [errors, setErrors] = React.useState<SavingsPlanFieldErrors>({});
  const [result, setResult] = React.useState<SavingsPlanResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateSavingsPlanInput(defaults, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    // Defaults once on mount with current rate snapshot.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional mount-only seed
  }, []);

  const apply = (next: SavingsPlanInput) => {
    const validation = validateSavingsPlanInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateSavingsPlanInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    setConversionError(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const symbol = getCurrencySymbol(
    result?.currency ??
      (input.mode === 'deposit' ? input.depositCurrency : input.targetCurrency)
  );
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Plan: ${input.frequency}`,
        `Periods: ${result.periods} ${result.periodUnitPlural}`,
        `Starting deposit: ${symbol}${result.formattedStartingDeposit} ${result.currency}`,
        `Final balance: ${symbol}${result.formattedFinalBalance} ${result.currency}`,
        'Principal only; no interest.',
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
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SavingsPlanForm
          input={input}
          errors={errors}
          conversionError={conversionError}
          onConversionError={setConversionError}
          onChange={apply}
        />

        <SavingsPlanResults
          result={result}
          hasErrors={Object.keys(errors).length > 0}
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
