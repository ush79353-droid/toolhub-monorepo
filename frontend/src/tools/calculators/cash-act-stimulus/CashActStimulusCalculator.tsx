'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CashActStimulusForm } from './CashActStimulusForm';
import {
  createDefaultInput,
  type CashActStimulusFieldErrors,
  type CashActStimulusInput,
  type CashActStimulusResult,
} from './types';
import { validateCashActStimulusInput } from './validation';

function inputsEqual(a: CashActStimulusInput, b: CashActStimulusInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

const FILING_LABEL: Record<CashActStimulusInput['filingStatus'], string> = {
  single: 'Single',
  married: 'Married',
  head_of_household: 'Head of household',
};

export function CashActStimulusCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = validateCashActStimulusInput(defaults);
  const [baseline, setBaseline] = React.useState<CashActStimulusInput>(() => defaults);
  const [input, setInput] = React.useState<CashActStimulusInput>(() => defaults);
  const [errors, setErrors] = React.useState<CashActStimulusFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<CashActStimulusResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CashActStimulusInput) => {
    setInput(next);
    const validation = validateCashActStimulusInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateCashActStimulusInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        'Historical / hypothetical CASH Act (H.R.9051, Dec 2020); not a current benefit.',
        `Filed 2019 taxes: ${input.filed2019Taxes === 'yes' ? 'Yes' : 'No'}`,
        `Filing status: ${FILING_LABEL[input.filingStatus]}`,
        `Dependents: ${input.dependents}`,
        `Dependents under 17: ${input.dependentsUnder17 || '(not entered)'}`,
        `2019 AGI: $${input.agi}`,
        `Proposed CASH Act total: $${result.formattedPayment}`,
        result.hasAdditionalComparison
          ? `Additional vs enacted $600 EIP: $${result.formattedAdditional}`
          : null,
        'The CASH Act was not enacted; do not treat this as a claimable payment.',
      ]
        .filter(Boolean)
        .join('\n')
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
            Fixed USD · historical CASH Act proposal (2020)
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CashActStimulusForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
