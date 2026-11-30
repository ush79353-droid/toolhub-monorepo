'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { DopplerEchoCardiacOutputForm } from './DopplerEchoCardiacOutputForm';
import {
  createEmptyInput,
  createExampleInput,
  inputsEqual,
  type DopplerEchoCardiacOutputFieldErrors,
  type DopplerEchoCardiacOutputInput,
  type DopplerEchoCardiacOutputResult,
} from './types';
import { validateDopplerEchoCardiacOutputInput } from './validation';

export function DopplerEchoCardiacOutputCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<DopplerEchoCardiacOutputInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<DopplerEchoCardiacOutputInput>(
    () => initial,
  );
  const [errors, setErrors] =
    React.useState<DopplerEchoCardiacOutputFieldErrors>({});
  const [result, setResult] = React.useState<DopplerEchoCardiacOutputResult>(
    () => validateDopplerEchoCardiacOutputInput(initial).result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: DopplerEchoCardiacOutputInput) => {
    const validation = validateDopplerEchoCardiacOutputInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(validateDopplerEchoCardiacOutputInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setErrors({});
    setResult(validateDopplerEchoCardiacOutputInput(fresh).result);
    setCopied(false);
    setShared(false);
  };

  const handleLoadExample = () => {
    const ex = createExampleInput();
    setInput(ex);
    const validation = validateDopplerEchoCardiacOutputInput(ex);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'Doppler Echo Cardiac Output Calculator',
    '',
    'Educational LVOT Doppler stroke volume and cardiac output.',
    'Not medical advice.',
    '',
    pageUrl,
    '',
    'Omega Calculators',
  ].join('\n');

  const handleCopy = async () => {
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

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
            LVOT Doppler stroke volume, output, and index (educational).
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DopplerEchoCardiacOutputForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onLoadExample={handleLoadExample}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Doppler Echo Cardiac Output Calculator on Omega Calculators"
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