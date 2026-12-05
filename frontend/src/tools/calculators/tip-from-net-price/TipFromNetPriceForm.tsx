'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  GUIDANCE_NOTE,
  type TipFromNetFieldErrors,
  type TipFromNetInput,
  type TipFromNetResult,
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

interface Props {
  input: TipFromNetInput;
  errors: TipFromNetFieldErrors;
  result: TipFromNetResult | null;
  currencyNote: string;
  onChange: (next: TipFromNetInput) => void;
  onCurrencyChange: (currency: SupportedCurrency) => void;
}

export function TipFromNetPriceForm({
  input,
  errors,
  result,
  currencyNote,
  onChange,
  onCurrencyChange,
}: Props) {
  const set = (patch: Partial<TipFromNetInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <CurrencySelect
          id="tn-currency"
          value={input.currency}
          onChange={onCurrencyChange}
          showDenominationNote={false}
        />
        <p className="mt-1 text-xs text-muted-foreground">{currencyNote}</p>
      </div>

      <div>
        <label className={labelClass} htmlFor="tn-net">
          Net price
        </label>
        <input
          id="tn-net"
          type="text"
          inputMode="decimal"
          className={inputClass}
          placeholder="e.g. 50"
          value={input.netPrice}
          onChange={(e) =>
            set({ netPrice: e.target.value, priceSource: 'net' })
          }
          aria-invalid={Boolean(errors.netPrice)}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          The net price is the price before tax is added.
        </p>
        <FieldError message={errors.netPrice} />
      </div>

      <div>
        <label className={labelClass} htmlFor="tn-tax">
          Tax
        </label>
        <div className="relative">
          <input
            id="tn-tax"
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-8`}
            placeholder="e.g. 20"
            value={input.taxPercent}
            onChange={(e) => set({ taxPercent: e.target.value })}
            aria-invalid={Boolean(errors.taxPercent)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            %
          </span>
        </div>
        <FieldError message={errors.taxPercent} />
      </div>

      <div>
        <label className={labelClass} htmlFor="tn-gross">
          Gross price
        </label>
        <input
          id="tn-gross"
          type="text"
          inputMode="decimal"
          className={inputClass}
          placeholder="e.g. 60"
          value={input.grossPrice}
          onChange={(e) =>
            set({ grossPrice: e.target.value, priceSource: 'gross' })
          }
          aria-invalid={Boolean(errors.grossPrice)}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          The gross price includes the net price and applicable tax.
        </p>
        <FieldError message={errors.grossPrice} />
      </div>

      <div>
        <label className={labelClass} htmlFor="tn-tip">
          Tip
        </label>
        <div className="relative">
          <input
            id="tn-tip"
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-8`}
            placeholder="e.g. 15"
            value={input.tipPercent}
            onChange={(e) => set({ tipPercent: e.target.value })}
            aria-invalid={Boolean(errors.tipPercent)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            %
          </span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Tip percentage is applied to the net (pre-tax) price.
        </p>
        <FieldError message={errors.tipPercent} />
      </div>

      <div>
        <p className={labelClass}>Tip amount</p>
        {result ? (
          <div className={outClass}>
            <p className="text-lg font-semibold tabular-nums text-primary">
              {result.tipFormatted}
            </p>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter net or gross, tax, and tip % to see the tip amount.
            </p>
          </div>
        )}
      </div>

      <div>
        <p className={labelClass}>Total</p>
        {result ? (
          <div className={outClass}>
            <p className="text-lg font-semibold tabular-nums text-primary">
              {result.totalFormatted}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Gross {result.grossFormatted} + tip {result.tipFormatted}
            </p>
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Final total appears when inputs are valid.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
