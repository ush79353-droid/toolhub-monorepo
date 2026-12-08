'use client';

import type {
  BooksVsEbooksFieldErrors,
  BooksVsEbooksInput,
  BooksVsEbooksResult,
  EreaderDevice,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: BooksVsEbooksInput;
  errors: BooksVsEbooksFieldErrors;
  result: BooksVsEbooksResult | null;
  onChange: (input: BooksVsEbooksInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        {unit ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Readout({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <div>
      <p className={labelClass}>{label}</p>
      <div className={readClass}>
        <span className="flex-1">{value}</span>
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

export function BooksVsEbooksForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<BooksVsEbooksInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">E-Readers</p>
        <fieldset>
          <legend className={labelClass}>Device type</legend>
          <div className="space-y-2 text-sm text-accent">
            {(
              [
                ['epaper', 'E-paper reader (Kindle, etc.)'],
                ['tablet', 'Tablet (iPad, etc.)'],
                ['phone', 'Smartphone'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="bve-device"
                  checked={input.device === id}
                  onChange={() => set({ device: id as EreaderDevice })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <Num
          id="bve-life"
          label="E-reader lifetime"
          value={input.lifetimeYears}
          unit="years"
          onChange={(lifetimeYears) => set({ lifetimeYears })}
        />
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">Reading habits</p>
        <Num
          id="bve-books"
          label="Number of books I read"
          value={input.booksPerMonth}
          unit="books/month"
          onChange={(booksPerMonth) => set({ booksPerMonth })}
        />
        <Readout
          label="Read over e-reader's lifetime"
          value={result ? String(result.lifetimeBooks) : '—'}
          unit="books"
        />
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.magazines}
            onChange={(e) => set({ magazines: e.target.checked })}
          />
          Magazines
        </label>
        {input.magazines ? (
          <Num
            id="bve-mag"
            label="Magazines I read"
            value={input.magazinesPerMonth}
            unit="/month"
            onChange={(magazinesPerMonth) => set({ magazinesPerMonth })}
          />
        ) : null}
        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            checked={input.newspapers}
            onChange={(e) => set({ newspapers: e.target.checked })}
          />
          Newspapers
        </label>
        {input.newspapers ? (
          <Num
            id="bve-news"
            label="Newspapers I read"
            value={input.newspapersPerMonth}
            unit="/month"
            onChange={(newspapersPerMonth) => set({ newspapersPerMonth })}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          Saving the environment
        </p>
        <Readout
          label="CO₂ emission reduction"
          value={result ? String(result.co2ReductionKg) : '—'}
          unit="kg CO₂"
        />
        <Readout
          label="Planted trees equivalent"
          value={result ? String(result.treesEquivalent) : '—'}
          unit=""
        />
      </div>

      {result ? (
        <p className="text-sm text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? <FieldError message={errors.form} /> : null}
      {result ? (
        <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
      ) : null}
    </div>
  );
}
