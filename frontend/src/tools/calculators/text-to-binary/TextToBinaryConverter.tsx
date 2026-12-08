'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { DISCLAIMER, MODEL_NOTE, formatResultSummary } from './calculation';
import { TextToBinaryForm } from './TextToBinaryForm';
import {
  createBlankInput,
  createDefaultInput,
  type TextToBinaryFieldErrors,
  type TextToBinaryInput,
  type TextToBinaryResult,
} from './types';
import { evaluateTextToBinary } from './validation';

function inputsEqual(a: TextToBinaryInput, b: TextToBinaryInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function TextToBinaryConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialEval = evaluateTextToBinary(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TextToBinaryFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<TextToBinaryResult | null>(
    () => initialEval.result,
  );

  const commit = (next: TextToBinaryInput) => {
    const evaluation = evaluateTextToBinary(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result && !result.empty
      ? formatResultSummary(input.text, result, pageUrl)
      : metadata.title;
  const copyText = result && !result.empty ? result.binary : summary;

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
          <h2 className="text-[15px] font-semibold text-accent">
            Text to Binary Converter
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            UTF-8 · UTF-16 · Windows-1252 · 8-bit groups
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">
          This tool converts text into binary by encoding characters into bytes,
          then representing each byte with exactly eight binary digits.
        </p>

        <TextToBinaryForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />

        {result && !result.empty ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={copyText}
          onReload={() => {
            const fresh = createDefaultInput();
            setBaseline(fresh);
            commit(fresh);
          }}
          onClear={() => {
            const blank = createBlankInput();
            setBaseline(blank);
            commit(blank);
          }}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
