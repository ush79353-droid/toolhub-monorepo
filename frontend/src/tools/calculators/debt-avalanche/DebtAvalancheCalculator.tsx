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
import { DebtAvalancheForm } from './DebtAvalancheForm';
import {
  createDefaultInput,
  ensureDebtRows,
  type DebtAvalancheFieldErrors,
  type DebtAvalancheInput,
  type DebtAvalancheResult,
} from './types';
import { validateDebtAvalancheInput } from './validation';

const FX_NOTE =
  'Each debt balance and payment has its own currency. Amounts are converted into the total-debt currency before amortization. Interest rates and payoff periods are never converted.';

function inputsEqual(a: DebtAvalancheInput, b: DebtAvalancheInput): boolean {
  if (a.debtCount !== b.debtCount || a.resultCurrency !== b.resultCurrency) {
    return false;
  }
  const aDebts = ensureDebtRows(a.debts, a.debtCount);
  const bDebts = ensureDebtRows(b.debts, b.debtCount);
  for (let i = 0; i < a.debtCount; i += 1) {
    const x = aDebts[i]!;
    const y = bDebts[i]!;
    if (
      x.balance !== y.balance ||
      x.balanceCurrency !== y.balanceCurrency ||
      x.interestRatePercent !== y.interestRatePercent ||
      x.payment !== y.payment ||
      x.paymentCurrency !== y.paymentCurrency
    ) {
      return false;
    }
  }
  return true;
}

export function DebtAvalancheCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateDebtAvalancheInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<DebtAvalancheInput>(() => defaults);
  const [input, setInput] = React.useState<DebtAvalancheInput>(() => defaults);
  const [errors, setErrors] = React.useState<DebtAvalancheFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<DebtAvalancheResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const dirty = !inputsEqual(input, baseline);

  const apply = (next: DebtAvalancheInput) => {
    const normalized = {
      ...next,
      debts: ensureDebtRows(next.debts, next.debtCount),
    };
    setInput(normalized);
    const validation = validateDebtAvalancheInput(normalized, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateDebtAvalancheInput(fresh, rates);
    setBaseline(fresh);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const symbol = getCurrencySymbol(result?.currency ?? input.resultCurrency);

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Debts: ${input.debtCount}`,
        `Total debt: ${symbol}${result.formattedTotalDebt}`,
        `Interest savings: ${symbol}${result.formattedInterestSavings}`,
        `Months saved: ${result.monthsSaved}`,
        `Current payoff: ${result.baseline.formattedPayoffTerm}; interest ${symbol}${result.baseline.formattedTotalInterest}`,
        `Avalanche payoff: ${result.avalanche.formattedPayoffTerm}; interest ${symbol}${result.avalanche.formattedTotalInterest}`,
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
        <DebtAvalancheForm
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
