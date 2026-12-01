'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { shareResultText } from './calculation';
import {
  createDefaultInput,
  createEmptyAdvancedBenefits,
  createEmptyAdvancedCosts,
  createExampleInput,
  type HrSoftwareRoiFieldErrors,
  type HrSoftwareRoiInput,
  type HrSoftwareRoiResult,
} from './types';
import { validateHrSoftwareRoiInput } from './validation';
import { HrSoftwareRoiForm } from './HrSoftwareRoiForm';

export function HrSoftwareRoiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<HrSoftwareRoiInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<HrSoftwareRoiFieldErrors>({});
  const [result, setResult] = React.useState<HrSoftwareRoiResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: HrSoftwareRoiInput) => {
    const validation = validateHrSoftwareRoiInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.currency) return;
    apply({ ...input, currency });
  };

  const handleReset = () => {
    setInput(createDefaultInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput({
      ...input,
      simpleCost: '',
      simpleBenefit: '',
      costs: createEmptyAdvancedCosts(),
      benefits: createEmptyAdvancedBenefits(),
    });
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const summary = result ? shareResultText(result) : '';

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
            HR software ROI · {CURRENCY_DENOMINATION_NOTE}
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HrSoftwareRoiForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
          onLoadExample={() => apply(createExampleInput())}
          onClear={handleClear}
          onReset={handleReset}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleClear}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
