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
import { SavingsWithdrawalForm } from './SavingsWithdrawalForm';
import { SavingsWithdrawalResults } from './SavingsWithdrawalResults';
import {
  createDefaultInput,
  type SavingsWithdrawalFieldErrors,
  type SavingsWithdrawalInput,
  type SavingsWithdrawalResult,
} from './types';
import { validateSavingsWithdrawalInput } from './validation';

const FX_NOTE =
  'Balance and withdrawal amount each have their own currency. The withdrawal is converted into the balance currency before the monthly interest-and-withdrawal simulation. Dates, durations, counts, and the interest rate are never converted.';

function inputsEqual(a: SavingsWithdrawalInput, b: SavingsWithdrawalInput): boolean {
  return (
    a.mode === b.mode &&
    a.balance === b.balance &&
    a.balanceCurrency === b.balanceCurrency &&
    a.firstWithdrawalDate === b.firstWithdrawalDate &&
    a.withdrawalAmount === b.withdrawalAmount &&
    a.withdrawalCurrency === b.withdrawalCurrency &&
    a.annualInterestRatePercent === b.annualInterestRatePercent &&
    a.advancedOpen === b.advancedOpen
  );
}

export function SavingsWithdrawalCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<SavingsWithdrawalInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<SavingsWithdrawalInput>(() => defaults);
  const [errors, setErrors] = React.useState<SavingsWithdrawalFieldErrors>({});
  const [result, setResult] = React.useState<SavingsWithdrawalResult | null>(null);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateSavingsWithdrawalInput(defaults, rates);
    if (validation.isValid && validation.result) {
      setResult(validation.result);
      setErrors({});
    }
    // Initial sample only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const apply = (next: SavingsWithdrawalInput) => {
    const validation = validateSavingsWithdrawalInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateSavingsWithdrawalInput(fresh, rates);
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
  const balanceSymbol = getCurrencySymbol(input.balanceCurrency);
  const withdrawalSymbol = getCurrencySymbol(input.withdrawalCurrency);
  const resultSymbol = getCurrencySymbol(result?.currency ?? input.balanceCurrency);

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Balance: ${balanceSymbol}${input.balance} ${input.balanceCurrency}`,
        `Withdrawal: ${withdrawalSymbol}${input.withdrawalAmount} ${input.withdrawalCurrency}`,
        `Annual interest rate: ${input.annualInterestRatePercent}%`,
        `First withdrawal: ${input.firstWithdrawalDate}`,
        result.timelineSummary,
        result.neverDepletes
          ? 'Balance does not deplete under these assumptions.'
          : [
              `Monthly withdrawal: ${resultSymbol}${result.formattedMonthlyWithdrawal}`,
              `Total withdrawal: ${resultSymbol}${result.formattedTotalWithdrawal}`,
              `Interest earned: ${resultSymbol}${result.formattedInterestEarned}`,
              `# withdrawals: ${result.withdrawalCount}`,
              `Last withdrawal on: ${result.formattedLastWithdrawalDate}`,
            ].join('\n'),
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
        <SavingsWithdrawalForm input={input} errors={errors} onChange={apply} />

        <SavingsWithdrawalResults result={result} />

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
