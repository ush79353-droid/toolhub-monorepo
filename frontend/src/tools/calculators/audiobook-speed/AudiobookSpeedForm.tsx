'use client';

import type {
  AudiobookSpeedFieldErrors,
  AudiobookSpeedInput,
  AudiobookSpeedResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm font-medium tabular-nums text-accent outline-none';
const sectionClass =
  'rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4';
const suffixClass =
  'pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs font-medium text-muted-foreground';
const cardClass =
  'space-y-4 rounded-2xl border border-border bg-white p-4 shadow-sm sm:p-5';

interface Props {
  input: AudiobookSpeedInput;
  errors: AudiobookSpeedFieldErrors;
  result: AudiobookSpeedResult | null;
  onChange: (next: AudiobookSpeedInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function AudiobookSpeedForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<AudiobookSpeedInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-5">
      <div className={cardClass}>
        <div>
          <h3 className="text-[15px] font-semibold text-accent">Audiobook</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Enter original length in hours and playback speed (for example
            1.5×).
          </p>
        </div>
        {errors.form ? <FieldError message={errors.form} /> : null}
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="abs-length">
                Audiobook length (h)
              </label>
              <div className="relative">
                <input
                  id="abs-length"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-12`}
                  value={input.audiobookLength}
                  placeholder="10"
                  onChange={(e) => set({ audiobookLength: e.target.value })}
                  aria-invalid={Boolean(errors.audiobookLength)}
                />
                <span className={suffixClass}>hrs</span>
              </div>
              <FieldError message={errors.audiobookLength} />
            </div>
            <div>
              <label className={labelClass} htmlFor="abs-speed">
                Playback speed
              </label>
              <div className="relative">
                <input
                  id="abs-speed"
                  type="text"
                  inputMode="decimal"
                  className={`${inputClass} pr-10`}
                  value={input.playbackSpeed}
                  placeholder="1.5"
                  onChange={(e) => set({ playbackSpeed: e.target.value })}
                  aria-invalid={Boolean(errors.playbackSpeed)}
                />
                <span className={suffixClass}>×</span>
              </div>
              <FieldError message={errors.playbackSpeed} />
            </div>
          </div>
        </div>
      </div>

      <div className={cardClass} aria-live="polite">
        <div>
          <h3 className="text-[15px] font-semibold text-accent">
            Listening time
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Results update automatically as you change length or speed.
          </p>
        </div>
        <div className={sectionClass}>
          <div className="space-y-3">
            <div>
              <label className={labelClass} htmlFor="abs-listen">
                Total listening time
              </label>
              <input
                id="abs-listen"
                type="text"
                className={outputClass}
                value={result?.formattedListeningDuration ?? ''}
                placeholder="—"
                readOnly
                tabIndex={0}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="abs-saved">
                {result?.isExtraTime
                  ? 'Extra listening time'
                  : 'Listening time saved'}
              </label>
              <input
                id="abs-saved"
                type="text"
                className={outputClass}
                value={
                  result
                    ? result.isExtraTime
                      ? formatAbsSaved(result)
                      : result.formattedTimeSaved
                    : ''
                }
                placeholder="—"
                readOnly
                tabIndex={0}
              />
            </div>
            {result ? (
              <p className="text-sm text-muted-foreground">
                {result.isExtraTime ? 'Extra vs 1×: ' : 'Time saved: '}
                <strong className="text-accent">
                  {result.formattedPercentage}
                </strong>
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">
                Enter length and speed to see listening time and savings.
              </p>
            )}
          </div>
        </div>
        <div
          className="rounded-xl border border-sky-200 bg-sky-50 px-3 py-3 text-sm text-sky-950"
          role="note"
        >
          Check out how to use this calculator in the guide—T = L ÷ S, and time
          saved is L − T.
        </div>
        {result ? (
          <>
            <p className="text-xs text-muted-foreground">{result.modelNote}</p>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}

function formatAbsSaved(result: AudiobookSpeedResult): string {
  return result.formattedTimeSaved.replace(/^−/, '') || result.formattedTimeSaved;
}
