'use client';

import * as React from 'react';
import {
  formatCard,
  isRedSuit,
  makeCardId,
  parseCardId,
  RANKS,
  RANK_LABEL,
  SUITS,
  SUIT_SYMBOL,
  type Suit,
} from './cards';
import type { CardId, CardSlot } from './types';

interface Props {
  id: string;
  label: string;
  value: CardSlot;
  disabledIds: ReadonlySet<CardId>;
  onChange: (card: CardSlot) => void;
}

export function PokerCardPicker({
  id,
  label,
  value,
  disabledIds,
  onChange,
}: Props) {
  const [open, setOpen] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const parsed = value ? parseCardId(value) : null;
  const display = value && parsed ? formatCard(value) : 'Unknown';
  const colorClass =
    parsed && isRedSuit(parsed.suit) ? 'text-red-600' : 'text-accent';

  return (
    <div ref={rootRef} className="relative">
      <label className="mb-1.5 block text-[13px] font-medium text-accent" htmlFor={id}>
        {label}
      </label>
      <button
        id={id}
        type="button"
        className={`flex h-11 w-full items-center justify-center rounded-lg border border-border bg-white px-2 text-sm font-semibold tabular-nums outline-none focus:ring-2 focus:ring-ring ${colorClass}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {display}
      </button>
      {open ? (
        <div
          role="dialog"
          aria-label={`Select ${label}`}
          className="absolute z-30 mt-1 w-[min(100vw-2rem,20rem)] rounded-xl border border-border bg-white p-2 shadow-lg sm:w-80"
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <button
              type="button"
              className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground hover:bg-muted/40"
              onClick={() => {
                onChange(null);
                setOpen(false);
              }}
            >
              Unknown
            </button>
            <button
              type="button"
              className="text-xs text-muted-foreground hover:text-accent"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
          <div className="max-h-64 space-y-2 overflow-y-auto pr-0.5">
            {SUITS.map((suit: Suit) => (
              <div key={suit}>
                <p
                  className={`mb-1 text-[11px] font-medium ${
                    isRedSuit(suit) ? 'text-red-600' : 'text-accent'
                  }`}
                >
                  {SUIT_SYMBOL[suit]}
                </p>
                <div className="grid grid-cols-7 gap-1">
                  {RANKS.map((rank) => {
                    const card = makeCardId(rank, suit);
                    const taken = disabledIds.has(card) && card !== value;
                    const selected = card === value;
                    return (
                      <button
                        key={card}
                        type="button"
                        disabled={taken}
                        className={`h-8 rounded border text-xs font-semibold tabular-nums ${
                          selected
                            ? 'border-primary bg-primary/10 text-primary'
                            : taken
                              ? 'cursor-not-allowed border-border/60 bg-muted/40 text-muted-foreground/40'
                              : isRedSuit(suit)
                                ? 'border-border bg-white text-red-600 hover:bg-red-50'
                                : 'border-border bg-white text-accent hover:bg-muted/40'
                        }`}
                        onClick={() => {
                          onChange(card);
                          setOpen(false);
                        }}
                      >
                        {RANK_LABEL[rank]}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
