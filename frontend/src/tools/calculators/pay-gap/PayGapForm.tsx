'use client';

import * as React from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import {
  COUNTRY_PAY_GAP_DATA,
  getCountryPayGapData,
} from '../gender-pay-gap/country-data';
import { formatMoney } from './calculation';
import {
  GUIDANCE_NOTE,
  PAY_FREQUENCY_OPTIONS,
  type PayFrequency,
  type PayGapFieldErrors,
  type PayGapInput,
  type PayGapResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm text-accent';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function CountrySelect({
  value,
  onChange,
}: {
  value: string;
  onChange: (id: string) => void;
}) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const selected = getCountryPayGapData(value);
  const options = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRY_PAY_GAP_DATA;
    return COUNTRY_PAY_GAP_DATA.filter((c) =>
      c.name.toLowerCase().includes(q)
    );
  }, [query]);

  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className={`${inputClass} flex items-center justify-between text-left`}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{selected?.name ?? 'Select country'}</span>
        <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden />
      </button>
      {open ? (
        <div className="absolute z-20 mt-1 w-full rounded-lg border border-border bg-white shadow-lg">
          <div className="flex items-center gap-2 border-b border-border px-2">
            <Search className="h-4 w-4 text-muted-foreground" aria-hidden />
            <input
              className="h-10 w-full bg-transparent text-sm outline-none"
              placeholder="Search countries"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search countries"
            />
          </div>
          <ul
            role="listbox"
            className="max-h-56 overflow-auto py-1"
            aria-label="Countries"
          >
            {options.map((c) => (
              <li key={c.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={c.id === value}
                  className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted/40"
                  onClick={() => {
                    onChange(c.id);
                    setOpen(false);
                    setQuery('');
                  }}
                >
                  <span>{c.name}</span>
                  {c.id === value ? (
                    <Check className="h-4 w-4 text-primary" aria-hidden />
                  ) : null}
                </button>
              </li>
            ))}
            {options.length === 0 ? (
              <li className="px-3 py-2 text-sm text-muted-foreground">
                No countries match.
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

interface Props {
  input: PayGapInput;
  errors: PayGapFieldErrors;
  result: PayGapResult | null;
  onChange: (next: PayGapInput) => void;
}

export function PayGapForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PayGapInput>) =>
    onChange({ ...input, ...patch });
  const country = getCountryPayGapData(input.countryId);
  const currency = country?.currency ?? 'USD';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="pg-country">
          Country
        </label>
        <CountrySelect
          value={input.countryId}
          onChange={(id) => set({ countryId: id })}
        />
        {country ? (
          <p className="mt-1 text-[11px] text-muted-foreground">
            {country.gapPercent != null
              ? `OECD reference gap ${country.gapPercent}% · year ${country.year ?? 'n/a'} · ${country.currency}`
              : `OECD reference unavailable · ${country.currency}`}
          </p>
        ) : null}
        <FieldError message={errors.countryId} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pg-frequency">
          Pay frequency
        </label>
        <select
          id="pg-frequency"
          className={inputClass}
          value={input.frequency}
          onChange={(e) =>
            set({ frequency: e.target.value as PayFrequency })
          }
          aria-invalid={Boolean(errors.frequency)}
        >
          {PAY_FREQUENCY_OPTIONS.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Use the same period for both earnings fields (no auto conversion).
        </p>
        <FieldError message={errors.frequency} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pg-men">
          Average earnings — men ({currency})
        </label>
        <input
          id="pg-men"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.menEarnings}
          onChange={(e) => set({ menEarnings: e.target.value })}
          aria-invalid={Boolean(errors.menEarnings)}
        />
        <FieldError message={errors.menEarnings} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pg-women">
          Average earnings — women ({currency})
        </label>
        <input
          id="pg-women"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.womenEarnings}
          onChange={(e) => set({ womenEarnings: e.target.value })}
          aria-invalid={Boolean(errors.womenEarnings)}
        />
        <FieldError message={errors.womenEarnings} />
      </div>

      <div>
        <p className={labelClass}>Results</p>
        <div className={`${outClass} space-y-1.5`}>
          {result ? (
            <>
              <p>
                Gender pay gap:{' '}
                <strong>{result.payGapPercent.toFixed(2)}%</strong>
              </p>
              <p>
                Difference (M − W):{' '}
                <strong>
                  {formatMoney(result.absoluteDifference, result.currency)}
                </strong>
              </p>
              <p className="text-xs text-muted-foreground">
                {formatMoney(result.menEarnings, result.currency)} (men) vs{' '}
                {formatMoney(result.womenEarnings, result.currency)} (women) ·{' '}
                {result.frequencyLabel}
              </p>
              <p className="text-xs text-muted-foreground">
                {result.interpretation}
              </p>
              {result.countryReferenceGap != null ? (
                <p className="text-xs text-muted-foreground">
                  OECD country reference: {result.countryReferenceGap}% (
                  {result.countryReferenceYear ?? 'n/a'}) — separate from your
                  entered averages.
                </p>
              ) : null}
            </>
          ) : (
            <p className="text-muted-foreground">—</p>
          )}
        </div>
      </div>
    </div>
  );
}
