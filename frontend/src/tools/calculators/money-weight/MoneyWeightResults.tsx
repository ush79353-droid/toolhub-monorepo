'use client';

import {
  formatMoneyCents,
  formatWeight,
  fromGrams,
  roundN,
} from './calculation';
import { CALC_MODE_LABELS, type MoneyWeightResult, type WeightUnit } from './types';

interface Props {
  result: MoneyWeightResult | null;
  displayUnit: WeightUnit;
}

export function MoneyWeightResults({ result, displayUnit }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        role="status"
      >
        Enter denomination quantities, an amount, or a weight to calculate.
      </div>
    );
  }

  const primary = formatWeight(result.totalWeightGrams, displayUnit, 6);
  const maxBar = Math.max(
    ...result.lines.map((l) => l.weightGrams),
    result.coinWeightGrams,
    result.banknoteWeightGrams,
    1e-9
  );

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-border bg-muted/15 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Money weight summary · {CALC_MODE_LABELS[result.mode]}
        </p>
        <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
          {primary}
        </p>
        <p className="mt-1 text-sm font-semibold tabular-nums text-accent">
          {formatMoneyCents(result.totalValueCents)}
        </p>
        {result.banknoteWeightApproximate ? (
          <p className="mt-2 text-xs text-muted-foreground">
            Banknote weight is approximate (~1 g per note).
          </p>
        ) : null}
        {result.warning ? (
          <p className="mt-2 text-xs text-amber-800" role="status">
            {result.warning}
          </p>
        ) : null}
      </div>

      <dl className="grid gap-2 rounded-xl border border-border bg-white px-4 py-3 sm:grid-cols-2 text-sm">
        <div>
          <dt className="text-xs text-muted-foreground">Total money value</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {formatMoneyCents(result.totalValueCents)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Coin / bill value</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {formatMoneyCents(result.coinValueCents)} /{' '}
            {formatMoneyCents(result.banknoteValueCents)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Coins / banknotes</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.coinCount.toLocaleString('en-US')} /{' '}
            {result.banknoteCount.toLocaleString('en-US')}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Total pieces</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {result.pieceCount.toLocaleString('en-US')}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Coin weight</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {formatWeight(result.coinWeightGrams, 'g', 4)}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Banknote weight</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {formatWeight(result.banknoteWeightGrams, 'g', 4)}
            {result.banknoteWeightApproximate ? ' (est.)' : ''}
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Kilograms</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {roundN(fromGrams(result.totalWeightGrams, 'kg'), 6)} kg
          </dd>
        </div>
        <div>
          <dt className="text-xs text-muted-foreground">Pounds</dt>
          <dd className="font-semibold tabular-nums text-accent">
            {roundN(fromGrams(result.totalWeightGrams, 'lb'), 6)} lb
          </dd>
        </div>
      </dl>

      {result.pieces != null ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3 text-sm">
          <p className="text-xs font-semibold text-accent">Piece estimate</p>
          <p className="mt-1 tabular-nums text-accent">
            {result.pieces.toLocaleString('en-US')} pieces
          </p>
          {result.remainderCents != null && result.remainderCents > 0 ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Remainder: {formatMoneyCents(result.remainderCents)}
            </p>
          ) : null}
          {result.excessCents != null && result.excessCents > 0 ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Excess: {formatMoneyCents(result.excessCents)}
            </p>
          ) : null}
          {result.weightDiscrepancyGrams != null ? (
            <p className="mt-1 text-xs text-muted-foreground">
              Weight discrepancy:{' '}
              {roundN(result.weightDiscrepancyGrams, 6)} g
            </p>
          ) : null}
        </div>
      ) : null}

      {result.lines.length > 0 ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Denomination breakdown
          </p>
          <ul className="mt-2 space-y-1.5">
            {result.lines.map((l) => (
              <li
                key={l.id}
                className="grid grid-cols-[1fr_auto] gap-2 text-xs sm:grid-cols-[6rem_1fr_auto]"
              >
                <span className="text-muted-foreground sm:col-span-1">
                  {l.quantity.toLocaleString('en-US')}× {l.label}
                </span>
                <div className="hidden h-2 self-center overflow-hidden rounded-full bg-muted sm:block">
                  <div
                    className="h-full rounded-full bg-accent"
                    style={{
                      width: `${Math.min(100, (l.weightGrams / maxBar) * 100)}%`,
                    }}
                  />
                </div>
                <span className="tabular-nums text-accent">
                  {formatMoneyCents(l.valueCents)} ·{' '}
                  {formatWeight(l.weightGrams, 'g', 4)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div>
              <p className="text-muted-foreground">Coin vs banknote weight</p>
              <div className="mt-1 flex h-3 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-accent"
                  style={{
                    width: `${
                      (result.coinWeightGrams /
                        Math.max(result.totalWeightGrams, 1e-9)) *
                      100
                    }%`,
                  }}
                />
                <div
                  className="h-full bg-[#5b8a8f]"
                  style={{
                    width: `${
                      (result.banknoteWeightGrams /
                        Math.max(result.totalWeightGrams, 1e-9)) *
                      100
                    }%`,
                  }}
                />
              </div>
            </div>
            <svg
              viewBox="0 0 200 200"
              className="mx-auto w-24"
              role="img"
              aria-label="Value by denomination pie"
            >
              {(() => {
                const total =
                  result.lines.reduce((a, l) => a + l.valueCents, 0) || 1;
                const colors = ['#163c43', '#5b8a8f', '#a8c5c8', '#2f6f76', '#8fb4b8'];
                let angle = -Math.PI / 2;
                return result.lines.map((l, i) => {
                  const sweep = (l.valueCents / total) * Math.PI * 2;
                  const x1 = 100 + 70 * Math.cos(angle);
                  const y1 = 100 + 70 * Math.sin(angle);
                  angle += sweep;
                  const x2 = 100 + 70 * Math.cos(angle);
                  const y2 = 100 + 70 * Math.sin(angle);
                  const large = sweep > Math.PI ? 1 : 0;
                  return (
                    <path
                      key={l.id}
                      d={`M100,100 L${x1},${y1} A70,70 0 ${large} 1 ${x2},${y2} Z`}
                      fill={colors[i % colors.length]}
                    />
                  );
                });
              })()}
            </svg>
          </div>
        </div>
      ) : null}

      {result.compare ? (
        <div className="rounded-xl border border-border bg-white px-4 py-3">
          <p className="text-xs font-semibold text-accent">
            Compare denominations for{' '}
            {formatMoneyCents(result.compare.amountCents)}
          </p>
          <ul className="mt-2 space-y-1 text-xs">
            {result.compare.rows.map((r) => (
              <li
                key={r.id}
                className={`flex justify-between gap-2 ${
                  r.id === result.compare!.lightestId
                    ? 'font-semibold text-accent'
                    : 'text-muted-foreground'
                }`}
              >
                <span>
                  {r.label}
                  {r.id === result.compare!.lightestId ? ' (lightest)' : ''}
                </span>
                <span className="tabular-nums">
                  {r.exact && r.pieces != null && r.weightGrams != null
                    ? `${r.pieces.toLocaleString('en-US')} · ${formatWeight(r.weightGrams, 'g', 2)}`
                    : 'Not exact'}
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
