'use client';

import { CurrencySelect } from '@/tools/shared/CurrencySelect';
import {
  CURRENCY_DENOMINATION_NOTE,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatMoney, roundN } from './calculation';
import type {
  ProductOptionFields,
  ProductOptionResult,
  PricePerRoundFieldErrors,
  PricePerRoundInput,
  PricePerRoundResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const cardClass =
  'space-y-3 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function OptionCard({
  title,
  prefix,
  value,
  errors,
  pricePerRound,
  onChange,
}: {
  title: string;
  prefix: 'optionA' | 'optionB';
  value: ProductOptionFields;
  errors: PricePerRoundFieldErrors;
  pricePerRound: number | null;
  onChange: (next: ProductOptionFields) => void;
}) {
  const set = (patch: Partial<ProductOptionFields>) =>
    onChange({ ...value, ...patch });

  return (
    <div className={cardClass}>
      <h3 className="text-[15px] font-semibold text-accent">{title}</h3>

      <div>
        <label className={labelClass} htmlFor={`${prefix}-rounds`}>
          Number of rounds
        </label>
        <div
          className={`relative flex h-11 min-w-0 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
            errors[`${prefix}.rounds`] ? 'border-rose-400' : ''
          }`}
        >
          <input
            id={`${prefix}-rounds`}
            type="number"
            step="any"
            min={0}
            className={inputClass}
            value={value.rounds}
            placeholder="e.g. 50"
            onChange={(e) => set({ rounds: e.target.value })}
            aria-invalid={Boolean(errors[`${prefix}.rounds`])}
          />
        </div>
        <FieldError message={errors[`${prefix}.rounds`]} />
      </div>

      <div>
        <label className={labelClass} htmlFor={`${prefix}-cost`}>
          Cost
        </label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <div
            className={`relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring ${
              errors[`${prefix}.cost`] ? 'border-rose-400' : ''
            }`}
          >
            <input
              id={`${prefix}-cost`}
              type="number"
              step="any"
              min={0}
              className={inputClass}
              value={value.cost}
              placeholder="e.g. 100"
              onChange={(e) => set({ cost: e.target.value })}
              aria-invalid={Boolean(errors[`${prefix}.cost`])}
            />
          </div>
          <div className="sm:w-40">
            <CurrencySelect
              id={`${prefix}-currency`}
              value={value.currency}
              onChange={(currency: SupportedCurrency) => set({ currency })}
              aria-label={`${title} currency`}
              showDenominationNote={false}
            />
          </div>
        </div>
        <FieldError message={errors[`${prefix}.cost`]} />
      </div>

      <div
        className="rounded-xl border border-border bg-muted/20 px-3 py-3"
        aria-live="polite"
      >
        <p className="text-[12px] font-medium uppercase tracking-wide text-muted-foreground">
          Price per round
        </p>
        {pricePerRound != null ? (
          <p className="mt-1 text-lg font-semibold tabular-nums text-primary">
            {formatMoney(pricePerRound, value.currency)}
            <span className="ml-1 text-sm font-medium text-muted-foreground">
              /round
            </span>
          </p>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">
            Enter rounds and cost to see the rate.
          </p>
        )}
      </div>
    </div>
  );
}

interface Props {
  input: PricePerRoundInput;
  errors: PricePerRoundFieldErrors;
  optionA: ProductOptionResult | null;
  optionB: ProductOptionResult | null;
  result: PricePerRoundResult | null;
  onChange: (next: PricePerRoundInput) => void;
}

export function PricePerRoundForm({
  input,
  errors,
  optionA,
  optionB,
  result,
  onChange,
}: Props) {
  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{CURRENCY_DENOMINATION_NOTE}</p>

      <OptionCard
        title="Option A"
        prefix="optionA"
        value={input.optionA}
        errors={errors}
        pricePerRound={optionA?.pricePerRound ?? null}
        onChange={(next) => onChange({ ...input, optionA: next })}
      />
      <OptionCard
        title="Option B"
        prefix="optionB"
        value={input.optionB}
        errors={errors}
        pricePerRound={optionB?.pricePerRound ?? null}
        onChange={(next) => onChange({ ...input, optionB: next })}
      />

      <div className={cardClass} aria-live="polite">
        <h3 className="text-[15px] font-semibold text-accent">
          Which one is cheaper?
        </h3>
        {result ? (
          <div className="mt-2 space-y-2 text-sm text-accent">
            {result.cheaperOption === 'equal' ? (
              <p className="font-medium">
                Both options have the same price per round.
              </p>
            ) : (
              <>
                <p className="font-medium">
                  Option {result.cheaperOption} is cheaper.
                </p>
                <p>
                  You save{' '}
                  <strong className="tabular-nums text-primary">
                    {formatMoney(result.savingsPerRound, result.currency)}
                  </strong>{' '}
                  /round
                  {result.savingsPercentage != null ? (
                    <span className="text-muted-foreground">
                      {' '}
                      ({roundN(result.savingsPercentage, 2)}%)
                    </span>
                  ) : (
                    <span className="text-muted-foreground">
                      {' '}
                      (percentage undefined when cheaper price is zero)
                    </span>
                  )}
                </p>
              </>
            )}
            <p className="text-xs text-muted-foreground">
              Compared on a per-round basis—not by total purchase price.
            </p>
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">
            Complete both Option A and Option B with the same currency to see
            which purchase is cheaper per round.
          </p>
        )}
      </div>
    </div>
  );
}
