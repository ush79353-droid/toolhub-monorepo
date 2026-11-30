'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { CltvForm } from './CltvForm';
import { CltvResults } from './CltvResults';
import {
  createEmptyInput,
  createExampleInput,
  type CltvFieldErrors,
  type CltvInput,
  type CltvResult,
} from './types';
import { validateCltvInput } from './validation';

function inputsEqual(a: CltvInput, b: CltvInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CltvCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<CltvInput>(() => initial);
  const [input, setInput] = React.useState<CltvInput>(() => initial);
  const [errors, setErrors] = React.useState<CltvFieldErrors>({});
  const [result, setResult] = React.useState<CltvResult | null>(() =>
    validateCltvInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: CltvInput) => {
    const validation = validateCltvInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    apply({ ...input, currency });
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validateCltvInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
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
        'CLTV Calculator – Customer Lifetime Value',
        '',
        `APV: ${result!.formattedApv}`,
        `Annual APF: ${result!.formattedApf}`,
        `ACV: ${result!.formattedAcv}/year`,
        `Lifespan: ${result!.formattedLifespan}`,
        `Revenue CLTV: ${result!.formattedRevenueCltv}`,
        result!.grossProfitCLTV != null
          ? `Gross profit CLTV: ${result!.formattedGrossProfitCltv}`
          : '',
        result!.cltvCACRatio != null
          ? `CLTV:CAC: ${result!.formattedRatio}`
          : '',
        result!.discountedCLTV != null
          ? `Discounted CLTV: ${result!.formattedDiscounted}`
          : '',
        '',
        result!.formulaBreakdown,
        '',
        result!.interpretation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter(Boolean)
        .join('\n')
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
            Customer lifetime value from purchase value, frequency, and lifespan.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CltvForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={() => apply(createExampleInput())}
        />
        <CltvResults result={result} />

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
