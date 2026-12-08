'use client';

import { Button } from '@/components/ui/button';
import {
  DiceAnimationStyles,
  FaceFrequencyBars,
  NumberedDieCard,
  SixSidedDie,
} from './DiceVisual';
import {
  MAX_DICE,
  MAX_SIDES,
  MIN_DICE,
  MIN_SIDES,
  STANDARD_SIDES,
  type CustomDiceInput,
  type CustomFieldErrors,
  type DiceHistoryEntry,
  type DiceRollResult,
  type DiceStatistics,
  type StandardDiceInput,
  type StandardFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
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

function ResultSummary({ result }: { result: DiceRollResult }) {
  return (
    <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
      <li>Results: {result.faces.join(', ')}</li>
      <li>Total: {result.total}</li>
      <li>Dice: {result.count}</li>
      <li>Average: {result.average}</li>
      <li>
        Range: {result.minPossible}–{result.maxPossible}
      </li>
    </ul>
  );
}

export function StandardDiceModule({
  input,
  errors,
  result,
  rolling,
  previewFaces,
  onChange,
  onRoll,
  onClear,
  onReset,
}: {
  input: StandardDiceInput;
  errors: StandardFieldErrors;
  result: DiceRollResult | null;
  rolling: boolean;
  previewFaces: number[];
  onChange: (next: StandardDiceInput) => void;
  onRoll: () => void;
  onClear: () => void;
  onReset: () => void;
}) {
  const countNum = Number(input.count) || 1;
  const sliderVal = Math.min(MAX_DICE, Math.max(MIN_DICE, countNum));

  return (
    <section className="space-y-3">
      <DiceAnimationStyles />
      <h2 className={h2}>Standard Virtual Dice Roller</h2>
      <p className="text-sm text-muted-foreground">
        Roll one or more six-sided dice. Results use cryptographic randomness
        when available.
      </p>
      <div className={panelClass}>
        <div>
          <label className={labelClass} htmlFor="dice-std-count">
            Number of Dice
          </label>
          <input
            id="dice-std-count"
            type="number"
            min={MIN_DICE}
            max={MAX_DICE}
            step={1}
            className={inputClass}
            value={input.count}
            onChange={(e) => onChange({ count: e.target.value })}
          />
          <input
            type="range"
            aria-label="Number of dice slider"
            className="mt-3 w-full accent-primary"
            min={MIN_DICE}
            max={MAX_DICE}
            step={1}
            value={sliderVal}
            onChange={(e) => onChange({ count: e.target.value })}
          />
          <FieldError message={errors.count} />
        </div>

        <div className="flex flex-wrap justify-center gap-3 py-2">
          {(previewFaces.length
            ? previewFaces.slice(0, 12)
            : Array.from({ length: Math.min(sliderVal, 12) }, () => 1)
          ).map((face, i) => (
            <SixSidedDie
              key={`std-${i}-${face}-${rolling ? 'r' : 's'}`}
              value={face}
              rolling={rolling}
              size={
                (previewFaces.length || sliderVal) <= 4 ? 'lg' : 'md'
              }
            />
          ))}
          {(previewFaces.length || sliderVal) > 12 ? (
            <p className="w-full text-center text-xs text-muted-foreground">
              Showing 12 of {previewFaces.length || sliderVal} dice visually;
              full list is in the results.
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className={btnGreen}
            disabled={rolling}
            onClick={onRoll}
          >
            {rolling ? 'Rolling…' : 'Roll Dice'}
          </Button>
          <Button type="button" variant="outline" disabled={rolling} onClick={onRoll}>
            Roll Again
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear Results
          </Button>
          <Button type="button" variant="outline" onClick={onReset}>
            Reset Dice
          </Button>
        </div>

        {result ? (
          <div className={outClass}>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              D{STANDARD_SIDES} total
            </p>
            <p className="text-3xl font-semibold tabular-nums">{result.total}</p>
            <ResultSummary result={result} />
          </div>
        ) : null}
        {errors.form ? <FieldError message={errors.form} /> : null}
      </div>
    </section>
  );
}

export function CustomDiceModule({
  input,
  errors,
  result,
  rolling,
  previewFaces,
  onChange,
  onRoll,
  onClear,
}: {
  input: CustomDiceInput;
  errors: CustomFieldErrors;
  result: DiceRollResult | null;
  rolling: boolean;
  previewFaces: number[];
  onChange: (next: CustomDiceInput) => void;
  onRoll: () => void;
  onClear: () => void;
}) {
  const sidesNum = Number(input.sides) || 8;

  return (
    <section className="space-y-3">
      <h2 className={h2}>Non-Conventional Dice Roller</h2>
      <p className="text-sm text-muted-foreground">
        Roll dice with 2–{MAX_SIDES} faces — D4, D8, D10, D12, D20, or any
        custom count.
      </p>
      <div className={panelClass}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="dice-custom-sides">
              Sides on a Dice
            </label>
            <input
              id="dice-custom-sides"
              type="number"
              min={MIN_SIDES}
              max={MAX_SIDES}
              step={1}
              className={inputClass}
              value={input.sides}
              onChange={(e) => onChange({ ...input, sides: e.target.value })}
            />
            <FieldError message={errors.sides} />
          </div>
          <div>
            <label className={labelClass} htmlFor="dice-custom-count">
              Number of Dice
            </label>
            <input
              id="dice-custom-count"
              type="number"
              min={MIN_DICE}
              max={MAX_DICE}
              step={1}
              className={inputClass}
              value={input.count}
              onChange={(e) => onChange({ ...input, count: e.target.value })}
            />
            <FieldError message={errors.count} />
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 py-2">
          {(previewFaces.length ? previewFaces.slice(0, 24) : [1, 1]).map(
            (face, i) => (
              <NumberedDieCard
                key={`c-${i}-${face}-${rolling ? 'r' : 's'}`}
                value={face}
                sides={result?.sides ?? sidesNum}
                rolling={rolling}
              />
            ),
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className={btnGreen}
            disabled={rolling}
            onClick={onRoll}
          >
            {rolling ? 'Rolling…' : 'Start'}
          </Button>
          <Button type="button" variant="outline" disabled={rolling} onClick={onRoll}>
            Roll Again
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear Results
          </Button>
        </div>

        {result ? (
          <div className={outClass}>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              D{result.sides} total
            </p>
            <p className="text-3xl font-semibold tabular-nums">{result.total}</p>
            <ResultSummary result={result} />
          </div>
        ) : null}
        {errors.form ? <FieldError message={errors.form} /> : null}
      </div>
    </section>
  );
}

export function DiceHistoryPanel({
  history,
  onClear,
}: {
  history: readonly DiceHistoryEntry[];
  onClear: () => void;
}) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className={h2}>Roll History</h2>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={!history.length}
          onClick={onClear}
        >
          Clear History
        </Button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[28rem] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40 text-left text-xs">
              <th className="px-3 py-2">Roll</th>
              <th className="px-3 py-2">Time</th>
              <th className="px-3 py-2">Dice</th>
              <th className="px-3 py-2">Results</th>
              <th className="px-3 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {history.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-3 py-4 text-center text-xs text-muted-foreground"
                >
                  No rolls yet — history stays in this browser session only.
                </td>
              </tr>
            ) : (
              history.map((row) => (
                <tr key={row.id} className="border-b border-border/70">
                  <td className="px-3 py-1.5 tabular-nums">#{row.rollNumber}</td>
                  <td className="px-3 py-1.5 text-xs text-muted-foreground">
                    {new Date(row.rolledAt).toLocaleTimeString()}
                  </td>
                  <td className="px-3 py-1.5 tabular-nums">
                    {row.count}×D{row.sides}
                  </td>
                  <td className="px-3 py-1.5 tabular-nums">
                    {row.faces.join(', ')}
                  </td>
                  <td className="px-3 py-1.5 tabular-nums font-medium">
                    {row.total}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function DiceStatsPanel({
  title,
  stats,
}: {
  title: string;
  stats: DiceStatistics;
}) {
  return (
    <section className="space-y-3">
      <h2 className={h2}>{title}</h2>
      <div className={panelClass}>
        {stats.totalRolls === 0 ? (
          <p className="text-sm text-muted-foreground">
            Statistics appear after you roll.
          </p>
        ) : (
          <>
            <ul className="space-y-1 text-sm text-accent">
              <li>Rolls recorded: {stats.totalRolls}</li>
              <li>Faces tallied: {stats.totalFaces}</li>
              <li>Average face: {stats.averageFace}</li>
              <li>Most frequent: {stats.mostFrequent ?? '—'}</li>
              <li>Least frequent: {stats.leastFrequent ?? '—'}</li>
            </ul>
            <FaceFrequencyBars frequencies={stats.frequencies} />
          </>
        )}
      </div>
    </section>
  );
}
