'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { formatMoney, formatSignedMoney } from './calculation';
import {
  GUIDANCE_NOTE,
  type PokerEvFieldErrors,
  type PokerEvInput,
  type PokerEvResult,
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
  input: PokerEvInput;
  errors: PokerEvFieldErrors;
  result: PokerEvResult | null;
  onChange: (next: PokerEvInput) => void;
}

export function PokerEvForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PokerEvInput>) =>
    onChange({ ...input, ...patch });

  const statusColor =
    result?.status === 'positive'
      ? 'text-emerald-700'
      : result?.status === 'negative'
        ? 'text-destructive'
        : 'text-accent';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <CurrencySelect
          id="pev-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
          showDenominationNote
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="pev-pw">
          Chance to win (Pw)
        </label>
        <div className="relative">
          <input
            id="pev-pw"
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-8`}
            value={input.winChance}
            onChange={(e) => set({ winChance: e.target.value })}
            aria-invalid={Boolean(errors.winChance)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            %
          </span>
        </div>
        <FieldError message={errors.winChance} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pev-vw">
          Profit if you win (Vw)
        </label>
        <input
          id="pev-vw"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.winProfit}
          onChange={(e) => set({ winProfit: e.target.value })}
          aria-invalid={Boolean(errors.winProfit)}
        />
        <FieldError message={errors.winProfit} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pev-pl">
          Chance to lose (Pl)
        </label>
        <div className="relative">
          <input
            id="pev-pl"
            type="text"
            inputMode="decimal"
            className={`${inputClass} pr-8`}
            value={input.loseChance}
            onChange={(e) => set({ loseChance: e.target.value })}
            aria-invalid={Boolean(errors.loseChance)}
          />
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            %
          </span>
        </div>
        <FieldError message={errors.loseChance} />
      </div>

      <div>
        <label className={labelClass} htmlFor="pev-vl">
          Loss if you lose (Vl)
        </label>
        <input
          id="pev-vl"
          type="text"
          inputMode="decimal"
          className={inputClass}
          value={input.loseAmount}
          onChange={(e) => set({ loseAmount: e.target.value })}
          aria-invalid={Boolean(errors.loseAmount)}
        />
        <p className="mt-1 text-[11px] text-muted-foreground">
          Enter the amount lost as a nonnegative number (not a signed negative).
        </p>
        <FieldError message={errors.loseAmount} />
      </div>

      <div>
        <p className={labelClass}>Expected value (EV)</p>
        <div className={`${outClass} space-y-2`}>
          {result ? (
            <>
              <p className={`text-lg font-semibold ${statusColor}`}>
                {formatSignedMoney(result.expectedValue, result.currency)}
              </p>
              <p className="text-sm font-medium text-accent">
                {result.statusLabel}
              </p>
              <p className="text-xs text-muted-foreground">
                Win contribution:{' '}
                {formatMoney(result.winContribution, result.currency)} · Lose
                contribution:{' '}
                {formatMoney(result.loseContribution, result.currency)}
              </p>
              <p className="text-xs tabular-nums text-muted-foreground">
                EV = {formatMoney(result.winContribution, result.currency)} −{' '}
                {formatMoney(result.loseContribution, result.currency)} ={' '}
                {formatSignedMoney(result.expectedValue, result.currency)}
              </p>
              <p className="text-xs text-muted-foreground">
                {result.interpretation}
              </p>
            </>
          ) : (
            <p className="text-muted-foreground">—</p>
          )}
        </div>
      </div>
    </div>
  );
}
