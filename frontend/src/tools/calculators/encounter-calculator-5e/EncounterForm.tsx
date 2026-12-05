'use client';

import type { ReactNode } from 'react';
import { formatXp } from './calculation';
import {
  CHALLENGE_RATINGS,
  CHARACTER_LEVELS,
  CR_XP,
  GUIDANCE_NOTE,
  MAX_MONSTER_GROUPS,
  MAX_PLAYERS,
  createMonster,
  createPlayer,
  type EncounterFieldErrors,
  type EncounterInput,
  type EncounterResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const btnClass =
  'inline-flex h-10 items-center justify-center rounded-lg border border-border bg-white px-3 text-sm font-medium text-accent hover:bg-muted/40 disabled:opacity-50';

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
  description,
  open,
  onToggle,
  children,
}: {
  title: string;
  description?: string;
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
      {open ? (
        <div className="mt-3 space-y-3">
          {description ? (
            <p className="text-xs text-muted-foreground">{description}</p>
          ) : null}
          {children}
        </div>
      ) : null}
    </div>
  );
}

interface Props {
  input: EncounterInput;
  errors: EncounterFieldErrors;
  result: EncounterResult | null;
  onChange: (next: EncounterInput) => void;
}

export function EncounterForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<EncounterInput>) =>
    onChange({ ...input, ...patch });

  const updatePlayer = (index: number, level: string) => {
    const players = input.players.map((p, i) =>
      i === index ? { ...p, level } : p
    );
    set({ players });
  };

  const removePlayer = (index: number) => {
    if (input.players.length <= 1) return;
    set({ players: input.players.filter((_, i) => i !== index) });
  };

  const addPlayer = () => {
    if (input.players.length >= MAX_PLAYERS) return;
    set({ players: [...input.players, createPlayer('1')] });
  };

  const updateMonster = (
    index: number,
    patch: Partial<{ cr: string; quantity: string }>
  ) => {
    const monsters = input.monsters.map((m, i) =>
      i === index ? { ...m, ...patch } : m
    );
    set({ monsters });
  };

  const removeMonster = (index: number) => {
    if (input.monsters.length <= 1) return;
    set({ monsters: input.monsters.filter((_, i) => i !== index) });
  };

  const addMonster = () => {
    if (input.monsters.length >= MAX_MONSTER_GROUPS) return;
    set({ monsters: [...input.monsters, createMonster('1', '1')] });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {GUIDANCE_NOTE}
      </p>

      {errors.form ? <FieldError message={errors.form} /> : null}

      <Section
        title="Party"
        description="Select the levels of the player characters in the party."
        open={input.partyOpen}
        onToggle={() => set({ partyOpen: !input.partyOpen })}
      >
        {input.players.map((p, i) => (
          <div
            key={p.id}
            className="space-y-2 rounded-lg border border-border bg-white/60 p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-accent">
                Player #{i + 1}
              </p>
              <button
                type="button"
                className="text-xs text-muted-foreground hover:text-destructive disabled:opacity-40"
                onClick={() => removePlayer(i)}
                disabled={input.players.length <= 1}
              >
                Remove
              </button>
            </div>
            <div>
              <label className={labelClass} htmlFor={`enc-pc-${p.id}`}>
                Level
              </label>
              <select
                id={`enc-pc-${p.id}`}
                className={selectClass}
                value={p.level}
                onChange={(e) => updatePlayer(i, e.target.value)}
                aria-invalid={Boolean(errors[`player${i}`])}
              >
                <option value="">Select</option>
                {CHARACTER_LEVELS.map((lv) => (
                  <option key={lv} value={lv}>
                    {lv}
                  </option>
                ))}
              </select>
              <FieldError message={errors[`player${i}`]} />
            </div>
          </div>
        ))}
        <button
          type="button"
          className={btnClass}
          onClick={addPlayer}
          disabled={input.players.length >= MAX_PLAYERS}
        >
          Add Player
        </button>
      </Section>

      <Section
        title="Monsters"
        description="Select challenge ratings and quantities to calculate encounter difficulty."
        open={input.monstersOpen}
        onToggle={() => set({ monstersOpen: !input.monstersOpen })}
      >
        {input.monsters.map((m, i) => {
          const xp =
            m.cr && (CHALLENGE_RATINGS as readonly string[]).includes(m.cr)
              ? CR_XP[m.cr as keyof typeof CR_XP]
              : null;
          return (
            <div
              key={m.id}
              className="space-y-2 rounded-lg border border-border bg-white/60 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-accent">
                  Monster #{i + 1}
                </p>
                <button
                  type="button"
                  className="text-xs text-muted-foreground hover:text-destructive disabled:opacity-40"
                  onClick={() => removeMonster(i)}
                  disabled={input.monsters.length <= 1}
                >
                  Remove
                </button>
              </div>
              <div>
                <label className={labelClass} htmlFor={`enc-cr-${m.id}`}>
                  Challenge Rating
                </label>
                <select
                  id={`enc-cr-${m.id}`}
                  className={selectClass}
                  value={m.cr}
                  onChange={(e) => updateMonster(i, { cr: e.target.value })}
                  aria-invalid={Boolean(errors[`monster${i}Cr`])}
                >
                  <option value="">Select</option>
                  {CHALLENGE_RATINGS.map((cr) => (
                    <option key={cr} value={cr}>
                      CR {cr} ({formatXp(CR_XP[cr])} XP)
                    </option>
                  ))}
                </select>
                <FieldError message={errors[`monster${i}Cr`]} />
                {xp != null ? (
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Each: {formatXp(xp)} XP
                  </p>
                ) : null}
              </div>
              <div>
                <label className={labelClass} htmlFor={`enc-qty-${m.id}`}>
                  Number
                </label>
                <input
                  id={`enc-qty-${m.id}`}
                  type="text"
                  inputMode="numeric"
                  className={inputClass}
                  value={m.quantity}
                  onChange={(e) =>
                    updateMonster(i, { quantity: e.target.value })
                  }
                  aria-invalid={Boolean(errors[`monster${i}Qty`])}
                />
                <FieldError message={errors[`monster${i}Qty`]} />
              </div>
            </div>
          );
        })}
        <button
          type="button"
          className={btnClass}
          onClick={addMonster}
          disabled={input.monsters.length >= MAX_MONSTER_GROUPS}
        >
          Add Monster
        </button>
      </Section>

      <Section
        title="Encounter difficulty"
        description="Compared using adjusted monster XP against combined party thresholds."
        open={input.difficultyOpen}
        onToggle={() => set({ difficultyOpen: !input.difficultyOpen })}
      >
        {!result ? (
          <p className="text-sm text-muted-foreground">
            Add valid party levels and monsters to see encounter difficulty.
          </p>
        ) : (
          <div className="space-y-3" aria-live="polite">
            <div className="rounded-xl border border-border bg-white px-3 py-3">
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                Encounter Difficulty
              </p>
              <p className="mt-1 text-2xl font-semibold text-accent">
                {result.difficultyLabel}
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                {result.explanation}
              </p>
            </div>
            <ul className="space-y-1 text-sm text-accent">
              <li>Party members: {result.partySize}</li>
              <li>Monsters: {result.monsterCount}</li>
              <li>Total monster XP: {formatXp(result.baseMonsterXp)}</li>
              <li>Encounter multiplier: ×{result.multiplier}</li>
              <li>
                Adjusted encounter XP:{' '}
                <strong>{formatXp(result.adjustedXp)}</strong>
              </li>
            </ul>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                  <tr>
                    <th className="px-3 py-2 font-medium">Difficulty</th>
                    <th className="px-3 py-2 font-medium">Party XP Threshold</th>
                  </tr>
                </thead>
                <tbody>
                  {(
                    [
                      ['Easy', result.thresholds.easy, 'easy'],
                      ['Medium', result.thresholds.medium, 'medium'],
                      ['Hard', result.thresholds.hard, 'hard'],
                      ['Deadly', result.thresholds.deadly, 'deadly'],
                    ] as const
                  ).map(([label, xp, key]) => (
                    <tr
                      key={label}
                      className={`border-t border-border ${
                        result.difficulty === key ||
                        (result.difficulty === 'trivial' && key === 'easy')
                          ? 'bg-primary/5 font-medium'
                          : ''
                      }`}
                    >
                      <td className="px-3 py-2 text-accent">{label}</td>
                      <td className="px-3 py-2 tabular-nums text-muted-foreground">
                        {formatXp(xp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </Section>
    </div>
  );
}
