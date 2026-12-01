'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
  isCurrencyRateUsable,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import { RdForm } from './RdForm';
import { RdResults } from './RdResults';
import {
  createDefaultInput,
  createExampleInput,
  type RdFieldErrors,
  type RdInput,
  type RdResult,
} from './types';
import { validateRdInput } from './validation';

const FX_NOTE =
  'Monthly deposit, total deposits, total interest, and maturity each have their own currency. RD math runs in the monthly-deposit currency; results convert for display. Term and % never convert.';

function inputsEqual(a: RdInput, b: RdInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function RdCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RdInput>(() => defaults);
  const [input, setInput] = React.useState<RdInput>(() => defaults);
  const [errors, setErrors] = React.useState<RdFieldErrors>({});
  const [result, setResult] = React.useState<RdResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null,
  );

  React.useEffect(() => {
    const validation = validateRdInput(input, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- rates-driven resync
  }, [rates]);

  const apply = (next: RdInput) => {
    const validation = validateRdInput(next, rates);
    setConversionError(null);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const canConvertPair = (from: SupportedCurrency, to: SupportedCurrency) => {
    if (from === to) return true;
    return (
      rates.available &&
      isCurrencyRateUsable(rates.rates, from) &&
      isCurrencyRateUsable(rates.rates, to)
    );
  };

  const convertFieldAmount = (
    raw: string,
    from: SupportedCurrency,
    to: SupportedCurrency,
  ): { ok: true; text: string } | { ok: false } => {
    if (from === to) return { ok: true, text: raw };
    const amount = parseMoneyInput(raw);
    if (!Number.isFinite(amount)) return { ok: true, text: raw };
    if (!canConvertPair(from, to)) return { ok: false };
    const converted = convertCurrency({
      amount,
      from,
      to,
      rates: rates.rates,
    });
    if (!converted.ok) return { ok: false };
    return { ok: true, text: moneyAmountToInputString(converted.amount) };
  };

  const handleDepositCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.monthlyDepositCurrency) return;
    const converted = convertFieldAmount(
      input.monthlyDeposit,
      input.monthlyDepositCurrency,
      next,
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      monthlyDepositCurrency: next,
      monthlyDeposit: converted.text,
    });
  };

  const handleResultCurrencyChange = (
    field:
      | 'totalDepositsCurrency'
      | 'totalInterestCurrency'
      | 'maturityCurrency',
    next: SupportedCurrency,
  ) => {
    if (next === input[field]) return;
    if (!canConvertPair(input.monthlyDepositCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [field]: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setConversionError(null);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createDefaultInput();
    setInput(empty);
    setErrors({});
    setResult(null);
    setConversionError(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Monthly deposit: ${getCurrencySymbol(input.monthlyDepositCurrency)}${input.monthlyDeposit} ${input.monthlyDepositCurrency}`,
        `Term: ${input.term} ${input.termUnit} · Rate: ${input.annualRatePercent}%`,
        `Total deposits: ${result.formattedTotalDeposits} ${result.totalDepositsCurrency}`,
        `Total interest: ${result.formattedTotalInterest} ${result.totalInterestCurrency}`,
        `Maturity: ${result.formattedMaturity} ${result.maturityCurrency}`,
        result.compoundingNote,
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
            Recurring deposit maturity with quarterly compounding.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RdForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onDepositCurrencyChange={handleDepositCurrencyChange}
          onTotalDepositsCurrencyChange={(c) =>
            handleResultCurrencyChange('totalDepositsCurrency', c)
          }
          onTotalInterestCurrencyChange={(c) =>
            handleResultCurrencyChange('totalInterestCurrency', c)
          }
          onMaturityCurrencyChange={(c) =>
            handleResultCurrencyChange('maturityCurrency', c)
          }
          onLoadExample={() => apply(createExampleInput())}
          conversionError={conversionError}
          ratesWarning={
            ratesStatus.available && ratesStatus.isStale
              ? 'Stored FX rates are older than 48 hours; still using them.'
              : !ratesStatus.available
                ? CURRENCY_CONVERSION_UNAVAILABLE_NOTE
                : null
          }
        />
        <RdResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
