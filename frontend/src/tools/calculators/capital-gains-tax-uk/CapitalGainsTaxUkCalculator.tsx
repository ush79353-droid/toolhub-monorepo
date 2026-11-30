'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { CapitalGainsTaxUkForm } from './CapitalGainsTaxUkForm';
import { CapitalGainsTaxUkResults } from './CapitalGainsTaxUkResults';
import {
  createEmptyInput,
  createExampleInput,
  type CapitalGainsTaxUkFieldErrors,
  type CapitalGainsTaxUkInput,
  type CapitalGainsTaxUkResult,
} from './types';
import { validateCapitalGainsTaxUkInput } from './validation';

function inputsEqual(a: CapitalGainsTaxUkInput, b: CapitalGainsTaxUkInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CapitalGainsTaxUkCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<CapitalGainsTaxUkInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<CapitalGainsTaxUkInput>(
    () => initial,
  );
  const [errors, setErrors] = React.useState<CapitalGainsTaxUkFieldErrors>({});
  const [result, setResult] = React.useState<CapitalGainsTaxUkResult | null>(
    null,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CapitalGainsTaxUkInput) => {
    const validation = validateCapitalGainsTaxUkInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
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

  const summary = shareable
    ? [
        'Capital Gains Tax UK Calculator',
        '',
        `Tax year: ${result!.taxYear}`,
        `Capital gains: £${result!.capitalGains.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
        `Asset type: ${result!.assetType}`,
        `In trust: ${result!.assetsInTrust ? 'Yes' : 'No'}`,
        `Total taxable income: £${result!.formattedTotalAnnualIncome}`,
        `Capital gains tax: £${result!.formattedCapitalGainsTax}`,
        '',
        result!.interpretation,
        result!.disclaimer,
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
            UK CGT estimate · fixed GBP · HMRC band method
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CapitalGainsTaxUkForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={() => apply(createExampleInput())}
        />
        <CapitalGainsTaxUkResults result={result} />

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
