import type { NinetyMinuteSleepCycleResult } from './types';

interface Props {
  result: NinetyMinuteSleepCycleResult | null;
}

function SuggestionList({
  title,
  emptyHint,
  items,
  timeCaption,
}: {
  title: string;
  emptyHint: string;
  items: NinetyMinuteSleepCycleResult['wakeSuggestions'];
  timeCaption: string;
}) {
  return (
    <div className="space-y-2.5">
      <h3 className="text-sm font-semibold text-accent">{title}</h3>
      {items.length === 0 ? (
        <p className="text-xs text-muted-foreground">{emptyHint}</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={`${title}-${item.cycles}`}
              className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-border bg-muted/20 px-3 py-2"
            >
              <div>
                <p className="text-base font-semibold tabular-nums text-accent">
                  {item.timeLabel}
                </p>
                <p className="text-xs text-muted-foreground">{timeCaption}</p>
              </div>
              <p className="text-xs text-muted-foreground">
                {item.cycles} cycles · {item.sleepMinutes} min sleep
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function NinetyMinuteSleepCycleResults({ result }: Props) {
  if (!result) return null;

  return (
    <div className="space-y-5">
      <SuggestionList
        title="Your wake-up times"
        emptyHint="Select a sleeping time to see recommended wake-up times."
        items={result.wakeSuggestions}
        timeCaption="Suggested wake-up"
      />
      <SuggestionList
        title="Your sleeping times"
        emptyHint="Select a waking-up time to see recommended bedtimes."
        items={result.bedtimeSuggestions}
        timeCaption="Suggested bedtime"
      />
      {result.mortality ? (
        <div className="rounded-lg border border-border bg-muted/15 px-3 py-2.5 text-sm text-accent">
          <p className="font-semibold">
            {result.mortality.percentIncrease === 0
              ? 'No added premature-mortality association vs 7 hours/night (reference).'
              : `About ${result.mortality.percentIncrease}% higher all-cause mortality association vs sleeping 7 hours/night (RR ${result.mortality.relativeRisk.toFixed(2)}).`}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Based on average {result.mortality.hours} hours of nighttime sleep.
            Population association only — not a personal prognosis.
          </p>
        </div>
      ) : null}
      <p className="text-xs leading-relaxed text-muted-foreground">
        {result.disclaimer}
      </p>
    </div>
  );
}
