'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { NetOperatingWorkingCapitalForm } from './NetOperatingWorkingCapitalForm';
import { NetOperatingWorkingCapitalResults } from './NetOperatingWorkingCapitalResults';
import {
  createDefaultInput,
  type NetOperatingWorkingCapitalFieldErrors,
  type NetOperatingWorkingCapitalInput,
  type NetOperatingWorkingCapitalResult,
} from './types';
import { validateNetOperatingWorkingCapitalInput } from './validation';

function inputsEqual(
  a: NetOperatingWorkingCapitalInput,
  b: NetOperatingWorkingCapitalInput
): boolean {
  return (
    a.cash === b.cash &&
    a.accountsReceivable === b.accountsReceivable &&
    a.inventories === b.inventories &&
    a.accountsPayable === b.accountsPayable &&
    a.accruedExpenses === b.accruedExpenses &&
    a.currency === b.currency
  );
}

export function NetOperatingWorkingCapitalCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] =
    React.useState<NetOperatingWorkingCapitalInput>(() => defaults);
  const [input, setInput] = React.useState<NetOperatingWorkingCapitalInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<NetOperatingWorkingCapitalFieldErrors>({});
  const [result, setResult] =
    React.useState<NetOperatingWorkingCapitalResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: NetOperatingWorkingCapitalInput) => {
    const validation = validateNetOperatingWorkingCapitalInput(next);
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
    const validation = validateNetOperatingWorkingCapitalInput(fresh);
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
        `COA: ${symbol}${result!.formattedCurrentOperatingAssets}`,
        `COL: ${symbol}${result!.formattedCurrentOperatingLiabilities}`,
        `NOWC: ${symbol}${result!.formattedNetOperatingWorkingCapital}`,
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
            NOWC = current operating assets − current operating liabilities.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NetOperatingWorkingCapitalForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <NetOperatingWorkingCapitalResults result={result} />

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
