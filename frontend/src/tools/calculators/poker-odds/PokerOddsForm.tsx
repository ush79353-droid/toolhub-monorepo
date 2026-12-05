'use client';

import type { ReactNode } from 'react';
import { formatCard } from './cards';
import { formatPercent } from './calculation';
import { PokerCardPicker } from './PokerCardPicker';
import {
  GUIDANCE_NOTE,
  MAX_OPPONENTS,
  MIN_OPPONENTS,
  createEmptyOpponentHoles,
  type CardId,
  type CardSlot,
  type PokerOddsFieldErrors,
  type PokerOddsInput,
  type PokerOddsResult,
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

function usedSet(input: PokerOddsInput): Set<CardId> {
  const s = new Set<CardId>();
  for (const c of input.hero) if (c) s.add(c);
  for (const c of input.board) if (c) s.add(c);
  if (input.setOpponentCards) {
    for (let i = 0; i < input.opponents; i++) {
      const holes = input.opponentHoles[i]?.cards ?? [null, null];
      for (const c of holes) if (c) s.add(c);
    }
  }
  return s;
}

interface Props {
  input: PokerOddsInput;
  errors: PokerOddsFieldErrors;
  result: PokerOddsResult | null;
  calculating: boolean;
  onChange: (next: PokerOddsInput) => void;
}

export function PokerOddsForm({
  input,
  errors,
  result,
  calculating,
  onChange,
}: Props) {
  const set = (patch: Partial<PokerOddsInput>) =>
    onChange({ ...input, ...patch });
  const disabled = usedSet(input);

  const setHero = (i: 0 | 1, card: CardSlot) => {
    const hero: [CardSlot, CardSlot] = [...input.hero];
    hero[i] = card;
    set({ hero });
  };

  const setBoard = (i: number, card: CardSlot) => {
    const board = [...input.board] as PokerOddsInput['board'];
    board[i] = card;
    set({ board });
  };

  const setOpponents = (n: number) => {
    const opponents = Math.min(
      MAX_OPPONENTS,
      Math.max(MIN_OPPONENTS, n)
    );
    const opponentHoles = input.opponentHoles.slice(0, opponents);
    while (opponentHoles.length < opponents) {
      opponentHoles.push(createEmptyOpponentHoles());
    }
    set({ opponents, opponentHoles });
  };

  const setOppCard = (
    oppIndex: number,
    cardIndex: 0 | 1,
    card: CardSlot
  ) => {
    const opponentHoles = input.opponentHoles.map((o, i) => {
      if (i !== oppIndex) return o;
      const cards: [CardSlot, CardSlot] = [...o.cards];
      cards[cardIndex] = card;
      return { cards };
    });
    while (opponentHoles.length < input.opponents) {
      opponentHoles.push(createEmptyOpponentHoles());
    }
    set({ opponentHoles });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>
      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Your cards & opponents"
        open={input.playersOpen}
        onToggle={() => set({ playersOpen: !input.playersOpen })}
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <PokerCardPicker
              id="po-hero-0"
              label="Card #1"
              value={input.hero[0]}
              disabledIds={disabled}
              onChange={(c) => setHero(0, c)}
            />
          </div>
          <div>
            <PokerCardPicker
              id="po-hero-1"
              label="Card #2"
              value={input.hero[1]}
              disabledIds={disabled}
              onChange={(c) => setHero(1, c)}
            />
          </div>
        </div>
        <FieldError message={errors.hero} />

        <div>
          <label className={labelClass} htmlFor="po-opponents">
            Opponents
          </label>
          <input
            id="po-opponents"
            type="number"
            min={MIN_OPPONENTS}
            max={MAX_OPPONENTS}
            className={inputClass}
            value={input.opponents}
            onChange={(e) => setOpponents(Number(e.target.value) || 1)}
          />
          <FieldError message={errors.opponents} />
        </div>

        <label className="flex items-center gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-border"
            checked={input.setOpponentCards}
            onChange={(e) => set({ setOpponentCards: e.target.checked })}
          />
          Set their cards
        </label>

        {input.setOpponentCards ? (
          <div className="space-y-3">
            {Array.from({ length: input.opponents }, (_, i) => {
              const holes = input.opponentHoles[i]?.cards ?? [null, null];
              return (
                <div
                  key={`opp-${i}`}
                  className="rounded-lg border border-border/70 bg-white/60 p-2.5"
                >
                  <p className="mb-2 text-xs font-medium text-muted-foreground">
                    Opponent {i + 1}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <PokerCardPicker
                      id={`po-opp-${i}-0`}
                      label="Card #1"
                      value={holes[0]}
                      disabledIds={disabled}
                      onChange={(c) => setOppCard(i, 0, c)}
                    />
                    <PokerCardPicker
                      id={`po-opp-${i}-1`}
                      label="Card #2"
                      value={holes[1]}
                      disabledIds={disabled}
                      onChange={(c) => setOppCard(i, 1, c)}
                    />
                  </div>
                </div>
              );
            })}
            <FieldError message={errors.opponentCards} />
          </div>
        ) : null}
      </Section>

      <Section
        title="Community cards"
        open={input.boardOpen}
        onToggle={() => set({ boardOpen: !input.boardOpen })}
      >
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {input.board.map((slot, i) => (
            <PokerCardPicker
              key={`board-${i}`}
              id={`po-board-${i}`}
              label={`Card #${i + 1}`}
              value={slot}
              disabledIds={disabled}
              onChange={(c) => setBoard(i, c)}
            />
          ))}
        </div>
        <FieldError message={errors.board} />
      </Section>

      <Section
        title="Results"
        open={input.resultsOpen}
        onToggle={() => set({ resultsOpen: !input.resultsOpen })}
      >
        {calculating ? (
          <p className="text-sm text-muted-foreground" role="status">
            Calculating odds…
          </p>
        ) : null}
        {!calculating && !result ? (
          <p className="text-sm text-muted-foreground">
            {errors.hero ??
              errors.form ??
              'Select your own cards to calculate poker odds.'}
          </p>
        ) : null}
        {result ? (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <div className={outClass}>
                <p className="text-xs text-muted-foreground">Win probability</p>
                <p className="mt-0.5 text-base font-semibold tabular-nums">
                  {formatPercent(result.winPercent)}
                </p>
              </div>
              <div className={outClass}>
                <p className="text-xs text-muted-foreground">Tie probability</p>
                <p className="mt-0.5 text-base font-semibold tabular-nums">
                  {formatPercent(result.tiePercent)}
                </p>
              </div>
              <div className={outClass}>
                <p className="text-xs text-muted-foreground">Lose probability</p>
                <p className="mt-0.5 text-base font-semibold tabular-nums">
                  {formatPercent(result.losePercent)}
                </p>
              </div>
              <div className={outClass}>
                <p className="text-xs text-muted-foreground">Hand equity</p>
                <p className="mt-0.5 text-base font-semibold tabular-nums text-primary">
                  {formatPercent(result.equityPercent)}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">{result.methodNote}</p>
            <p className="text-xs text-muted-foreground">
              Stage: {result.stage} · Opponents: {result.opponentCount} · Hero:{' '}
              {result.heroCards.map(formatCard).join(' ')}
              {result.boardKnown.length
                ? ` · Board: ${result.boardKnown.map(formatCard).join(' ')}`
                : ''}
            </p>
          </div>
        ) : null}
      </Section>
    </div>
  );
}
