'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareMegaMillionsText } from './calculation';
import { MegaMillionsPayoutForm } from './MegaMillionsPayoutForm';
import {
  createBlankInput,
  createDefaultInput,
  type MegaMillionsPayoutFieldErrors,
  type MegaMillionsPayoutInput,
  type MegaMillionsPayoutResult,
} from './types';
import { validateMegaMillionsPayoutInput } from './validation';

export function MegaMillionsPayoutCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<MegaMillionsPayoutInput>(() =>
    createDefaultInput(),
  );
  const [errors, setErrors] = React.useState<MegaMillionsPayoutFieldErrors>(
    {},
  );
  const [result, setResult] =
    React.useState<MegaMillionsPayoutResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const run = (next: MegaMillionsPayoutInput) => {
    const validation = validateMegaMillionsPayoutInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  React.useEffect(() => {
    run(createDefaultInput());
  }, []);

  const handleCalculate = () => {
    const validation = validateMegaMillionsPayoutInput(input);
    if (validation.incomplete) {
      setErrors({
        form: 'Enter jackpot, annuity rate, filing status, state, and lump-sum percentage to estimate payouts.',
      });
      setResult(null);
      return;
    }
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    setInput(createBlankInput());
    setErrors({});
    setResult(null);
  };

  const handleReload = () => {
    const next = createDefaultInput();
    setInput(next);
    run(next);
  };

  const summary = result ? shareMegaMillionsText(result) : '';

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
            Lump-sum vs 30-year graduated annuity with tax estimates
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MegaMillionsPayoutForm
          input={input}
          errors={errors}
          result={result}
          onChange={(next) => {
            setInput(next);
            run(next);
          }}
          onCalculate={handleCalculate}
          onClear={handleClear}
          onReload={handleReload}
          onLoadExample={handleReload}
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
