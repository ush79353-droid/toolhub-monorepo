'use client';

const WHITE_PC = [0, 2, 4, 5, 7, 9, 11] as const;
const BLACK_PC = [1, 3, 6, 8, 10] as const;
const WHITE_LABELS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const;

function isBlack(pc: number): boolean {
  return BLACK_PC.includes(pc as (typeof BLACK_PC)[number]);
}

interface Props {
  lowMidi: number | null;
  highMidi: number | null;
  startOctave?: number;
  octaveCount?: number;
  onSelectMidi?: (midi: number) => void;
  className?: string;
}

/** Multi-octave piano with full range highlight + endpoint markers. */
export function VocalPiano({
  lowMidi,
  highMidi,
  startOctave = 2,
  octaveCount = 5,
  onSelectMidi,
  className = '',
}: Props) {
  const lowBound = startOctave * 12;
  const highBound = (startOctave + octaveCount) * 12 - 1;

  const whites: { pitch: number; label: string }[] = [];
  for (let oct = startOctave; oct < startOctave + octaveCount; oct++) {
    for (let i = 0; i < WHITE_PC.length; i++) {
      const pc = WHITE_PC[i]!;
      whites.push({
        pitch: oct * 12 + pc,
        label: `${WHITE_LABELS[i]}${oct}`,
      });
    }
  }

  const inSpan = (p: number) =>
    lowMidi != null &&
    highMidi != null &&
    p >= lowMidi &&
    p <= highMidi;

  const whiteWidth = 100 / whites.length;

  return (
    <div className={`w-full overflow-x-auto ${className}`}>
      <div
        className="relative mx-auto h-28 min-w-[28rem] max-w-full rounded-lg border border-border bg-white"
        role="img"
        aria-label="Piano keyboard highlighting selected vocal range"
      >
        <div className="absolute inset-0 flex">
          {whites.map((w) => {
            const span = inSpan(w.pitch);
            const isLow = w.pitch === lowMidi;
            const isHigh = w.pitch === highMidi;
            return (
              <button
                type="button"
                key={w.pitch}
                className={`relative flex flex-1 flex-col justify-end border-r border-border px-0.5 pb-1 text-center text-[8px] last:border-r-0 sm:text-[9px] ${
                  isLow
                    ? 'bg-sky-300 font-semibold text-sky-950'
                    : isHigh
                      ? 'bg-amber-300 font-semibold text-amber-950'
                      : span
                        ? 'bg-primary/20 text-accent'
                        : 'bg-white text-muted-foreground'
                }`}
                style={{ width: `${whiteWidth}%` }}
                title={w.label}
                onClick={() => onSelectMidi?.(w.pitch)}
              >
                {w.label.startsWith('C') ? w.label : ''}
              </button>
            );
          })}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[58%]">
          {whites.map((w, wi) => {
            const pc = w.pitch % 12;
            if (pc === 4 || pc === 11) return null;
            const nextPc = (pc + 1) % 12;
            if (!isBlack(nextPc)) return null;
            const blackPitch = w.pitch - pc + nextPc;
            if (blackPitch > highBound || blackPitch < lowBound) return null;
            const span = inSpan(blackPitch);
            const isLow = blackPitch === lowMidi;
            const isHigh = blackPitch === highMidi;
            const left = ((wi + 1) / whites.length) * 100 - whiteWidth * 0.35;
            return (
              <button
                type="button"
                key={`b${blackPitch}`}
                className={`pointer-events-auto absolute top-0 z-10 h-full w-[2.1%] min-w-[0.5rem] rounded-b-sm border border-black/40 ${
                  isLow
                    ? 'bg-sky-500'
                    : isHigh
                      ? 'bg-amber-500'
                      : span
                        ? 'bg-primary'
                        : 'bg-zinc-900'
                }`}
                style={{ left: `${left}%` }}
                title={`MIDI ${blackPitch}`}
                onClick={() => onSelectMidi?.(blackPitch)}
              />
            );
          })}
        </div>
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">
        Blue = lowest · Amber = highest · Tint = notes in range
      </p>
    </div>
  );
}
