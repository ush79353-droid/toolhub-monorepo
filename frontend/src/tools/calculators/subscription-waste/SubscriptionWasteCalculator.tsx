'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareSubscriptionWasteText } from './calculation';
import { SubscriptionWasteForm } from './SubscriptionWasteForm';
import {
  createBlankInput,
  createDefaultInput,
  createExampleInput,
  hasSubscriptionChanges,
  type SubscriptionWasteFieldErrors,
  type SubscriptionWasteInput,
  type SubscriptionWasteResult,
} from './types';
import { validateSubscriptionWasteInput } from './validation';

export function SubscriptionWasteCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<SubscriptionWasteInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<SubscriptionWasteFieldErrors>({});
  const [result, setResult] = React.useState<SubscriptionWasteResult | null>(
    null,
  );
  const [shared, setShared] = React.useState(false);

  const run = (next: SubscriptionWasteInput) => {
    const validation = validateSubscriptionWasteInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  React.useEffect(() => {
    run(createDefaultInput());
  }, []);

  const handleCalculate = () => {
    const validation = validateSubscriptionWasteInput(input);
    if (validation.incomplete) {
      setErrors({
        form: 'Add at least one subscription with a service name and cost.',
      });
      setResult(null);
      return;
    }
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    if (hasSubscriptionChanges(input)) {
      const ok = window.confirm(
        'Clear all subscriptions and reset the calculator?',
      );
      if (!ok) return;
    }
    setInput(createBlankInput(input.currency));
    setErrors({});
    setResult(null);
  };

  const handleReload = () => {
    const next = { ...createDefaultInput(), currency: input.currency };
    setInput(next);
    run(next);
    setShared(false);
  };

  const handleChange = (next: SubscriptionWasteInput) => {
    setInput(next);
    run(next);
  };

  const summary = result ? shareSubscriptionWasteText(result) : '';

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
 Recurring subscriptions by category; monthly &amp; annual totals
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <SubscriptionWasteForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={handleCalculate}
          onClear={handleClear}
          onReload={handleReload}
          onLoadExample={() => {
            const next = createExampleInput();
            setInput(next);
            run(next);
          }}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
