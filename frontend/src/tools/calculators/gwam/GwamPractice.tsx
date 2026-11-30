'use client';

import * as React from 'react';
import { roundN } from './calculation';

const PASSAGE =
  'The quick brown fox jumps over the lazy dog. Practice steady rhythm and light keystrokes. Accuracy first, then speed will follow with consistent daily drills.';

const DURATIONS = [
  { label: '30 sec', ms: 30_000 },
  { label: '1 min', ms: 60_000 },
  { label: '2 min', ms: 120_000 },
  { label: '5 min', ms: 300_000 },
] as const;

/**
 * Optional practice panel — character-level accuracy vs target passage.
 * Not a certified typing test. Manual GWAM calculator remains primary.
 */
export function GwamPractice() {
  const [open, setOpen] = React.useState(false);
  const [durationMs, setDurationMs] = React.useState(60_000);
  const [typed, setTyped] = React.useState('');
  const [startedAt, setStartedAt] = React.useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = React.useState(0);
  const [finished, setFinished] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  const stop = React.useCallback(() => {
    if (timerRef.current != null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setFinished(true);
  }, []);

  React.useEffect(() => {
    return () => {
      if (timerRef.current != null) window.clearInterval(timerRef.current);
    };
  }, []);

  const restart = () => {
    if (timerRef.current != null) window.clearInterval(timerRef.current);
    timerRef.current = null;
    setTyped('');
    setStartedAt(null);
    setElapsedMs(0);
    setFinished(false);
  };

  const onChange = (value: string) => {
    if (finished) return;
    if (startedAt === null) {
      const t0 = performance.now();
      setStartedAt(t0);
      timerRef.current = window.setInterval(() => {
        const now = performance.now();
        const e = now - t0;
        setElapsedMs(e);
        if (e >= durationMs) {
          setElapsedMs(durationMs);
          stop();
        }
      }, 100);
    }
    setTyped(value.slice(0, PASSAGE.length + 40));
  };

  const seconds = Math.max(elapsedMs, startedAt ? 1 : 0) / 1000;
  const chars = typed.length;
  const standardWords = chars / 5;
  let correct = 0;
  for (let i = 0; i < typed.length && i < PASSAGE.length; i++) {
    if (typed[i] === PASSAGE[i]) correct++;
  }
  const charErrors = Math.max(0, typed.length - correct);
  const minutes = seconds / 60;
  const liveGwam = minutes > 0 ? standardWords / minutes : 0;
  const liveNet =
    minutes > 0 ? Math.max(0, standardWords - charErrors / 5) / minutes : 0;
  const accuracy =
    chars > 0 ? (correct / Math.min(typed.length, PASSAGE.length || 1)) * 100 : null;

  return (
    <div className="rounded-xl border border-border bg-muted/10 px-3 py-3 sm:px-4">
      <button
        type="button"
        className="flex w-full items-center justify-between text-sm font-semibold text-accent"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
      >
        Practice your typing speed
        <span aria-hidden>{open ? '−' : '+'}</span>
      </button>
      {open ? (
        <div className="mt-3 space-y-3">
          <p className="text-xs text-muted-foreground">
            Optional practice only. Uses standardized words (characters ÷ 5) and
            character-level accuracy against the passage—not a certified exam.
          </p>
          <div className="flex flex-wrap gap-2">
            {DURATIONS.map((d) => (
              <button
                key={d.ms}
                type="button"
                disabled={startedAt !== null && !finished}
                className={`rounded-lg border px-2.5 py-1.5 text-xs ${
                  durationMs === d.ms
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border'
                }`}
                onClick={() => {
                  restart();
                  setDurationMs(d.ms);
                }}
              >
                {d.label}
              </button>
            ))}
          </div>
          <p className="rounded-lg border border-border bg-white p-3 text-sm leading-relaxed text-accent">
            {PASSAGE}
          </p>
          <textarea
            className="min-h-[88px] w-full rounded-lg border border-border bg-white p-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={typed}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Start typing here…"
            disabled={finished}
            aria-label="Practice typing area"
          />
          <div className="flex flex-wrap gap-3 text-xs text-accent">
            <span>
              Time:{' '}
              <strong className="tabular-nums">
                {roundN(Math.min(elapsedMs, durationMs) / 1000, 1)}s
              </strong>
            </span>
            <span>
              Live GWAM:{' '}
              <strong className="tabular-nums">{roundN(liveGwam, 1)}</strong>
            </span>
            <span>
              Net (approx):{' '}
              <strong className="tabular-nums">{roundN(liveNet, 1)}</strong>
            </span>
            <span>
              Char accuracy:{' '}
              <strong className="tabular-nums">
                {accuracy !== null ? `${roundN(accuracy, 1)}%` : '—'}
              </strong>
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold"
              onClick={stop}
              disabled={startedAt === null || finished}
            >
              Stop
            </button>
            <button
              type="button"
              className="rounded-lg border border-border px-3 py-1.5 text-xs font-semibold"
              onClick={restart}
            >
              Restart
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
