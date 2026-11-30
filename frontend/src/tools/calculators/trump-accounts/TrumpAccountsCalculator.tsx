'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareTrumpAccountsText } from './calculation';
import { TrumpAccountsForm } from './TrumpAccountsForm';
import {
  createBlankInput,
  createDefaultInput,
  hasTrumpAccountsChanges,
  type TrumpAccountsFieldErrors,
  type TrumpAccountsInput,
  type TrumpAccountsResult,
} from './types';
import { validateTrumpAccountsInput } from './validation';

export function TrumpAccountsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<TrumpAccountsInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<TrumpAccountsFieldErrors>({});
  const [result, setResult] = React.useState<TrumpAccountsResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const run = (next: TrumpAccountsInput) => {
    const validation = validateTrumpAccountsInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  React.useEffect(() => {
    run(createDefaultInput());
  }, []);

  const handleCalculate = () => {
    const validation = validateTrumpAccountsInput(input);
    if (validation.incomplete) {
      setErrors({
        form: 'Enter starting age, target age, starting balance, and annual contribution.',
      });
      setResult(null);
      return;
    }
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    if (hasTrumpAccountsChanges(input)) {
      const ok = window.confirm(
        'Clear all inputs and reset the Trump Accounts Calculator?',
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

  const handleChange = (next: TrumpAccountsInput) => {
    setInput(next);
    run(next);
  };

  const summary = result ? shareTrumpAccountsText(result) : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Child account growth with contributions &amp; return scenarios
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TrumpAccountsForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCalculate={handleCalculate}
          onClear={handleClear}
          onReload={handleReload}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
