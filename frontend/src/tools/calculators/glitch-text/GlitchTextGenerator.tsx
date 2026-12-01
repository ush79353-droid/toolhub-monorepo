'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary } from './calculation';
import { GlitchTextForm } from './GlitchTextForm';
import { GlitchTextResults } from './GlitchTextResults';
import {
  createBlankInput,
  createEmptyInput,
  type GlitchTextFieldErrors,
  type GlitchTextInput,
  type GlitchTextResult,
} from './types';
import { evaluateGlitchText } from './validation';

function inputsEqual(a: GlitchTextInput, b: GlitchTextInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function GlitchTextGenerator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateGlitchText(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<GlitchTextFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<GlitchTextResult | null>(
    () => initialEval.result
  );
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [shared, setShared] = React.useState(false);

  const commit = (next: GlitchTextInput) => {
    const evaluation = evaluateGlitchText(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateGlitchText(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setShared(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopiedId(null);
    setShared(false);
  };

  const handleRegenerate = () => {
    commit({ ...input, seed: (input.seed + 1) >>> 0 || 1 });
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const summary = shareable
    ? formatResultSummary(
        result,
        input.text,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug
      )
    : '';

  const handleCopyGlitch = async () => {
    if (!result) return;
    if (await copyTextToClipboard(result.output)) {
      setCopiedId('glitch');
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleCopyOriginal = async () => {
    if (!input.text) return;
    if (await copyTextToClipboard(input.text)) {
      setCopiedId('original');
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section
      aria-label={`${metadata.title} tool panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Glitch Text Generator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Unicode Zalgo · combining marks
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <GlitchTextForm
          input={input}
          errors={errors}
          onChange={commit}
          onRegenerate={handleRegenerate}
        />
        <GlitchTextResults
          result={result}
          originalText={input.text}
          copiedId={copiedId}
          onCopyGlitch={() => void handleCopyGlitch()}
          onCopyOriginal={() => void handleCopyOriginal()}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !input.text}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
