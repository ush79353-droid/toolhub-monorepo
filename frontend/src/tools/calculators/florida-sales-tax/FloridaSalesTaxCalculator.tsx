'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { FloridaSalesTaxForm } from './FloridaSalesTaxForm';
import { FloridaSalesTaxResults } from './FloridaSalesTaxResults';
import {
  createDefaultInput,
  inputsEqual,
  type FloridaSalesTaxFieldErrors,
  type FloridaSalesTaxInput,
  type FloridaSalesTaxResult,
} from './types';
import { validateFloridaSalesTaxInput } from './validation';

export function FloridaSalesTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FloridaSalesTaxInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<FloridaSalesTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<FloridaSalesTaxFieldErrors>({});
  const [result, setResult] = React.useState<FloridaSalesTaxResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const applyDraft = (next: FloridaSalesTaxInput) => {
    setInput(next);
    const validation = validateFloridaSalesTaxInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result && result.status === 'resolved' ? result.summaryText : '';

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
            Fixed USD · FL DOR DR-15DSS 2026 · Census ZCTA→county
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-muted/15 p-3.5 sm:p-4">
            <FloridaSalesTaxForm
              input={input}
              errors={errors}
              result={result}
              onChange={applyDraft}
            />
          </div>
          <FloridaSalesTaxResults result={result} />
        </div>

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
