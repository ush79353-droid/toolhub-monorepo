'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary } from './calculation';
import { MorseCodeForm } from './MorseCodeForm';
import {
  isMorseAudioSupported,
  MorsePlayer,
  type MorsePlaybackStatus,
} from './morse-audio';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createEmptyInput,
  type MorseCodeFieldErrors,
  type MorseCodeInput,
  type MorseCodeResult,
} from './types';
import {
  applyMorseEdit,
  clearMorseTranslator,
  evaluateMorseTranslator,
  resetMorseTranslator,
} from './validation';

function inputsEqual(a: MorseCodeInput, b: MorseCodeInput): boolean {
  return (
    a.mode === b.mode &&
    a.text === b.text &&
    a.playbackSpeed === b.playbackSpeed
  );
}

export function MorseCodeTranslator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateMorseTranslator(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MorseCodeFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<MorseCodeResult | null>(
    () => initialEval.result,
  );
  const [incomplete, setIncomplete] = React.useState(
    () => initialEval.incomplete,
  );
  const [audioStatus, setAudioStatus] =
    React.useState<MorsePlaybackStatus>('idle');
  const [audioSupported, setAudioSupported] = React.useState(false);
  const [copied, setCopied] = React.useState<'input' | 'result' | null>(null);
  const playerRef = React.useRef<MorsePlayer | null>(null);

  React.useEffect(() => {
    const supported = isMorseAudioSupported();
    setAudioSupported(supported);
    if (!supported) {
      setAudioStatus('unsupported');
      return;
    }
    const player = new MorsePlayer();
    player.setStatusListener(setAudioStatus);
    playerRef.current = player;
    return () => {
      player.dispose();
      playerRef.current = null;
    };
  }, []);

  const stopAudio = React.useCallback(() => {
    void playerRef.current?.stop();
  }, []);

  const commit = (next: MorseCodeInput) => {
    const evaluation = evaluateMorseTranslator(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setIncomplete(evaluation.incomplete);
    // Stop audio when input/mode changes so sound never lags the text.
    if (
      next.text !== input.text ||
      next.mode !== input.mode ||
      next.playbackSpeed !== input.playbackSpeed
    ) {
      stopAudio();
    }
  };

  const handleEdit = (patch: Partial<MorseCodeInput>) => {
    commit(applyMorseEdit(input, patch));
  };

  const handleReload = () => {
    stopAudio();
    const fresh = resetMorseTranslator();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    stopAudio();
    const blank = clearMorseTranslator('english-to-morse');
    setBaseline(blank);
    commit(blank);
  };

  const handlePlay = () => {
    if (!result?.morseForAudio) return;
    const player = playerRef.current;
    if (!player) return;
    if (player.getStatus() === 'paused') {
      void player.resume();
      return;
    }
    void player.play(result.morseForAudio, input.playbackSpeed);
  };

  const handlePause = () => {
    playerRef.current?.pause();
  };

  const handleCopy = async (kind: 'input' | 'result') => {
    const text =
      kind === 'input' ? input.text : (result?.output ?? '');
    if (!text) return;
    if (await copyTextToClipboard(text)) {
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1500);
    }
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';
  const copyText = result?.output ?? '';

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
            Morse Code Translator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            English ↔ Morse · live audio
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MorseCodeForm
          input={input}
          errors={errors}
          result={result}
          incomplete={incomplete}
          audioStatus={audioStatus}
          audioSupported={audioSupported}
          onEdit={handleEdit}
          onPlay={handlePlay}
          onPause={handlePause}
          onStop={stopAudio}
          onCopyInput={() => void handleCopy('input')}
          onCopyResult={() => void handleCopy('result')}
          onClear={handleClear}
          copied={copied}
        />
        {result && !incomplete ? (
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
