'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { ProstateVolumeForm } from './ProstateVolumeForm';
import {
  createEmptyInput,
  inputsEqual,
  type ProstateVolumeFieldErrors,
  type ProstateVolumeInput,
  type ProstateVolumeResult,
} from './types';
import { validateProstateVolumeInput } from './validation';

export function ProstateVolumeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<ProstateVolumeInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<ProstateVolumeInput>(() => initial);
  const [errors, setErrors] = React.useState<ProstateVolumeFieldErrors>({});
  const [result, setResult] = React.useState<ProstateVolumeResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: ProstateVolumeInput) => {
    const validation = validateProstateVolumeInput(next);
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

  const summary = [
    metadata.title,
    '',
    'Calculate educational prostate volume on Omega Calculators.',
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
            Ellipsoid and bullet TRUS/MRI volume
          </p>
        </div>
        {headerActions}
      </div>

      <div className="space-y-5 px-5 py-5">
        <ProstateVolumeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="Prostate Volume Calculator | Omega Calculators"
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
