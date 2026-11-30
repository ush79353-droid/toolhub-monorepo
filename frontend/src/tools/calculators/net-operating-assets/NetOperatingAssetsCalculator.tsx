'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { NetOperatingAssetsForm } from './NetOperatingAssetsForm';
import { NetOperatingAssetsResults } from './NetOperatingAssetsResults';
import {
  createDefaultInput,
  type NetOperatingAssetsFieldErrors,
  type NetOperatingAssetsInput,
  type NetOperatingAssetsResult,
} from './types';
import { validateNetOperatingAssetsInput } from './validation';

function inputsEqual(
  a: NetOperatingAssetsInput,
  b: NetOperatingAssetsInput
): boolean {
  return (
    a.cash === b.cash &&
    a.accountsReceivable === b.accountsReceivable &&
    a.inventory === b.inventory &&
    a.prepaidExpenses === b.prepaidExpenses &&
    a.fixedAssets === b.fixedAssets &&
    a.accountsPayable === b.accountsPayable &&
    a.accruedOperatingExpenses === b.accruedOperatingExpenses &&
    a.currency === b.currency
  );
}

export function NetOperatingAssetsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<NetOperatingAssetsInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<NetOperatingAssetsInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<NetOperatingAssetsFieldErrors>(
    {}
  );
  const [result, setResult] = React.useState<NetOperatingAssetsResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: NetOperatingAssetsInput) => {
    const validation = validateNetOperatingAssetsInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateNetOperatingAssetsInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = Boolean(result);
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Operating assets: ${symbol}${result!.formattedOperatingAssets}`,
        `Operating liabilities: ${symbol}${result!.formattedOperatingLiabilities}`,
        `NOA: ${symbol}${result!.formattedNetOperatingAssets}`,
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
            NOA = Operating Assets − Operating Liabilities
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NetOperatingAssetsForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <NetOperatingAssetsResults result={result} />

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
