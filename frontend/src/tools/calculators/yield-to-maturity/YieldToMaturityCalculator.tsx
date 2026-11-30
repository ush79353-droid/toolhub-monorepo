'use client';

import * as React from 'react';
import type { SupportedCurrency } from '@/tools/shared/currency';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { YieldToMaturityForm } from './YieldToMaturityForm';
import { YieldToMaturityResults } from './YieldToMaturityResults';
import {
  createEmptyInput,
  createExampleInput,
  type YieldToMaturityFieldErrors,
  type YieldToMaturityInput,
  type YieldToMaturityResult,
} from './types';
import { validateYieldToMaturityInput } from './validation';

function inputsEqual(
  a: YieldToMaturityInput,
  b: YieldToMaturityInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function YieldToMaturityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createExampleInput();
  const [baseline, setBaseline] = React.useState<YieldToMaturityInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<YieldToMaturityInput>(
    () => initial,
  );
  const [errors, setErrors] = React.useState<YieldToMaturityFieldErrors>({});
  const [result, setResult] = React.useState<YieldToMaturityResult | null>(
    () => validateYieldToMaturityInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: YieldToMaturityInput) => {
    const validation = validateYieldToMaturityInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    apply({ ...input, currency });
  };

  const handleReload = () => {
    const fresh = createExampleInput();
    const validation = validateYieldToMaturityInput(fresh);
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
        'Yield to Maturity Calculator',
        '',
        `Face value: ${result!.formattedFace}`,
        `Bond price: ${result!.formattedPrice}`,
        `Coupon rate: ${result!.formattedCouponRate}`,
        `Frequency: ${result!.couponFrequency}/year`,
        `Years to maturity: ${result!.yearsToMaturity}`,
        `YTM: ${result!.formattedYtm}`,
        `Effective annual yield: ${result!.formattedEay}`,
        '',
        result!.formulaBreakdown,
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
            Bond YTM from price, coupons, and remaining term.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <YieldToMaturityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={() => apply(createExampleInput())}
        />
        <YieldToMaturityResults result={result} />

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
