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
  createExampleInput,
  createSideExpenses,
  type RemoteVsOnLocationFieldErrors,
  type RemoteVsOnLocationInput,
  type RemoteVsOnLocationResult,
} from './types';
import { validateRemoteVsOnLocationInput } from './validation';
import { RemoteVsOnLocationForm } from './RemoteVsOnLocationForm';

export function RemoteVsOnLocationWorkersCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<RemoteVsOnLocationInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<RemoteVsOnLocationFieldErrors>({});
  const [result, setResult] = React.useState<RemoteVsOnLocationResult | null>(() => {
    const initial = validateRemoteVsOnLocationInput(createDefaultInput());
    return initial.isValid ? initial.result : null;
  });
  const [shared, setShared] = React.useState(false);

  const apply = (next: RemoteVsOnLocationInput) => {
    const validation = validateRemoteVsOnLocationInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.currency) return;
    apply({ ...input, currency });
  };

  const handleReset = () => {
    const defaults = createDefaultInput();
    setInput(defaults);
    const validation = validateRemoteVsOnLocationInput(defaults);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    setShared(false);
  };

  const handleClear = () => {
    apply({
      ...input,
      periodValue: '6',
      periodUnit: 'years',
      remoteEmployees: '',
      remoteOneTimeAllowance: '',
      remote: createSideExpenses(),
      onLocationEmployees: '',
      officeSpaceType: 'lease',
      onLocationOneTime: '',
      officeLease: '',
      officeLeaseFrequency: 'monthly',
      onLocation: createSideExpenses(),
    });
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
            Remote vs on-location costs · {CURRENCY_DENOMINATION_NOTE}
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <RemoteVsOnLocationForm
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
