'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { formatEpsMoney, formatShareCount } from './calculation';
import { EpsForm } from './EpsForm';
import { EpsResults } from './EpsResults';
import {
  createDefaultInput,
  createEmptyInput,
  type EpsFieldErrors,
  type EpsInput,
  type EpsResult,
} from './types';
import { validateEpsInput } from './validation';

function inputsEqual(a: EpsInput, b: EpsInput): boolean {
  return (
    a.netIncome === b.netIncome &&
    a.preferredDividends === b.preferredDividends &&
    a.commonShares === b.commonShares &&
    a.currency === b.currency
  );
}

export function EarningsPerShareCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<EpsInput>(() => defaults);
  const [input, setInput] = React.useState<EpsInput>(() => defaults);
  const [errors, setErrors] = React.useState<EpsFieldErrors>({});
  const [result, setResult] = React.useState<EpsResult | null>(() =>
    validateEpsInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: EpsInput) => {
    const validation = validateEpsInput(next);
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
    const validation = validateEpsInput(fresh);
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
      ? `${symbol}${formatEpsMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const sharesLabel = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isFinite(n) ? formatShareCount(n) : raw;
  };

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Net income: ${money(input.netIncome)}`,
        `Preferred dividends: ${money(input.preferredDividends)}`,
        `Common shares: ${sharesLabel(input.commonShares)}`,
        `Earnings per share: ${result!.formattedEps}/share`,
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
            Basic earnings per share (EPS).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EpsForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <EpsResults input={input} result={result} />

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
