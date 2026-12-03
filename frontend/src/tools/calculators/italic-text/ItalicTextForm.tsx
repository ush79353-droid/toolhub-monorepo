'use client';

import {
  EXAMPLE_PRESETS,
  MAX_INPUT_CHARS,
  type ItalicTextFieldErrors,
  type ItalicTextInput,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: ItalicTextInput;
  errors: ItalicTextFieldErrors;
  codePointCount: number;
  onChange: (next: ItalicTextInput) => void;
}

export function ItalicTextForm({
  input,
  errors,
  codePointCount,
  onChange,
}: Props) {
  const set = (patch: Partial<ItalicTextInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Converts Latin letters into Unicode mathematical italic and script
        characters you can copy—not CSS <code>font-style: italic</code>.
        Unsupported characters and emojis stay unchanged.
      </p>

      <div className="flex flex-wrap gap-2">
        {EXAMPLE_PRESETS.map((ex) => (
          <button
            key={ex.id}
            type="button"
            className="rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs text-accent hover:bg-muted/20"
            onClick={() => set({ text: ex.text })}
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="italic-text-input">
          Enter your text
        </label>
        <textarea
          id="italic-text-input"
          rows={5}
          className={inputClass}
          placeholder="Type or paste your text here..."
          value={input.text}
          onChange={(e) => set({ text: e.target.value })}
          spellCheck
        />
        {errors.text ? (
          <p className="mt-1 text-xs text-destructive" role="alert">
            {errors.text}
          </p>
        ) : (
          <p className={hintClass}>
            {codePointCount.toLocaleString()} /{' '}
            {MAX_INPUT_CHARS.toLocaleString()} characters (Unicode code points).
            Nothing is silently truncated.
          </p>
        )}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="italic-style-search">
          Search styles
        </label>
        <input
          id="italic-style-search"
          type="search"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
          placeholder="Search italic styles…"
          value={input.search}
          onChange={(e) => set({ search: e.target.value })}
        />
        <div className="mt-3 flex flex-wrap gap-3">
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.favoritesOnly}
              onChange={(e) => set({ favoritesOnly: e.target.checked })}
            />
            Show favorites only
          </label>
          <label className="flex items-center gap-2 text-sm text-accent">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-border"
              checked={input.showDetails}
              onChange={(e) => set({ showDetails: e.target.checked })}
            />
            Show style details
          </label>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Where can I use Unicode italic text?
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
          <li>Social captions and bios where special characters are allowed</li>
          <li>Chat messages and informal notes</li>
          <li>Creative headings in apps that support math alphabets</li>
        </ul>
        <p className={hintClass}>
          Compatibility is not universal. Prefer HTML/Markdown italics for
          accessible documents and websites.
        </p>
      </div>
    </div>
  );
}
