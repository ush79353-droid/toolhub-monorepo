'use client';

import type { ReactNode } from 'react';
import { formatCoinAmount } from './calculation';
import {
  COIN_LABELS,
  COIN_ORDER,
  COIN_SHORT,
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  type CoinPurse,
  type DndCoin,
  type DndMode,
  type DndMoneyFieldErrors,
  type DndMoneyInput,
  type DndMoneyResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const outClass =
  'rounded-lg border border-border bg-muted/30 px-3 py-2.5 text-sm tabular-nums text-accent';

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

function CoinFields({
  idPrefix,
  purse,
  errors,
  onChange,
}: {
  idPrefix: string;
  purse: CoinPurse;
  errors: DndMoneyFieldErrors;
  onChange: (next: CoinPurse) => void;
}) {
  return (
    <div className="space-y-3">
      {COIN_ORDER.map((coin) => (
        <div key={coin}>
          <label className={labelClass} htmlFor={`${idPrefix}-${coin}`}>
            {COIN_LABELS[coin]}
          </label>
          <div className="flex items-center gap-2">
            <input
              id={`${idPrefix}-${coin}`}
              type="text"
              inputMode="decimal"
              className={inputClass}
              value={purse[coin]}
              onChange={(e) =>
                onChange({ ...purse, [coin]: e.target.value })
              }
              aria-invalid={Boolean(errors[coin])}
            />
            <span className="w-8 shrink-0 text-xs font-medium text-muted-foreground">
              {COIN_SHORT[coin]}
            </span>
          </div>
          <FieldError message={errors[coin]} />
        </div>
      ))}
    </div>
  );
}

function formatBag(coins: {
  cp: number;
  sp: number;
  ep: number;
  gp: number;
  pp: number;
}): string {
  return COIN_ORDER.map(
    (c) => `${formatCoinAmount(coins[c])} ${COIN_SHORT[c]}`
  ).join(' · ');
}

interface Props {
  input: DndMoneyInput;
  errors: DndMoneyFieldErrors;
  result: DndMoneyResult | null;
  onChange: (next: DndMoneyInput) => void;
}

export function DndMoneyForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<DndMoneyInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="What do you want to do?"
        open={input.modeOpen}
        onToggle={() => set({ modeOpen: !input.modeOpen })}
      >
        <div className="space-y-2" role="radiogroup" aria-label="Calculation mode">
          {MODE_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className={`flex cursor-pointer gap-3 rounded-lg border px-3 py-2.5 ${
                input.mode === opt.value
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-white'
              }`}
            >
              <input
                type="radio"
                name="dnd-mode"
                className="mt-1"
                checked={input.mode === opt.value}
                onChange={() => set({ mode: opt.value as DndMode })}
              />
              <span>
                <span className="block text-sm font-medium text-accent">
                  {opt.label}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {opt.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </Section>

      {input.mode === 'convert' ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Convert coins</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Convert your DnD coins into equivalent values using the standard
            currency exchange system.
          </p>
          <div className="mt-3">
            <CoinFields
              idPrefix="dnd-convert"
              purse={input.convert}
              errors={errors}
              onChange={(convert) => set({ convert })}
            />
          </div>
          {result?.mode === 'convert' ? (
            <div className="mt-4 space-y-2" aria-live="polite">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Total value
              </p>
              <div className={outClass}>
                {formatCoinAmount(result.totalCp)} CP
              </div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Equivalents
              </p>
              <ul className="space-y-1 text-sm text-accent">
                {COIN_ORDER.map((c) => (
                  <li key={c} className="flex justify-between gap-2">
                    <span>{COIN_SHORT[c]}</span>
                    <span className="tabular-nums font-medium">
                      {formatCoinAmount(result.equivalents[c])}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'exchange' ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Exchange coins</h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className={labelClass} htmlFor="dnd-ex-from">
                Source denomination
              </label>
              <select
                id="dnd-ex-from"
                className={selectClass}
                value={input.exchangeFrom}
                onChange={(e) =>
                  set({ exchangeFrom: e.target.value as DndCoin })
                }
              >
                {COIN_ORDER.map((c) => (
                  <option key={c} value={c}>
                    {COIN_LABELS[c]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="dnd-ex-to">
                Target denomination
              </label>
              <select
                id="dnd-ex-to"
                className={selectClass}
                value={input.exchangeTo}
                onChange={(e) =>
                  set({ exchangeTo: e.target.value as DndCoin })
                }
              >
                {COIN_ORDER.map((c) => (
                  <option key={c} value={c}>
                    {COIN_LABELS[c]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="dnd-ex-amt">
                Amount to exchange
              </label>
              <input
                id="dnd-ex-amt"
                type="text"
                inputMode="decimal"
                className={inputClass}
                value={input.exchangeAmount}
                onChange={(e) => set({ exchangeAmount: e.target.value })}
                aria-invalid={Boolean(errors.exchangeAmount)}
              />
              <FieldError message={errors.exchangeAmount} />
            </div>
          </div>
          {result?.mode === 'exchange' ? (
            <div className="mt-4 space-y-2" aria-live="polite">
              <div className={outClass}>
                {formatCoinAmount(result.amount)} {COIN_SHORT[result.from]} ={' '}
                {formatCoinAmount(result.result)} {COIN_SHORT[result.to]}
              </div>
              <p className="text-xs text-muted-foreground">
                {result.ratioLabel}. Fractional coin amounts are shown when the
                exchange does not land on a whole target coin.
              </p>
            </div>
          ) : null}
        </div>
      ) : null}

      {input.mode === 'split' ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">
            Split money between players
          </h3>
          <div className="mt-3">
            <CoinFields
              idPrefix="dnd-split"
              purse={input.split}
              errors={errors}
              onChange={(split) => set({ split })}
            />
          </div>
          <div className="mt-3">
            <label className={labelClass} htmlFor="dnd-players">
              Number of players
            </label>
            <input
              id="dnd-players"
              type="text"
              inputMode="numeric"
              className={inputClass}
              value={input.players}
              onChange={(e) => set({ players: e.target.value })}
              aria-invalid={Boolean(errors.players)}
            />
            <FieldError message={errors.players} />
          </div>
          {result?.mode === 'split' ? (
            <div className="mt-4 space-y-3 text-sm" aria-live="polite">
              <div className={outClass}>
                Party total: {formatCoinAmount(result.totalCp)} CP
              </div>
              <p>
                Exact share:{' '}
                <strong className="tabular-nums">
                  {formatCoinAmount(result.perPlayerCpExact)} CP
                </strong>{' '}
                each
              </p>
              <p>
                Integer share:{' '}
                <strong className="tabular-nums">
                  {formatCoinAmount(result.perPlayerCpFloor)} CP
                </strong>{' '}
                each
              </p>
              <p className="text-xs text-muted-foreground">
                Per player (greedy coins): {formatBag(result.perPlayerCoins)}
              </p>
              <p>
                Remainder:{' '}
                <strong className="tabular-nums">
                  {formatCoinAmount(result.remainderCp)} CP
                </strong>
              </p>
              {result.remainderCp > 0 ? (
                <p className="text-xs text-muted-foreground">
                  Leftover coins (from whole-copper remainder):{' '}
                  {formatBag(result.remainderCoins)}
                  {result.remainderCp !== Math.floor(result.remainderCp)
                    ? ` · plus ${formatCoinAmount(result.remainderCp - Math.floor(result.remainderCp))} fractional CP`
                    : ''}
                </p>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
