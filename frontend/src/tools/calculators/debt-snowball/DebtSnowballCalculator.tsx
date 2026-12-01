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
import { formatDebtSnowballApr, formatPayoffMonths } from './calculation';
import { DebtSnowballForm } from './DebtSnowballForm';
import {
  createDefaultInput,
  type DebtSnowballFieldErrors,
  type DebtSnowballInput,
  type DebtSnowballResult,
} from './types';
import { validateDebtSnowballInput } from './validation';

const FX_NOTE =
  'Each debt balance, payment, payment increase, total debt, and monthly payment has its own currency. Amounts normalize into debt #1 balance currency before strategy math. Interest rates and payoff durations are never converted.';

export function DebtSnowballCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateDebtSnowballInput(defaults, rates);
  const [input, setInput] = React.useState<DebtSnowballInput>(() => defaults);
  const [errors, setErrors] = React.useState<DebtSnowballFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<DebtSnowballResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: DebtSnowballInput) => {
    setInput(next);
    const validation = validateDebtSnowballInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateDebtSnowballInput(fresh, rates);
    setInput(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const calcSymbol = getCurrencySymbol(result?.calcCurrency ?? 'PKR');
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Total debt: ${getCurrencySymbol(result.totalDebtCurrency)}${result.formattedTotalDebt}`,
        `Current monthly: ${getCurrencySymbol(result.totalPaymentCurrency)}${result.formattedTotalCurrentMonthlyPayment}`,
        `New monthly: ${getCurrencySymbol(result.totalPaymentCurrency)}${result.formattedNewMonthlyPayment}`,
        ...result.rows.map((row) => {
          if (!row.ok) return `${row.label}: unavailable`;
          const apr =
            row.aprPercent === null
              ? '—'
              : `${formatDebtSnowballApr(row.aprPercent)}${row.aprIsWeightedEstimate ? '*' : ''}`;
          const payoff =
            row.payoffMonths === null ? '—' : formatPayoffMonths(row.payoffMonths);
          return `${row.label}: APR ${apr}, payable ${calcSymbol}${row.totalPayable.toFixed(2)}, interest ${calcSymbol}${row.totalInterest.toFixed(2)}, ${payoff}`;
        }),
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
        <DebtSnowballForm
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
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
