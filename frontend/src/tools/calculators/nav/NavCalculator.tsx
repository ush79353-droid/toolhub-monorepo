'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatNavMoney, formatShareCount } from './calculation';
import { NavForm } from './NavForm';
import { NavResults } from './NavResults';
import {
  createDefaultInput,
  createEmptyInput,
  type NavFieldErrors,
  type NavInput,
  type NavResult,
} from './types';
import { validateNavInput } from './validation';

function inputsEqual(a: NavInput, b: NavInput): boolean {
  return (
    a.totalInvestmentValue === b.totalInvestmentValue &&
    a.cashAndCashEquivalents === b.cashAndCashEquivalents &&
    a.accountsReceivable === b.accountsReceivable &&
    a.shortTermLiabilities === b.shortTermLiabilities &&
    a.longTermLiabilities === b.longTermLiabilities &&
    a.outstandingShares === b.outstandingShares &&
    a.currency === b.currency
  );
}

export function NavCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<NavInput>(() => defaults);
  const [input, setInput] = React.useState<NavInput>(() => defaults);
  const [errors, setErrors] = React.useState<NavFieldErrors>({});
  const [result, setResult] = React.useState<NavResult | null>(() =>
    validateNavInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: NavInput) => {
    const validation = validateNavInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateNavInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = result != null;

  const money = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isFinite(n)
      ? `${symbol}${formatNavMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const sharesLabel = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isSafeInteger(n) ? formatShareCount(n) : raw;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Total Investment Value: ${money(input.totalInvestmentValue)}`,
        `Cash and Cash Equivalents: ${money(input.cashAndCashEquivalents)}`,
        `Accounts Receivable: ${money(input.accountsReceivable)}`,
        `Fund Assets: ${result!.formattedFundAssets}`,
        '',
        `Short-Term Liabilities: ${money(input.shortTermLiabilities)}`,
        `Long-Term Liabilities: ${money(input.longTermLiabilities)}`,
        `Fund Liabilities: ${result!.formattedFundLiabilities}`,
        '',
        `Net Asset Value: ${result!.formattedNetAssetValue}`,
        input.outstandingShares.trim()
          ? `Outstanding Shares: ${sharesLabel(input.outstandingShares)}`
          : 'Outstanding Shares;',
        `NAV Per Share: ${result!.formattedNavPerShare ?? '; '}`,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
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
            Fund assets, liabilities, NAV, and NAV per share.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NavForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <NavResults result={result} />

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
