'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { NatoPhoneticForm } from './NatoPhoneticForm';
import { NatoPhoneticResults } from './NatoPhoneticResults';
import {
  createBlankInput,
  createEmptyInput,
  type NatoPhoneticFieldErrors,
  type NatoPhoneticInput,
  type NatoPhoneticResult,
} from './types';
import { evaluateNatoPhonetic } from './validation';

function inputsEqual(a: NatoPhoneticInput, b: NatoPhoneticInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function NatoPhoneticTranslator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateNatoPhonetic(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<NatoPhoneticFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<NatoPhoneticResult | null>(
    () => initialEval.result
  );
  const [speaking, setSpeaking] = React.useState(false);
  const [canSpeak, setCanSpeak] = React.useState(false);

  React.useEffect(() => {
    setCanSpeak(
      typeof window !== 'undefined' &&
        typeof window.speechSynthesis !== 'undefined'
    );
  }, []);

  const commit = (next: NatoPhoneticInput) => {
    const evaluation = evaluateNatoPhonetic(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateNatoPhonetic(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    stopSpeech();
  };

  const handleClear = () => {
    const blank = createBlankInput();
    blank.direction = input.direction;
    blank.digitStyle = input.digitStyle;
    blank.wordSeparator = input.wordSeparator;
    blank.punctuationMode = input.punctuationMode;
    blank.unknownTokenMode = input.unknownTokenMode;
    blank.outputCase = input.outputCase;
    blank.advancedOpen = input.advancedOpen;
    setInput(blank);
    setErrors({});
    setResult(evaluateNatoPhonetic(blank).result);
    stopSpeech();
  };

  const handleSwap = () => {
    if (!result?.output || !result.success) return;
    const next: NatoPhoneticInput = {
      ...input,
      direction:
        input.direction === 'text-to-nato' ? 'nato-to-text' : 'text-to-nato',
      text: result.output,
    };
    commit(next);
  };

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  };

  const handleSpeak = () => {
    if (!canSpeak || !result?.output) return;
    if (speaking) {
      stopSpeech();
      return;
    }
    const utter = new SpeechSynthesisUtterance(result.output);
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null
      ? formatResultSummary(
          result,
          input.direction,
          input.text,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`
        )
      : '';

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
            NATO Phonetic Alphabet Translator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Text ↔ NATO · letters &amp; digits
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <NatoPhoneticForm
          input={input}
          errors={errors}
          codePointCount={[...input.text].length}
          onChange={commit}
          onSwap={handleSwap}
        />
        <NatoPhoneticResults
          result={result}
          chartSearch={input.chartSearch}
          onChartSearch={(chartSearch) => commit({ ...input, chartSearch })}
          speaking={speaking}
          onSpeak={handleSpeak}
          canSpeak={canSpeak}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={result?.output || summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !input.text}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
