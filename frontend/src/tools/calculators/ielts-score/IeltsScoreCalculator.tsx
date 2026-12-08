'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { IeltsScoreForm } from './IeltsScoreForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createDefaultInput,
  createEmptyInput,
  type IeltsScoreFieldErrors,
  type IeltsScoreInput,
  type IeltsScoreResult,
} from './types';
import { applyIeltsEdit, evaluateIeltsScore } from './validation';

function inputsEqual(a: IeltsScoreInput, b: IeltsScoreInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function IeltsScoreCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateIeltsScore(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<IeltsScoreFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<IeltsScoreResult | null>(
    () => initialEval.result,
  );
  const [incomplete, setIncomplete] = React.useState(
    () => initialEval.incomplete,
  );
  const [listeningBand, setListeningBand] = React.useState<number | null>(
    () => initialEval.listeningBand,
  );
  const [readingBand, setReadingBand] = React.useState<number | null>(
    () => initialEval.readingBand,
  );
  const [writingBand, setWritingBand] = React.useState<number | null>(
    () => initialEval.writingBand,
  );
  const [speakingBand, setSpeakingBand] = React.useState<number | null>(
    () => initialEval.speakingBand,
  );

  const commit = (next: IeltsScoreInput) => {
    const evaluation = evaluateIeltsScore(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setIncomplete(evaluation.incomplete);
    setListeningBand(evaluation.listeningBand);
    setReadingBand(evaluation.readingBand);
    setWritingBand(evaluation.writingBand);
    setSpeakingBand(evaluation.speakingBand);
  };

  const handleEdit = (patch: Partial<IeltsScoreInput>) => {
    commit(applyIeltsEdit(input, patch));
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = createBlankInput(input.testType);
    setBaseline(blank);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';
  const copyText = result?.summaryText ?? '';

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
            IELTS Score Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Academic &amp; General Training overall band estimate
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <IeltsScoreForm
          input={input}
          errors={errors}
          result={result}
          incomplete={incomplete}
          listeningBand={listeningBand}
          readingBand={readingBand}
          writingBand={writingBand}
          speakingBand={speakingBand}
          onEdit={handleEdit}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={copyText || summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
