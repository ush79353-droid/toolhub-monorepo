'use client';

import { copyTextToClipboard } from '@/tools/shared/clipboard';
import {
  EXAMPLE_PRESETS,
  MAX_INPUT_CHARS,
  type TextCaseMode,
  type UnderlineFieldErrors,
  type UnderlineTextInput,
} from './types';
import { countWords, segmentGraphemes } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';
const btnClass =
  'rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20';

interface Props {
  input: UnderlineTextInput;
  errors: UnderlineFieldErrors;
  onChange: (next: UnderlineTextInput) => void;
}

export function UnderlineTextForm({ input, errors, onChange }: Props) {
  const set = (patch: Partial<UnderlineTextInput>) =>
    onChange({ ...input, ...patch });

  const graphemes = segmentGraphemes(input.text).length;
  const words = countWords(input.text);
  const codePoints = [...input.text].length;

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      set({ text });
    } catch {
      // Permission denied — user can paste manually
    }
  };

  const handleCopyOriginal = async () => {
    if (!input.text) return;
    await copyTextToClipboard(input.text);
  };

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Adds Unicode combining underline marks to each grapheme so you can copy
        and paste decorated text—not CSS <code>text-decoration: underline</code>.
        Rendering varies by font and app.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className={btnClass}
            onClick={() => set({ text: ex.text })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="underline-text-input">
          Enter your text
        </label>
        <textarea
          id="underline-text-input"
          rows={5}
          className={inputClass}
          placeholder="Type or paste your text here..."
          value={input.text}
          onChange={(e) => set({ text: e.target.value })}
          spellCheck
          dir="auto"
        />
        {errors.text ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.text}
          </p>
        ) : (
          <p className={hintClass}>
            {codePoints.toLocaleString()} code points · {graphemes.toLocaleString()}{' '}
            graphemes · {words.toLocaleString()} word
            {words === 1 ? '' : 's'} · max{' '}
            {MAX_INPUT_CHARS.toLocaleString()} (nothing is silently truncated)
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            className={btnClass}
            onClick={() => void handlePaste()}
          >
            Paste text
          </button>
          <button
            type="button"
            className={btnClass}
            disabled={!input.text}
            onClick={() => void handleCopyOriginal()}
          >
            Copy original
          </button>
          <button
            type="button"
            className={btnClass}
            disabled={!input.text}
            onClick={() => set({ text: '' })}
          >
            Clear text
          </button>
        </div>
      </div>

      <div className={sectionClass}>
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
          onClick={() => set({ advancedOpen: !input.advancedOpen })}
          aria-expanded={input.advancedOpen}
        >
          Advanced options
          <span className="text-xs font-normal text-muted-foreground">
            {input.advancedOpen ? 'Hide' : 'Show'}
          </span>
        </button>
        {input.advancedOpen ? (
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="underline-case">
                Text case (preview only — original stays unchanged)
              </label>
              <select
                id="underline-case"
                className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
                value={input.caseMode}
                onChange={(e) =>
                  set({ caseMode: e.target.value as TextCaseMode })
                }
              >
                <option value="original">Original case</option>
                <option value="upper">UPPERCASE</option>
                <option value="lower">lowercase</option>
                <option value="title">Title Case</option>
              </select>
            </div>
            <label className="flex items-center gap-2 text-sm text-accent">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-border"
                checked={input.underlineSpacesOverride}
                onChange={(e) =>
                  set({ underlineSpacesOverride: e.target.checked })
                }
              />
              Also underline spaces in double / wavy / dotted styles
            </label>
            <p className={hintClass}>
              Continuous always underlines spaces; separated never does.
            </p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
