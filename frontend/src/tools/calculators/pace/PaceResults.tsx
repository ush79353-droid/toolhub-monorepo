import {
  LEVEL_LABEL,
  formatDuration,
  formatPace,
} from './calculation';
import type { ComparisonMetric, ComparisonView, PaceResult } from './types';

interface Props {
  result: PaceResult | null;
  unitLabel: 'km' | 'mi';
  comparisonView: ComparisonView;
  comparisonMetric: ComparisonMetric;
}

export function PaceResults({
  result,
  unitLabel,
  comparisonView,
  comparisonMetric,
}: Props) {
  if (!result) {
    return (
      <p className="text-xs text-muted-foreground">
        Enter a previous race distance and time to see pace, speed, predicted
        finish, and comparison levels.
      </p>
    );
  }

  const pace =
    unitLabel === 'km' ? result.paceSecPerKm : result.paceSecPerMi;
  const adjPace =
    unitLabel === 'km'
      ? result.adjustedPaceSecPerKm
      : result.adjustedPaceSecPerMi;
  const speed =
    unitLabel === 'km' ? result.speedKmh : result.speedMph;
  const adjSpeed =
    unitLabel === 'km' ? result.adjustedSpeedKmh : result.adjustedSpeedMph;
  const speedUnit = unitLabel === 'km' ? 'km/h' : 'mph';
  const paceUnit = unitLabel === 'km' ? 'min/km' : 'min/mi';
  const youSpeed =
    unitLabel === 'km' ? result.adjustedSpeedKmh : result.adjustedSpeedMph;

  const maxSpeed = Math.max(
    ...result.comparison.map((row) =>
      unitLabel === 'km' ? row.speedKmh : row.speedKmh / 1.609344,
    ),
    youSpeed,
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Pace
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {formatPace(pace)}{' '}
            <span className="text-sm font-medium text-muted-foreground">
              {paceUnit}
            </span>
          </p>
          <p className="mt-1 text-sm text-accent">
            Speed {speed.toFixed(2)} {speedUnit}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-[#e8f4fa] px-4 py-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Predicted finishing time
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-accent">
            {formatDuration(result.predicted.totalSeconds)}
          </p>
          <p className="mt-1 text-sm text-accent">
            Adjusted pace {formatPace(adjPace)} {paceUnit} ·{' '}
            {adjSpeed.toFixed(2)} {speedUnit}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-border px-4 py-3">
        <p className="text-sm font-medium text-accent">
          Your level is {result.levelLabel.toLowerCase()}.
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Six-level legend (1 World Record … 6 Beginner). Level uses your
          adjusted pace at the next-race distance; chart heights use speed
          (higher = faster).
        </p>

        {comparisonView === 'chart' ? (
          <div
            className="mt-3 space-y-2"
            role="img"
            aria-label="Finishing time speed comparison chart"
          >
            {result.comparison.map((row) => {
              const you = row.level === result.level;
              const rowSpeed =
                unitLabel === 'km'
                  ? row.speedKmh
                  : row.speedKmh / 1.609344;
              const width = Math.max(8, (rowSpeed / maxSpeed) * 100);
              const labelValue =
                comparisonMetric === 'speed'
                  ? `${rowSpeed.toFixed(2)} ${speedUnit}`
                  : formatPace(
                      unitLabel === 'km'
                        ? row.paceSecPerKm
                        : row.paceSecPerKm * 1.609344,
                    ) + ` ${paceUnit}`;
              return (
                <div key={row.level}>
                  <div className="mb-0.5 flex items-center justify-between text-xs">
                    <span className="text-accent">
                      {row.rank}. {LEVEL_LABEL[row.level]}
                      {you ? ' — you' : ''}
                    </span>
                    <span className="tabular-nums text-muted-foreground">
                      {labelValue}
                    </span>
                  </div>
                  <div className="h-2 rounded bg-muted">
                    <div
                      className={`h-2 rounded ${
                        you ? 'bg-accent' : 'bg-sky-300'
                      }`}
                      style={{ width: `${width}%` }}
                    />
                  </div>
                </div>
              );
            })}
            <p className="pt-1 text-xs text-muted-foreground">
              You: {youSpeed.toFixed(2)} {speedUnit}
            </p>
          </div>
        ) : null}

        {comparisonView === 'table' ? (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-xs">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th className="py-1.5 pr-2 font-medium">Level</th>
                  <th className="py-1.5 pr-2 font-medium">Finish</th>
                  <th className="py-1.5 pr-2 font-medium">Pace</th>
                  <th className="py-1.5 font-medium">Speed</th>
                </tr>
              </thead>
              <tbody>
                {result.comparison.map((row) => (
                  <tr
                    key={`t-${row.level}`}
                    className={
                      row.level === result.level
                        ? 'bg-sky-50 font-medium text-accent'
                        : 'text-accent'
                    }
                  >
                    <td className="py-1.5 pr-2">
                      {row.rank}. {row.label}
                    </td>
                    <td className="py-1.5 pr-2 tabular-nums">
                      {formatDuration(row.finishSeconds)}
                    </td>
                    <td className="py-1.5 pr-2 tabular-nums">
                      {formatPace(
                        unitLabel === 'km'
                          ? row.paceSecPerKm
                          : row.paceSecPerKm * 1.609344,
                      )}{' '}
                      {paceUnit}
                    </td>
                    <td className="py-1.5 tabular-nums">
                      {(unitLabel === 'km'
                        ? row.speedKmh
                        : row.speedKmh / 1.609344
                      ).toFixed(2)}{' '}
                      {speedUnit}
                    </td>
                  </tr>
                ))}
                <tr className="border-t border-border bg-muted/30 font-medium text-accent">
                  <td className="py-1.5 pr-2">You (predicted)</td>
                  <td className="py-1.5 pr-2 tabular-nums">
                    {formatDuration(result.predicted.totalSeconds)}
                  </td>
                  <td className="py-1.5 pr-2 tabular-nums">
                    {formatPace(adjPace)} {paceUnit}
                  </td>
                  <td className="py-1.5 tabular-nums">
                    {adjSpeed.toFixed(2)} {speedUnit}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        ) : null}
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}