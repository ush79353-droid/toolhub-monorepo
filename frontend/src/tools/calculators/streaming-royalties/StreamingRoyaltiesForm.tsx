'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { PLATFORM_OPTIONS } from './platforms';
import {
  GUIDANCE_NOTE,
  TIME_UNIT_OPTIONS,
  type StreamingRoyaltiesFieldErrors,
  type StreamingRoyaltiesInput,
  type StreamingRoyaltiesResult,
  type StreamingPlatformId,
  type TimeUnit,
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
  input: StreamingRoyaltiesInput;
  errors: StreamingRoyaltiesFieldErrors;
  result: StreamingRoyaltiesResult | null;
  currencyNote: string;
  onChange: (next: StreamingRoyaltiesInput) => void;
  onCurrencyChange: (currency: SupportedCurrency) => void;
}

export function StreamingRoyaltiesForm({
  input,
  errors,
  result,
  currencyNote,
  onChange,
  onCurrencyChange,
}: Props) {
  const set = (patch: Partial<StreamingRoyaltiesInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="sr-platform">
          Streaming service
        </label>
        <select
          id="sr-platform"
          className={inputClass}
          value={input.platform}
          onChange={(e) =>
            set({ platform: e.target.value as StreamingPlatformId })
          }
        >
          {PLATFORM_OPTIONS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        <FieldError message={errors.platform} />
      </div>

      <div>
        <label className={labelClass} htmlFor="sr-time">
          Listening time
        </label>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_8rem]">
          <input
            id="sr-time"
            type="text"
            inputMode="decimal"
            className={inputClass}
            placeholder="e.g. 10"
            value={input.listeningTime}
            onChange={(e) => set({ listeningTime: e.target.value })}
            aria-invalid={Boolean(errors.listeningTime)}
          />
          <select
            className={inputClass}
            value={input.timeUnit}
            aria-label="Time unit"
            onChange={(e) =>
              set({ timeUnit: e.target.value as TimeUnit })
            }
          >
            {TIME_UNIT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Total listening in one month (days = ×24 hours).
        </p>
        <FieldError message={errors.listeningTime ?? errors.timeUnit} />
      </div>

      <div>
        <CurrencySelect
          id="sr-currency"
          value={input.currency}
          onChange={onCurrencyChange}
          showDenominationNote={false}
        />
        <p className="mt-1 text-xs text-muted-foreground">{currencyNote}</p>
        <FieldError message={errors.currency} />
      </div>

      <div>
        <p className={labelClass}>Royalties</p>
        {result ? (
          <div className="space-y-2">
            <div className={outClass}>
              <p className="text-xs text-muted-foreground">Estimated / month</p>
              <p className="mt-0.5 text-lg font-semibold tabular-nums text-primary">
                {result.royaltiesFormatted}
                <span className="ml-1 text-sm font-medium text-muted-foreground">
                  / month
                </span>
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              ≈ {result.estimatedStreams.toFixed(1)} streams · $
              {result.usdPerStream.toFixed(4)}/stream (USD assumption) ·{' '}
              {result.platformLabel}
            </p>
            {result.fxNote ? (
              <p className="text-xs text-amber-800">{result.fxNote}</p>
            ) : null}
          </div>
        ) : (
          <div className={outClass}>
            <p className="text-sm text-muted-foreground">
              Enter listening time to estimate royalties.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
