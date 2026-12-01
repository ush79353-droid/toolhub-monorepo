'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { WeddingBudgetForm } from './WeddingBudgetForm';
import {
  createDefaultInput,
  inputsEqual,
  type WeddingBudgetFieldErrors,
  type WeddingBudgetInput,
  type WeddingBudgetResult,
} from './types';
import { validateWeddingBudgetInput } from './validation';

const FX_NOTE =
  'Each money field has its own currency. Expenses and custom lines normalize into the planned-budget currency before totals. Changing a currency converts that amount when rates are available. Guest count is never FX-converted.';

export function WeddingBudgetCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateWeddingBudgetInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<WeddingBudgetInput>(() => defaults);
  const [input, setInput] = React.useState<WeddingBudgetInput>(() => defaults);
  const [errors, setErrors] = React.useState<WeddingBudgetFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<WeddingBudgetResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: WeddingBudgetInput) => {
    setInput(next);
    const validation = validateWeddingBudgetInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateWeddingBudgetInput(fresh, rates);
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
        `Guests: ${input.guestCount}`,
        `Planned budget: ${input.plannedBudget.amount} ${input.plannedBudget.currency}`,
        `Total wedding cost: ${result.formattedTotalWeddingCost}`,
        `Cost per guest: ${result.formattedCostPerGuest}`,
        `Budget balance: ${result.formattedBudgetBalance}`,
        result.statusMessage,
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
            Wedding expense planner · independent FX on money fields · guests never convert
          </p>
        </div>
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{currencyNote}</p>

        <WeddingBudgetForm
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
