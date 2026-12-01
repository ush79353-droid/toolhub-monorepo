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
import { moneyAmountToInputString, parseMoneyInput } from '@/tools/shared/money-value';
import { formatBreakEvenDate } from './calculation';
import { MortgageRefinanceForm } from './MortgageRefinanceForm';
import {
  createDefaultInput,
  type MortgageRefinanceFieldErrors,
  type MortgageRefinanceInput,
  type MortgageRefinanceResult,
} from './types';
import { validateMortgageRefinanceInput } from './validation';

const FX_NOTE =
  'Original amount, refinancing costs, and cash in/out each have their own currency. Math runs in the original-amount currency after Phase 2 FX conversion. Interest rates, points, dates, and loan terms are never converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: MortgageRefinanceInput, b: MortgageRefinanceInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function MortgageRefinanceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MortgageRefinanceInput>(() => defaults);
  const [input, setInput] = React.useState<MortgageRefinanceInput>(() => defaults);
  const [errors, setErrors] = React.useState<MortgageRefinanceFieldErrors>({});
  const [result, setResult] = React.useState<MortgageRefinanceResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const apply = React.useCallback(
    (next: MortgageRefinanceInput) => {
      const validation = validateMortgageRefinanceInput(next, rates);
      setConversionError(null);
      setInput(next);
      setErrors(validation.errors);
      setResult(validation.isValid ? validation.result : null);
    },
    [rates]
  );

  const inputRef = React.useRef(input);
  inputRef.current = input;

  React.useEffect(() => {
    const validation = validateMortgageRefinanceInput(inputRef.current, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  }, [rates]);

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
    to: SupportedCurrency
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

  const handleOriginalCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.originalAmountCurrency) return;
    const converted = convertFieldAmount(
      input.originalAmount,
      input.originalAmountCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, originalAmountCurrency: next, originalAmount: converted.text });
  };

  const handleCostsCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.closingCostsCurrency) return;
    const converted = convertFieldAmount(input.closingCosts, input.closingCostsCurrency, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, closingCostsCurrency: next, closingCosts: converted.text });
  };

  const handleCashCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.cashInOutCurrency) return;
    const converted = convertFieldAmount(input.cashInOut, input.cashInOutCurrency, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, cashInOutCurrency: next, cashInOut: converted.text });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    setShared(false);
    apply(fresh);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const symbol = getCurrencySymbol(result?.currency ?? input.originalAmountCurrency);
  const breakEven =
    result?.breakEvenMonths === null
      ? 'does not break even'
      : result
        ? `${result.breakEvenMonths} months${
            result.breakEvenDateIso
              ? ` (${formatBreakEvenDate(result.breakEvenDateIso) ?? result.breakEvenDateIso})`
              : ''
          }`
        : '';
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Original: ${getCurrencySymbol(input.originalAmountCurrency)}${input.originalAmount} ${input.originalAmountCurrency}`,
        `Current rate: ${input.currentInterestRatePercent}% · new rate: ${input.newInterestRatePercent}%`,
        `Remaining principal: ${symbol}${result.formattedCurrentPrincipal}`,
        `New principal: ${symbol}${result.formattedNewPrincipal}`,
        `Current payment: ${symbol}${result.formattedCurrentPayment}`,
        `New payment: ${symbol}${result.formattedNewPayment}`,
        `Refinancing cost: ${symbol}${result.formattedRefinancingCost}`,
        `Break-even: ${breakEven}`,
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
        <MortgageRefinanceForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onOriginalCurrencyChange={handleOriginalCurrencyChange}
          onCostsCurrencyChange={handleCostsCurrencyChange}
          onCashCurrencyChange={handleCashCurrencyChange}
          conversionError={conversionError}
          ratesWarning={ratesStatus.warning}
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
