'use client';

import { Button } from '@/components/ui/button';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import { getCurrencySymbol } from '@/tools/shared/currency';
import {
  SHARED_GUIDANCE,
  TIP_CURRENCY_CODES,
  TIP_PRESETS,
  type SharedTipInput,
  type SharedTipResult,
  type StandardTipInput,
  type StandardTipResult,
  type TipFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';
const h2 = 'text-base font-semibold text-sky-800';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function TipPresetRow({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const n = Number(value);
  return (
    <div className="flex flex-wrap gap-1.5">
      {TIP_PRESETS.map((p) => (
        <button
          key={p}
          type="button"
          className={`h-9 rounded-lg border px-2.5 text-xs font-medium ${
            n === p
              ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
              : 'border-border bg-white text-accent hover:bg-muted/50'
          }`}
          onClick={() => onChange(String(p))}
        >
          {p}%
        </button>
      ))}
    </div>
  );
}

export function StandardTipModule({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: {
  input: StandardTipInput;
  errors: TipFieldErrors;
  result: StandardTipResult | null;
  onChange: (next: StandardTipInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<StandardTipInput>) =>
    onChange({ ...input, ...patch });
  const symbol = getCurrencySymbol(input.currency);

  return (
    <section className="space-y-3">
      <h2 className={h2}>Standard Tip Calculator</h2>
      <div className={panelClass}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[13px] font-medium text-accent">Currency</span>
          <CurrencySelect
            id="tip-std-currency"
            value={input.currency}
            onChange={(currency) => set({ currency })}
            allowedCodes={TIP_CURRENCY_CODES}
            aria-label="Standard tip currency denomination"
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="tip-std-price">
            Price
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground" aria-hidden>
              {symbol}
            </span>
            <input
              id="tip-std-price"
              className={inputClass}
              inputMode="decimal"
              value={input.price}
              onChange={(e) => set({ price: e.target.value })}
            />
          </div>
          <FieldError message={errors.price} />
        </div>

        <div>
          <label className={labelClass} htmlFor="tip-std-pct">
            Tip %
          </label>
          <TipPresetRow
            value={input.tipPercent}
            onChange={(tipPercent) => set({ tipPercent })}
          />
          <div className="mt-2 flex items-center gap-2">
            <input
              id="tip-std-pct"
              className={inputClass}
              inputMode="decimal"
              value={input.tipPercent}
              onChange={(e) => set({ tipPercent: e.target.value })}
              aria-label="Custom tip percent"
            />
            <span className="text-sm text-muted-foreground">%</span>
          </div>
          <FieldError message={errors.tipPercent} />
        </div>

        <FieldError message={errors.form} />
        <div className="flex flex-wrap gap-2">
          <Button type="button" className={btnGreen} onClick={onCalculate}>
            Calculate
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear
          </Button>
        </div>

        {result ? (
          <div
            className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
            aria-live="polite"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Total Including Tip
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {result.totalFormatted}
            </p>
            <dl className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Price</dt>
                <dd className="font-medium text-accent">
                  {result.priceFormatted}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tip %</dt>
                <dd className="font-medium text-accent">{result.tipPercent}%</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tip amount</dt>
                <dd className="font-medium text-accent">
                  {result.tipFormatted}
                </dd>
              </div>
            </dl>
            <pre className="mt-3 whitespace-pre-wrap text-xs text-muted-foreground">
              {result.formulaBreakdown}
            </pre>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function SharedTipModule({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: {
  input: SharedTipInput;
  errors: TipFieldErrors;
  result: SharedTipResult | null;
  onChange: (next: SharedTipInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<SharedTipInput>) =>
    onChange({ ...input, ...patch });
  const symbol = getCurrencySymbol(input.currency);

  return (
    <section className="space-y-3">
      <h2 className={h2}>Shared Bill Tip Calculator</h2>
      <p className="text-xs text-muted-foreground">{SHARED_GUIDANCE}</p>
      <div className={panelClass}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[13px] font-medium text-accent">Currency</span>
          <CurrencySelect
            id="tip-shared-currency"
            value={input.currency}
            onChange={(currency) => set({ currency })}
            allowedCodes={TIP_CURRENCY_CODES}
            aria-label="Shared bill currency denomination"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className={labelClass} htmlFor="tip-sh-price">
              Price
            </label>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground" aria-hidden>
                {symbol}
              </span>
              <input
                id="tip-sh-price"
                className={inputClass}
                inputMode="decimal"
                value={input.price}
                onChange={(e) => set({ price: e.target.value })}
              />
            </div>
            <FieldError message={errors.price} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tip-sh-pct">
              Tip %
            </label>
            <div className="flex items-center gap-2">
              <input
                id="tip-sh-pct"
                className={inputClass}
                inputMode="decimal"
                value={input.tipPercent}
                onChange={(e) => set({ tipPercent: e.target.value })}
              />
              <span className="text-sm text-muted-foreground">%</span>
            </div>
            <FieldError message={errors.tipPercent} />
          </div>
          <div>
            <label className={labelClass} htmlFor="tip-sh-people">
              Number of People
            </label>
            <input
              id="tip-sh-people"
              className={inputClass}
              inputMode="numeric"
              value={input.people}
              onChange={(e) => set({ people: e.target.value })}
            />
            <FieldError message={errors.people} />
          </div>
        </div>

        <TipPresetRow
          value={input.tipPercent}
          onChange={(tipPercent) => set({ tipPercent })}
        />

        <FieldError message={errors.form} />
        <div className="flex flex-wrap gap-2">
          <Button type="button" className={btnGreen} onClick={onCalculate}>
            Calculate
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear
          </Button>
        </div>

        {result ? (
          <div
            className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4"
            aria-live="polite"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Each Person Pays
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {result.totalPerPersonFormatted}
            </p>
            {result.people > 1 &&
            result.lastPersonTotal !== result.totalPerPerson ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Last person:{' '}
                <span className="font-medium text-accent">
                  {result.lastPersonTotalFormatted}
                </span>{' '}
                (rounding so shares sum to {result.totalBillFormatted})
              </p>
            ) : null}
            <dl className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Original bill</dt>
                <dd className="font-medium text-accent">
                  {result.priceFormatted}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tip %</dt>
                <dd className="font-medium text-accent">{result.tipPercent}%</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Total tip</dt>
                <dd className="font-medium text-accent">
                  {result.totalTipFormatted}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Total bill</dt>
                <dd className="font-medium text-accent">
                  {result.totalBillFormatted}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">People</dt>
                <dd className="font-medium text-accent">{result.people}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Bill per person</dt>
                <dd className="font-medium text-accent">
                  {result.billPerPersonFormatted}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Tip per person</dt>
                <dd className="font-medium text-accent">
                  {result.tipPerPersonFormatted}
                </dd>
              </div>
            </dl>
            <pre className="mt-3 whitespace-pre-wrap text-xs text-muted-foreground">
              {result.formulaBreakdown}
            </pre>
          </div>
        ) : null}
      </div>
    </section>
  );
}
