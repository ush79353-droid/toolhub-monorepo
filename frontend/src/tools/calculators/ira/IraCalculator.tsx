'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { convertCurrency } from '@/tools/shared/convert-currency';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { IraForm } from './IraForm';
import { IraResults } from './IraResults';
import { syncPeerContribution } from './calculation';
import {
  createEmptyInput,
  createExampleInput,
  type IraFieldErrors,
  type IraInput,
  type IraResult,
} from './types';
import { validateIraInput } from './validation';

function inputsEqual(a: IraInput, b: IraInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function IraCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<IraInput>(() => initial);
  const [input, setInput] = React.useState<IraInput>(() => initial);
  const [errors, setErrors] = React.useState<IraFieldErrors>({});
  const [result, setResult] = React.useState<IraResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  React.useEffect(() => {
    const validation = validateIraInput(input, rates);
    setErrors(validation.errors);
    setResult(validation.result);
  }, [rates, input]);

  const apply = (next: IraInput) => {
    let patched = next;
    if (
      next.lastEditedContribution !== input.lastEditedContribution ||
      next.traditionalContribution !== input.traditionalContribution ||
      next.rothContribution !== input.rothContribution ||
      next.taxBracketContributionPercent !==
        input.taxBracketContributionPercent
    ) {
      const sync = syncPeerContribution(next);
      patched = { ...next, ...sync };
    }
    setInput(patched);
  };

  const convertFieldCurrency = (
    amountRaw: string,
    from: SupportedCurrency,
    to: SupportedCurrency,
  ): string => {
    if (from === to) return amountRaw;
    const parsed = parseMoneyInput(amountRaw);
    if (!Number.isFinite(parsed) || !rates.available) return amountRaw;
    const converted = convertCurrency({
      amount: parsed,
      from,
      to,
      rates: rates.rates,
    });
    if (!converted.ok) return amountRaw;
    return moneyAmountToInputString(converted.amount);
  };

  const handleCurrencyChange = (next: IraInput) => {
    const patched = { ...next };
    if (
      next.traditionalContributionCurrency !==
      input.traditionalContributionCurrency
    ) {
      patched.traditionalContribution = convertFieldCurrency(
        input.traditionalContribution,
        input.traditionalContributionCurrency,
        next.traditionalContributionCurrency,
      );
    }
    if (next.rothContributionCurrency !== input.rothContributionCurrency) {
      patched.rothContribution = convertFieldCurrency(
        input.rothContribution,
        input.rothContributionCurrency,
        next.rothContributionCurrency,
      );
    }
    apply(patched);
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    setInput(fresh);
    setBaseline(fresh);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const ratesStale = ratesStatus.available && ratesStatus.isStale;

  const summary = shareable
    ? [
        'IRA Calculator',
        '',
        `Traditional balance: ${result!.formattedTraditionalBalance}`,
        `Traditional gross withdrawal: ${result!.formattedTraditionalGrossWithdrawal}`,
        `Estimated annual tax: ${result!.formattedTraditionalAnnualTax}`,
        `Traditional take-home: ${result!.formattedTraditionalTakeHome}`,
        `Roth balance: ${result!.formattedRothBalance}`,
        `Roth take-home: ${result!.formattedRothTakeHome}`,
        '',
        result!.interpretation,
        result!.explanation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ].join('\n')
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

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
            Traditional/SEP/SIMPLE vs Roth IRA growth and withdrawals.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <IraForm
          input={input}
          errors={errors}
          result={result}
          ratesStale={ratesStale}
          onChange={handleCurrencyChange}
          onLoadExample={() => apply(createExampleInput())}
        />
        <IraResults result={result} />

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
