'use client';

import * as React from 'react';
import type { SelectedPlace } from './types';

const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';

interface Props {
  id: string;
  label: string;
  placeholder: string;
  query: string;
  place: SelectedPlace | null;
  error?: string;
  onQueryChange: (query: string) => void;
  onPlaceChange: (place: SelectedPlace | null) => void;
}

export function LocationAutocomplete({
  id,
  label,
  placeholder,
  query,
  place,
  error,
  onQueryChange,
  onPlaceChange,
}: Props) {
  const [suggestions, setSuggestions] = React.useState<SelectedPlace[]>([]);
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const abortRef = React.useRef<AbortController | null>(null);

  React.useEffect(() => {
    const q = query.trim();
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    if (place && place.label === query) {
      setSuggestions([]);
      return;
    }

    const timer = window.setTimeout(async () => {
      abortRef.current?.abort();
      const ctrl = new AbortController();
      abortRef.current = ctrl;
      setLoading(true);
      try {
        const res = await fetch(
          `/api/mileage/geocode?q=${encodeURIComponent(q)}`,
          { signal: ctrl.signal },
        );
        const data = (await res.json()) as {
          ok?: boolean;
          places?: SelectedPlace[];
        };
        if (!ctrl.signal.aborted && data.ok && Array.isArray(data.places)) {
          setSuggestions(data.places);
          setOpen(true);
        }
      } catch {
        if (!ctrl.signal.aborted) setSuggestions([]);
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 350);

    return () => {
      window.clearTimeout(timer);
      abortRef.current?.abort();
    };
  }, [query, place]);

  return (
    <div className="relative">
      <label className="mb-1.5 block text-[13px] font-medium text-accent" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type="text"
        role="combobox"
        autoComplete="off"
        className={inputClass}
        value={query}
        placeholder={placeholder}
        aria-autocomplete="list"
        aria-expanded={open && suggestions.length > 0}
        aria-controls={`${id}-listbox`}
        aria-haspopup="listbox"
        onChange={(e) => {
          onQueryChange(e.target.value);
          onPlaceChange(null);
        }}
        onFocus={() => {
          if (suggestions.length > 0) setOpen(true);
        }}
        onBlur={() => {
          window.setTimeout(() => setOpen(false), 150);
        }}
      />
      {loading ? (
        <p className="mt-1 text-xs text-muted-foreground">Searching…</p>
      ) : null}
      {error ? (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      {place ? (
        <p className="mt-1 text-xs text-muted-foreground">
          Selected · {place.lat.toFixed(4)}, {place.lon.toFixed(4)}
        </p>
      ) : null}
      {open && suggestions.length > 0 ? (
        <ul
          id={`${id}-listbox`}
          className="absolute z-20 mt-1 max-h-56 w-full overflow-auto rounded-lg border border-border bg-white py-1 shadow-lg"
          role="listbox"
        >
          {suggestions.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                className="w-full px-3 py-2 text-left text-sm text-accent hover:bg-muted/50"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  onQueryChange(s.label);
                  onPlaceChange(s);
                  setSuggestions([]);
                  setOpen(false);
                }}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
