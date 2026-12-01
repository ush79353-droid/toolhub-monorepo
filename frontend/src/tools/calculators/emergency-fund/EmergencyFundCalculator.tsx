'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareEmergencyFundText } from './calculation';
import { EmergencyFundForm } from './EmergencyFundForm';
import {
  createDefaultInput,
  createExampleInput,
  type EmergencyFundFieldErrors,
  type EmergencyFundInput,
  type EmergencyFundResult,
} from './types';
import { validateEmergencyFundInput } from './validation';

export function EmergencyFundCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [input, setInput] = React.useState<EmergencyFundInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<EmergencyFundFieldErrors>({});
  const [result, setResult] = React.useState<EmergencyFundResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const runValidation = (next: EmergencyFundInput) => {
    const validation = validateEmergencyFundInput(next);
    setErrors(
      validation.incomplete
        ? {}
        : validation.errors,
    );
    setResult(validation.isValid ? validation.result : null);
  };

  const handleCalculate = () => {
    const validation = validateEmergencyFundInput(input);
    if (validation.incomplete) {
      setErrors({
        form: 'Enter your average monthly expenses and desired savings period to calculate your emergency fund.',
      });
      setResult(null);
      return;
    }
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleClear = () => {
    setInput({
      ...createDefaultInput(),
      currency: input.currency,
    });
    setErrors({});
    setResult(null);
  };

  const handleReload = () => {
    runValidation(input);
  };

  const handleChange = (next: EmergencyFundInput) => {
    setInput(next);
    const validation = validateEmergencyFundInput(next);
    setErrors(validation.incomplete ? {} : validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const summary = result ? shareEmergencyFundText(result) : '';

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
            Recommended emergency savings from monthly expenses × months
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <EmergencyFundForm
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
            runValidation(next);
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
