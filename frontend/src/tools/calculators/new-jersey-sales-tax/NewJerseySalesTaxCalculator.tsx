'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { shareResultText } from './calculation';
import { NewJerseySalesTaxForm } from './NewJerseySalesTaxForm';
import { NewJerseySalesTaxResults } from './NewJerseySalesTaxResults';
import {
  createDefaultInput,
  inputsEqual,
  type NewJerseySalesTaxFieldErrors,
  type NewJerseySalesTaxInput,
  type NewJerseySalesTaxResult,
} from './types';
import { validateNewJerseySalesTaxInput } from './validation';

export function NewJerseySalesTaxCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<NewJerseySalesTaxInput>(() => defaults);
  const [input, setInput] = React.useState<NewJerseySalesTaxInput>(() => defaults);
  const [errors, setErrors] = React.useState<NewJerseySalesTaxFieldErrors>({});
  const [result, setResult] = React.useState<NewJerseySalesTaxResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const applyDraft = (next: NewJerseySalesTaxInput) => {
    setInput(next);
    const validation = validateNewJerseySalesTaxInput(next);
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
            New Jersey statewide sales tax · fixed USD
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-muted/15 p-3.5 sm:p-4">
            <NewJerseySalesTaxForm input={input} errors={errors} onChange={applyDraft} />
          </div>
          <NewJerseySalesTaxResults result={result} />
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
