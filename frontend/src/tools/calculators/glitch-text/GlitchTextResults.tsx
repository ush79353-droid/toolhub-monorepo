'use client';

import { GLITCH_STYLE_LABELS, type GlitchTextResult } from './types';

interface Props {
  result: GlitchTextResult | null;
  originalText: string;
  copiedId: string | null;
  onCopyGlitch: () => void;
  onCopyOriginal: () => void;
}

export function GlitchTextResults({
  result,
  originalText,
  copiedId,
  onCopyGlitch,
  onCopyOriginal,
}: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Enter text above to generate a glitch / Zalgo Unicode preview.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-accent">Your glitch text</h3>
        <p className="text-xs text-muted-foreground">
          {GLITCH_STYLE_LABELS[result.style]} · intensity {result.intensity} ·{' '}
          {result.directions.above ? 'above ' : ''}
          {result.directions.middle ? 'through ' : ''}
          {result.directions.below ? 'below' : ''}
        </p>
      </div>

      <pre
        className="max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-border bg-muted/30 px-3 py-3 text-base leading-loose text-accent"
        tabIndex={0}
        aria-label="Generated glitch text preview"
      >
        {result.output}
      </pre>

      {result.truncatedByOutputLimit ? (
        <p className="text-xs text-destructive" role="alert">
          Output hit the safety code-point limit and stopped early. Lower
          intensity or shorten the input.
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
        <span>
          Input graphemes: {result.inputGraphemes.toLocaleString()}
        </span>
        <span aria-hidden>·</span>
        <span>
          Output code points: {result.outputCodePoints.toLocaleString()}
        </span>
        <span aria-hidden>·</span>
        <span>Marks added: {result.marksAdded.toLocaleString()}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="h-10 rounded-lg border border-accent bg-accent px-4 text-sm font-medium text-white hover:opacity-90"
          onClick={onCopyGlitch}
        >
          {copiedId === 'glitch' ? 'Copied!' : 'Copy glitch text'}
        </button>
        <button
          type="button"
          className="h-10 rounded-lg border border-border bg-white px-4 text-sm font-medium text-accent hover:bg-muted/20"
          onClick={onCopyOriginal}
          disabled={!originalText}
        >
          {copiedId === 'original' ? 'Copied!' : 'Copy original text'}
        </button>
      </div>

      <div className="rounded-lg border border-border bg-white px-3 py-2">
        <p className="text-xs font-medium text-accent">Original (accessible)</p>
        <p className="mt-1 whitespace-pre-wrap break-words text-sm text-muted-foreground">
          {originalText}
        </p>
      </div>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
    </div>
  );
}
