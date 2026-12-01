'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { DueDateForm } from './DueDateForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type DueDateFieldErrors,
  type DueDateInput,
  type DueDateResult,
} from './types';
import { validateDueDateInput } from './validation';

export function DueDateCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DueDateInput>(() => defaults);
  const [input, setInput] = React.useState<DueDateInput>(() => defaults);
  const [errors, setErrors] = React.useState<DueDateFieldErrors>({});
  const [result, setResult] = React.useState<DueDateResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const recompute = (next: DueDateInput) => {
    setInput(next);
    const validation = validateDueDateInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  // Privacy: share public URL only — never LMP/conception dates.
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Educational due-date estimate ready (${result.method === 'lmp' ? 'LMP' : 'conception'} method).`,
        result.disclaimer,
        '',
        `Calculator: ${typeof window !== 'undefined' ? `${window.location.origin}/tools/${metadata.slug}` : '/tools/' + metadata.slug}`,
      ].join('\n')
    : '';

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
            Estimate a pregnancy due date from LMP or conception.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DueDateForm
          input={input}
          errors={errors}
          result={result}
          onChange={recompute}
        />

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
