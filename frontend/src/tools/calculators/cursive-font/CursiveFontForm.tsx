'use client';

import {
  EXAMPLE_PRESETS,
  MAX_INPUT_CHARS,
  type CursiveFontFieldErrors,
  type CursiveFontInput,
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
  input: CursiveFontInput;
  errors: CursiveFontFieldErrors;
  codePointCount: number;
  onChange: (next: CursiveFontInput) => void;
}

export function CursiveFontForm({
  input,
  errors,
  codePointCount,
  onChange,
}: Props) {
  const set = (patch: Partial<CursiveFontInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Converts letters into Unicode script, italic, and decorative characters
        you can copy—not CSS cursive fonts. Coverage varies by style; unsupported
        characters stay as-is.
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
        <label className={labelClass} htmlFor="cursive-text-input">
          Enter your text
        </label>
        <textarea
          id="cursive-text-input"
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
            Empty input shows sample previews only.
          </p>
        )}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="cursive-style-search">
          Search font styles
        </label>
        <input
          id="cursive-style-search"
          type="search"
          className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
          placeholder="Search font styles…"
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
              ['cursive', 'Cursive & Script'],
              ['italic', 'Italic'],
              ['decorative', 'Decorative'],
              ['other', 'Other'],
              ['favorites', 'Favorites'],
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
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Unicode compatibility
        </p>
        <p className={hintClass}>
          These styles use Unicode characters, not downloadable font files.
          Appearance depends on the device, app, and font coverage. Some
          platforms may show boxes, normalize text, or reject decorative
          characters in usernames.
        </p>
      </div>
    </div>
  );
}
