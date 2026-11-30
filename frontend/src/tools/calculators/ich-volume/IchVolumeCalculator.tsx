'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { IchVolumeForm } from './IchVolumeForm';
import {
  createEmptyInput,
  inputsEqual,
  type IchVolumeFieldErrors,
  type IchVolumeInput,
  type IchVolumeResult,
} from './types';
import { validateIchVolumeInput } from './validation';

export function IchVolumeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<IchVolumeInput>(() => initial);
  const [input, setInput] = React.useState<IchVolumeInput>(() => initial);
  const [errors, setErrors] = React.useState<IchVolumeFieldErrors>({});
  const [result, setResult] = React.useState<IchVolumeResult | null>(null);
  const [areaOpen, setAreaOpen] = React.useState(true);
  const [resultOpen, setResultOpen] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const apply = (next: IchVolumeInput) => {
    const validation = validateIchVolumeInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
    if (validation.result) setResultOpen(true);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setAreaOpen(true);
    setResultOpen(false);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setResultOpen(false);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = [
    'ICH Volume Calculator',
    '',
    'Educational ABC/2 or ABC/3 intracerebral hemorrhage volume estimate.',
    'Not planimetry — not for treatment decisions.',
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
            Educational ABC/2 ICH volume estimate.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <IchVolumeForm
          input={input}
          errors={errors}
          result={result}
          areaOpen={areaOpen}
          resultOpen={resultOpen}
          onAreaOpenChange={setAreaOpen}
          onResultOpenChange={setResultOpen}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText="ICH Volume Calculator on Omega Calculators"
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
