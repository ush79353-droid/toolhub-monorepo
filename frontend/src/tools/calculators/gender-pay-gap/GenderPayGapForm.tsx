'use client';

import * as React from 'react';
import { Check, ChevronDown, Search } from 'lucide-react';
import { COUNTRY_PAY_GAP_DATA, getCountryPayGapData } from './country-data';
import { formatSalaryResult } from './calculation';
import {
  GUIDANCE_NOTE,
  type GenderPayGapFieldErrors,
  type GenderPayGapInput,
  type GenderPayGapResult,
  type GenderSelection,
} from './types';
import { applyCountryChange, applyPayGapEdit } from './validation';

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
                  <span>
                    {c.name}
                    {c.year != null ? (
                      <span className="text-muted-foreground">
                        {' '}
                        · {c.year}
                      </span>
                    ) : null}
                  </span>
                  {c.id === value ? (
                    <Check className="h-4 w-4 text-primary" aria-hidden />
                  ) : null}
                </button>
              </li>
            ))}
            {options.length === 0 ? (
              <li className="px-3 py-2 text-sm text-muted-foreground">
                No countries match
              </li>
            ) : null}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

interface Props {
  input: GenderPayGapInput;
  errors: GenderPayGapFieldErrors;
  result: GenderPayGapResult | null;
  onChange: (next: GenderPayGapInput) => void;
}

export function GenderPayGapForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const country = getCountryPayGapData(input.countryId);
  const currency = country?.currency ?? 'USD';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="gpg-country">
          Country
        </label>
        <CountrySelect
          value={input.countryId}
          onChange={(id) => onChange(applyCountryChange(input, id))}
        />
        {country ? (
          <p className="mt-1 text-[11px] text-muted-foreground">
            {country.gapPercent != null
              ? `OECD gap ${country.gapPercent}% · year ${country.year ?? 'n/a'} · ${country.currency}`
              : 'No verified statistic — enter a pay gap manually.'}
          </p>
        ) : null}
        <FieldError message={errors.countryId} />
      </div>

      <div>
        <label className={labelClass} htmlFor="gpg-gap">
          Pay gap
        </label>
        <div className="relative">
          <input
            id="gpg-gap"
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-10`}
            value={input.payGap}
            onChange={(e) =>
              onChange(applyPayGapEdit(input, e.target.value))
            }
            aria-invalid={Boolean(errors.payGap)}
          />
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
            %
          </span>
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {input.payGapManual
            ? 'Manual override — not the untouched country statistic.'
            : 'Prefilled from the selected country’s OECD series.'}
        </p>
        <FieldError message={errors.payGap} />
      </div>

      <fieldset>
        <legend className={labelClass}>I&apos;m a...</legend>
        <div className="flex flex-wrap gap-4">
          {(['women', 'men'] as const).map((g) => (
            <label
              key={g}
              className="flex items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="gpg-gender"
                className="h-4 w-4 border-border text-primary focus:ring-ring"
                checked={input.gender === g}
                onChange={() =>
                  onChange({ ...input, gender: g as GenderSelection })
                }
              />
              {g === 'women' ? 'Women' : 'Men'}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="gpg-salary">
          My salary ({currency})
        </label>
        <input
          id="gpg-salary"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.salary}
          onChange={(e) => onChange({ ...input, salary: e.target.value })}
          aria-invalid={Boolean(errors.salary)}
        />
        <p className="mt-1 text-[11px] text-muted-foreground">
          Currency label follows the country; the number is not converted.
        </p>
        <FieldError message={errors.salary} />
      </div>

      {result ? (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-accent">
            Salary comparison
          </h3>
          <div className={`${outClass} space-y-1.5`}>
            <p>
              Entered salary:{' '}
              <strong>
                {formatSalaryResult(result.enteredSalary, result.currency)}
              </strong>
            </p>
            <p>
              {result.equivalentLabel}:{' '}
              <strong>
                {formatSalaryResult(
                  result.equivalentSalary,
                  result.currency
                )}
              </strong>
            </p>
            <p>
              Absolute difference:{' '}
              <strong>
                {formatSalaryResult(
                  result.absoluteDifference,
                  result.currency
                )}
              </strong>
            </p>
            <p>
              Pay gap: <strong>{result.payGapPercent}%</strong>
              {result.payGapManual ? ' (manual)' : ''}
            </p>
            <p>
              {result.countryName}
              {result.reportingYear != null
                ? ` · ${result.reportingYear}`
                : ''}{' '}
              · {result.currency}
            </p>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation}
          </p>
        </div>
      ) : null}
    </div>
  );
}
