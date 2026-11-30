'use client';

import {
  EXAMPLE_PRESETS,
  MAX_INPUT_CHARS,
  type BoldTextFieldErrors,
  type BoldTextInput,
  type StyleCategory,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'w-full rounded-lg border border-border bg-white px-3 py-2.5 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const hintClass = 'mt-1 text-xs text-muted-foreground';

interface Props {
  input: BoldTextInput;
  errors: BoldTextFieldErrors;
  codePointCount: number;
  onChange: (next: BoldTextInput) => void;
}

export function BoldTextForm({
  input,
  errors,
  codePointCount,
  onChange,
}: Props) {
  const set = (patch: Partial<BoldTextInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Converts to Unicode mathematical/decorative letters you can copy—not
        HTML/CSS bold. Unsupported characters and emojis are kept as-is.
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
        <label className={labelClass} htmlFor="bold-text-input">
          Enter your text
        </label>
        <textarea
          id="bold-text-input"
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
        <label className={labelClass} htmlFor="bold-style-search">
          Search text styles
        </label>
        <input
          id="bold-style-search"
          type="search"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
          placeholder="Search text styles…"
          value={input.search}
          onChange={(e) => set({ search: e.target.value })}
        />
        <div
          className="mt-3 flex flex-wrap gap-2"
          role="group"
          aria-label="Style category filter"
        >
          {(
            [
              ['all', 'All styles'],
              ['bold', 'Bold'],
              ['italic', 'Italic'],
              ['decorative', 'Decorative'],
              ['other', 'Other'],
            ] as const
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              className={`h-9 rounded-lg border px-3 text-xs font-medium ${
                input.filter === value
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-white text-accent'
              }`}
              onClick={() => set({ filter: value as StyleCategory })}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.favoritesOnly}
            onChange={(e) => set({ favoritesOnly: e.target.checked })}
          />
          Show favorites only
        </label>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Where can I use Unicode bold text?
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-muted-foreground">
          <li>Instagram bios and captions (where supported)</li>
          <li>Facebook posts and messaging apps</li>
          <li>Discord messages and some profile fields</li>
          <li>Informal notes and social usernames that allow special characters</li>
        </ul>
        <p className={hintClass}>
          Rendering, username rules, and screen-reader pronunciation vary. Prefer
          HTML/Markdown bold for semantic emphasis in documents.
        </p>
      </div>
    </div>
  );
}
