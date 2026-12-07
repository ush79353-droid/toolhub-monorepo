'use client';

const WHITE_LABELS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;
const WHITE_PC = [0, 2, 4, 5, 7, 9, 11] as const;
const BLACK_AFTER_WHITE = [0, 1, null, 3, null, 5, 6] as const; // index in whites → black pc or null

interface Props {
  pitchClasses: readonly number[];
  rootPc?: number;
}

/** One-octave piano highlighting scale pitch classes. */
export function ScalePiano({ pitchClasses, rootPc }: Props) {
  const active = new Set(pitchClasses.map((p) => ((p % 12) + 12) % 12));
  const root = rootPc != null ? ((rootPc % 12) + 12) % 12 : null;

  return (
    <div className="w-full overflow-x-auto">
      <div
        className="relative mx-auto h-24 min-w-[16rem] max-w-md rounded-lg border border-border bg-white"
        role="img"
        aria-label="Piano highlighting scale notes"
      >
        <div className="absolute inset-0 flex">
          {WHITE_LABELS.map((label, i) => {
            const pc = WHITE_PC[i]!;
            const on = active.has(pc);
            const isRoot = root === pc;
            return (
              <div
                key={label}
                className={`relative flex flex-1 flex-col justify-end border-r border-border pb-1 text-center text-[10px] last:border-r-0 ${
                  on
                    ? isRoot
                      ? 'bg-primary/30 font-semibold text-primary'
                      : 'bg-sky-100 font-medium text-sky-950'
                    : 'bg-white text-muted-foreground'
                }`}
              >
                {label}
              </div>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[55%]">
          {WHITE_LABELS.map((_, i) => {
            const blackPc = BLACK_AFTER_WHITE[i];
            if (blackPc == null) return null;
            const on = active.has(blackPc);
            const isRoot = root === blackPc;
            const left = ((i + 1) / 7) * 100 - 100 / 14;
            return (
              <div
                key={blackPc}
                className={`absolute top-0 z-10 h-full w-[8%] rounded-b-sm border border-black/40 ${
                  on
                    ? isRoot
                      ? 'bg-primary'
                      : 'bg-sky-600'
                    : 'bg-zinc-900'
                }`}
                style={{ left: `${left}%` }}
              />
            );
          })}
        </div>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">
        Highlighted keys are scale pitch classes (root emphasized).
      </p>
    </div>
  );
}
