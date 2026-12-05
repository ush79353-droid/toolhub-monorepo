'use client';

import type { ReactNode } from 'react';
import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { formatMoney } from './calculation';
import {
  BET_TYPE_OPTIONS,
  GUIDANCE_NOTE,
  type BetType,
  type MatchedBettingFieldErrors,
  type MatchedBettingInput,
  type MatchedBettingResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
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

function Section({
  title,
  open,
  onToggle,
  children,
}: {
  title: string;
  open: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className={sectionClass}>
      <button
        type="button"
        className="flex w-full items-center justify-between text-left text-sm font-semibold text-accent"
        onClick={onToggle}
        aria-expanded={open}
      >
        {title}
        <span className="text-xs font-normal text-muted-foreground">
          {open ? 'Hide' : 'Show'}
        </span>
      </button>
      {open ? <div className="mt-3 space-y-3">{children}</div> : null}
    </div>
  );
}

interface Props {
  input: MatchedBettingInput;
  errors: MatchedBettingFieldErrors;
  result: MatchedBettingResult | null;
  onChange: (next: MatchedBettingInput) => void;
}

export function MatchedBettingForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<MatchedBettingInput>) =>
    onChange({ ...input, ...patch });

  const stakeHint =
    input.betType === 'qualifying'
      ? 'Cash stake placed with the bookmaker.'
      : 'Face value of the free bet (not an ordinary cash stake).';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div>
        <label className={labelClass} htmlFor="mb-currency">
          Currency
        </label>
        <CurrencySelect
          id="mb-currency"
          value={input.currency}
          onChange={(currency: SupportedCurrency) => set({ currency })}
        />
      </div>

      <Section
        title="Bet Type"
        open={input.typeOpen}
        onToggle={() => set({ typeOpen: !input.typeOpen })}
      >
        <fieldset className="space-y-3">
          <legend className="sr-only">Bet type</legend>
          {BET_TYPE_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex cursor-pointer gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="mb-bet-type"
                className="mt-0.5 h-4 w-4 border-border text-primary focus:ring-ring"
                checked={input.betType === opt.value}
                onChange={() => set({ betType: opt.value as BetType })}
              />
              <span>
                <span className="font-medium">{opt.label}</span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {opt.description}
                </span>
              </span>
            </label>
          ))}
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="mb-stake">
            Back stake
          </label>
          <input
            id="mb-stake"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.backStake}
            onChange={(e) => set({ backStake: e.target.value })}
            aria-invalid={Boolean(errors.backStake)}
          />
          <p className="mt-1 text-[11px] text-muted-foreground">{stakeHint}</p>
          <FieldError message={errors.backStake} />
        </div>
      </Section>

      <Section
        title="Bookmaker (Back bets)"
        open={input.bookmakerOpen}
        onToggle={() => set({ bookmakerOpen: !input.bookmakerOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="mb-back-odds">
            Back odds
          </label>
          <input
            id="mb-back-odds"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.backOdds}
            onChange={(e) => set({ backOdds: e.target.value })}
            aria-invalid={Boolean(errors.backOdds)}
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Decimal odds greater than 1.00
          </p>
          <FieldError message={errors.backOdds} />
        </div>
      </Section>

      <Section
        title="Exchange (Lay bets)"
        open={input.exchangeOpen}
        onToggle={() => set({ exchangeOpen: !input.exchangeOpen })}
      >
        <div>
          <label className={labelClass} htmlFor="mb-lay-odds">
            Lay odds
          </label>
          <input
            id="mb-lay-odds"
            type="text"
            inputMode="decimal"
            className={inputClass}
            value={input.layOdds}
            onChange={(e) => set({ layOdds: e.target.value })}
            aria-invalid={Boolean(errors.layOdds)}
          />
          <FieldError message={errors.layOdds} />
        </div>
        <div>
          <label className={labelClass} htmlFor="mb-comm">
            Exchange commission
          </label>
          <div className="relative">
            <input
              id="mb-comm"
              type="text"
              inputMode="decimal"
              className={`${inputClass} pr-10`}
              value={input.commissionPercent}
              onChange={(e) => set({ commissionPercent: e.target.value })}
              aria-invalid={Boolean(errors.commissionPercent)}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted-foreground">
              %
            </span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            Applied to net exchange winnings only (default 2%).
          </p>
          <FieldError message={errors.commissionPercent} />
        </div>
      </Section>

      <Section
        title="Results"
        open={input.resultsOpen}
        onToggle={() => set({ resultsOpen: !input.resultsOpen })}
      >
        {result ? (
          <div className="space-y-3">
            <div>
              <p className="text-xs text-muted-foreground">
                {result.primaryLabel}
              </p>
              <p className="text-2xl font-semibold tabular-nums text-accent">
                {formatMoney(result.layStake, result.currency)}
              </p>
            </div>
            <div className={`${outClass} space-y-1.5`}>
              <p>
                Lay liability:{' '}
                <strong>
                  {formatMoney(result.layLiability, result.currency)}
                </strong>
              </p>
              <p>
                {result.valueLabel}:{' '}
                <strong>
                  {formatMoney(result.matchedValue, result.currency)}
                </strong>
              </p>
              {result.conversionPercent != null ? (
                <p>
                  Conversion:{' '}
                  <strong>{result.conversionPercent.toFixed(2)}%</strong>
                </p>
              ) : null}
              <p className="text-xs text-muted-foreground">
                If back wins:{' '}
                {formatMoney(result.outcomeBackWins, result.currency)} · If back
                loses: {formatMoney(result.outcomeBackLoses, result.currency)}
                {result.outcomesBalanced ? ' · balanced' : ' · check inputs'}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter valid stake and odds to see the optimal lay stake.
          </p>
        )}
      </Section>
    </div>
  );
}
