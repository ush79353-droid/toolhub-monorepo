'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { AbiForm } from './AbiForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type AbiInput,
} from './types';
import { validateAbiInput } from './validation';

export function AbiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<AbiInput>(() => initial);
  const [input, setInput] = React.useState<AbiInput>(() => initial);
  const [errors, setErrors] = React.useState(() => validateAbiInput(initial).errors);
  const [result, setResult] = React.useState(() => validateAbiInput(initial).result);
  const [rightOpen, setRightOpen] = React.useState(true);
  const [leftOpen, setLeftOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);

  const apply = (next: AbiInput) => {
    const validation = validateAbiInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateAbiInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setRightOpen(true);
    setLeftOpen(true);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validateAbiInput(empty);
    setInput(empty);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const hasResult = Boolean(result.right || result.left);

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0]
      : '/tools/' + metadata.slug;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    'Educational ankle-brachial index ratio — not a PAD diagnosis.',
    pageUrl,
  ].join('\n');

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
      <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
      {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
    </div>
      <div className="space-y-4 p-4 sm:p-5">
<AbiForm
        input={input}
        errors={errors}
        result={result}
        rightOpen={rightOpen}
        leftOpen={leftOpen}
        onRightOpenChange={setRightOpen}
        onLeftOpenChange={setLeftOpen}
        onChange={apply}
      />
        <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText={metadata.title}
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty && !hasResult}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
      </div>
    </section>
  );
}
