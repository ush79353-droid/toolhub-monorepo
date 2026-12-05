'use client';

import { CATEGORY_LABELS, foodsInCategory, searchFoods } from './foods';
import { GlycemicIndexResults } from './GlycemicIndexResults';
import type {
  GiCategoryId,
  GlycemicIndexFieldErrors,
  GlycemicIndexInput,
  GlycemicIndexResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';

const CATEGORIES: GiCategoryId[] = [
  'sweetTreats',
  'dairy',
  'fruits',
  'cereal',
  'vegetables',
  'beverages',
];

interface Props {
  input: GlycemicIndexInput;
  errors: GlycemicIndexFieldErrors;
  results: GlycemicIndexResult[];
  onChange: (input: GlycemicIndexInput) => void;
}

export function GlycemicIndexForm({
  input,
  errors,
  results,
  onChange,
}: Props) {
  const matches = searchFoods(input.search);

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Look up curated GI values (glucose = 100). Low ≤55, mid 56–69, high ≥70.
        List is educational and incomplete.
      </p>

      <div>
        <label className={labelClass} htmlFor="gi-search">
          Search foods
        </label>
        <input
          id="gi-search"
          className={inputClass}
          value={input.search}
          placeholder="e.g. bagel, apple…"
          onChange={(e) => onChange({ ...input, search: e.target.value })}
          autoComplete="off"
        />
        {input.search.trim() ? (
          <ul className="mt-2 max-h-40 space-y-1 overflow-y-auto rounded-lg border border-border bg-white p-2 text-sm">
            {matches.length === 0 ? (
              <li className="px-2 py-1 text-xs text-muted-foreground">
                No curated match.
              </li>
            ) : (
              matches.map((f) => (
                <li key={f.id}>
                  <button
                    type="button"
                    className="w-full rounded-md px-2 py-1.5 text-left hover:bg-muted/50"
                    onClick={() =>
                      onChange({
                        ...input,
                        search: '',
                        selections: {
                          ...input.selections,
                          [f.category]: f.id,
                        },
                      })
                    }
                  >
                    <span className="font-medium text-accent">{f.name}</span>
                    <span className="ml-2 text-xs text-muted-foreground">
                      GI {f.gi} · {CATEGORY_LABELS[f.category]}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        ) : null}
      </div>

      {CATEGORIES.map((cat) => (
        <div key={cat}>
          <label className={labelClass} htmlFor={`gi-${cat}`}>
            {CATEGORY_LABELS[cat]}
          </label>
          <select
            id={`gi-${cat}`}
            className={selectClass}
            value={input.selections[cat]}
            onChange={(e) =>
              onChange({
                ...input,
                selections: {
                  ...input.selections,
                  [cat]: e.target.value,
                },
              })
            }
          >
            <option value="">Select</option>
            {foodsInCategory(cat).map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} (GI {f.gi})
              </option>
            ))}
          </select>
        </div>
      ))}

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}

      <GlycemicIndexResults results={results} />
    </div>
  );
}
