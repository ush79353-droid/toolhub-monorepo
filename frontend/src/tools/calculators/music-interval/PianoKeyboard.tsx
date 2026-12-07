'use client';

const WHITE_PC = [0, 2, 4, 5, 7, 9, 11] as const;
const BLACK_PC = [1, 3, 6, 8, 10] as const;
const WHITE_LABELS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;

function isBlack(pc: number): boolean {
  return BLACK_PC.includes(pc as (typeof BLACK_PC)[number]);
}

interface Props {
  /** Absolute pitch numbers (octave*12+pc). */
  firstPitch: number | null;
  secondPitch: number | null;
  /** Lowest octave to draw (inclusive). */
  startOctave?: number;
  /** Number of octaves to show. */
  octaveCount?: number;
  className?: string;
}

/** Multi-octave piano with highlighted endpoints. */
export function PianoKeyboard({
  firstPitch,
  secondPitch,
  startOctave = 3,
  octaveCount = 3,
  className = '',
}: Props) {
  const low = startOctave * 12;
  const high = (startOctave + octaveCount) * 12 - 1;

  const inRange = (p: number | null) =>
    p != null && p >= low && p <= high;

  const first = inRange(firstPitch) ? firstPitch : null;
  const second = inRange(secondPitch) ? secondPitch : null;

  const whites: { pitch: number; label: string }[] = [];
  for (let oct = startOctave; oct < startOctave + octaveCount; oct++) {
    for (let i = 0; i < WHITE_PC.length; i++) {
      const pc = WHITE_PC[i]!;
      whites.push({ pitch: oct * 12 + pc, label: `${WHITE_LABELS[i]}${oct}` });
    }
  }

  const whiteWidth = 100 / whites.length;

  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      <div
        className="relative mx-auto h-28 min-w-[20rem] max-w-full rounded-lg border border-border bg-white"
        role="img"
        aria-label="Piano keyboard highlighting selected notes"
      >
        <div className="absolute inset-0 flex">
          {whites.map((w) => {
            const on =
              w.pitch === first || w.pitch === second;
            const isStart = w.pitch === first;
            const isEnd = w.pitch === second;
            return (
              <div
                key={w.pitch}
                className={`relative flex flex-1 flex-col justify-end border-r border-border px-0.5 pb-1 text-center text-[9px] last:border-r-0 sm:text-[10px] ${
                  on
                    ? isStart && isEnd
                      ? 'bg-primary/30 font-semibold text-primary'
                      : isStart
                        ? 'bg-sky-200 font-semibold text-sky-950'
                        : 'bg-amber-200 font-semibold text-amber-950'
                    : 'bg-white text-muted-foreground'
                }`}
                style={{ width: `${whiteWidth}%` }}
                title={w.label}
              >
                {w.label}
              </div>
            );
          })}
        </div>
        {/* Black keys */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[58%]">
          {whites.map((w, wi) => {
            const pc = w.pitch % 12;
            // Black key sits after C,D,F,G,A whites (not after E,B)
            if (pc === 4 || pc === 11) return null;
            const nextPc = (pc + 1) % 12;
            if (!isBlack(nextPc)) return null;
            const blackPitch = w.pitch - pc + nextPc;
            if (blackPitch > high) return null;
            const on = blackPitch === first || blackPitch === second;
            const isStart = blackPitch === first;
            const left = ((wi + 1) / whites.length) * 100 - whiteWidth * 0.35;
            return (
              <div
                key={`b${blackPitch}`}
                className={`absolute top-0 z-10 h-full w-[2.2%] min-w-[0.55rem] rounded-b-sm border border-black/40 ${
                  on
                    ? isStart
                      ? 'bg-sky-500'
                      : 'bg-amber-500'
                    : 'bg-zinc-900'
                }`}
                style={{ left: `${left}%` }}
                title={`pc ${nextPc}`}
              />
            );
          })}
        </div>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">
        Blue = first note · Amber = second note
        {first != null || second != null
          ? ''
          : ' (selected pitches outside this range are omitted)'}
      </p>
    </div>
  );
}
