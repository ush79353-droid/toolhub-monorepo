import { HeightPercentileChart } from './HeightPercentileChart';
import type { HeightPercentileResult } from './types';

interface HeightPercentileResultsProps {
  result: HeightPercentileResult | null;
}

function measurementLabel(mode: 'length' | 'height'): string {
  return mode === 'length' ? 'Recumbent length' : 'Standing height';
}

export function HeightPercentileResults({
  result,
}: HeightPercentileResultsProps) {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
      <h3 className="text-[15px] font-semibold text-accent">Results</h3>
      <p className="mt-1 text-xs italic text-muted-foreground">
        {result?.sourceLabel ??
          "This tool is based on WHO's child growth standards."}
      </p>

      {result ? (
        <div className="mt-3 space-y-4">
          <div>
            <p className="text-2xl font-semibold tabular-nums text-accent">
              {result.formattedPercentile}
              <span className="ml-1 text-base font-medium text-muted-foreground">
                percentile
              </span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your child&apos;s {result.measurementMode} is in the{' '}
              <span className="font-medium tabular-nums text-accent">
                {result.formattedPercentile}
              </span>
              th percentile for age and sex (WHO reference).
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
            <div>
              <dt className="text-muted-foreground">
                {measurementLabel(result.measurementMode)}
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.formattedHeightCm} cm
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">z-score</dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.formattedZScore}
              </dd>
            </div>
            <div className="col-span-2">
              <dt className="text-muted-foreground">
                WHO median length/height (same age/sex)
              </dt>
              <dd className="font-medium tabular-nums text-accent">
                {result.formattedMedian} cm
              </dd>
            </div>
          </dl>

          <HeightPercentileChart result={result} />

          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          Enter age and height or length to see the percentile.
        </p>
      )}
    </div>
  );
}