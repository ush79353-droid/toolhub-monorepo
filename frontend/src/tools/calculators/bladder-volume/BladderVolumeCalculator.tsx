'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { BladderVolumeForm } from './BladderVolumeForm';
import {
  createEmptyInput,
  inputsEqual,
  type BladderVolumeFieldErrors,
  type BladderVolumeInput,
  type BladderVolumeResult,
} from './types';
import { validateBladderVolumeInput } from './validation';

export function BladderVolumeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<BladderVolumeInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<BladderVolumeInput>(() => initial);
  const [errors, setErrors] = React.useState<BladderVolumeFieldErrors>({});
  const [result, setResult] = React.useState<BladderVolumeResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: BladderVolumeInput) => {
    const validation = validateBladderVolumeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : '/tools/' + metadata.slug;

  // Medical privacy: share/copy carry only the public page URL.
  const summary = [
    metadata.title,
    '',
    'Calculate educational ultrasound bladder volume on Omega Calculators.',
    pageUrl,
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
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex items-start justify-between gap-3 border-b border-border px-5 py-4">
        <div>
          <h2 className="text-base font-semibold text-accent">
            {metadata.title}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Ultrasound L×W×H×coefficient worksheet
          </p>
        </div>
        {headerActions}
      </div>

      <div className="space-y-5 px-5 py-5">
        <BladderVolumeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Bladder Volume Calculator | Omega Calculators"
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
