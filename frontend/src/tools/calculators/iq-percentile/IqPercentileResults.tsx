import { IqPercentileChart } from './IqPercentileChart';
import type { IqPercentileResult } from './types';

interface Props {
  result: IqPercentileResult | null;
}

export function IqPercentileResults({ result }: Props) {
  return (
    <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
      <h3 className="text-[15px] font-semibold text-accent">Results</h3>
      <p className="mt-1 text-xs italic text-muted-foreground">
        {result?.methodNote ?? 'Gaussian IQ model (μ = 100).'}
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
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {result.explanationSentence}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              z-score:{' '}
              <span className="font-medium tabular-nums text-accent">
                {result.formattedZScore}
              </span>{' '}
              (σ = {result.standardDeviation})
            </p>
          </div>

          <IqPercentileChart result={result} />

          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : (
        <p className="mt-2 text-sm text-muted-foreground">
          Enter an IQ score to see the percentile on this normal model.
        </p>
      )}
    </div>
  );
}