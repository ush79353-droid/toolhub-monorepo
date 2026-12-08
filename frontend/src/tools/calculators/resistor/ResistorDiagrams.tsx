import { COLOR_META, bandColorsForDisplay } from './calculation';
import type { ColorCodeInput, ResistorColor } from './types';

export function ResistorBodyIllustration({ input }: { input: ColorCodeInput }) {
  const bands = bandColorsForDisplay(input);
  const width = 220;
  const height = 56;
  const bodyX = 28;
  const bodyW = 164;
  const bandW = 10;
  const gap = (bodyW - bands.length * bandW) / (bands.length + 1);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-14 w-full max-w-sm"
      role="img"
      aria-label={`Resistor with bands: ${bands.map((b) => COLOR_META[b].label).join(', ')}`}
    >
      <line
        x1="4"
        y1={height / 2}
        x2={bodyX}
        y2={height / 2}
        stroke="#64748b"
        strokeWidth="3"
      />
      <line
        x1={bodyX + bodyW}
        y1={height / 2}
        x2={width - 4}
        y2={height / 2}
        stroke="#64748b"
        strokeWidth="3"
      />
      <rect
        x={bodyX}
        y="12"
        width={bodyW}
        height="32"
        rx="10"
        fill="#F5E6C8"
        stroke="#D6C3A0"
      />
      {bands.map((color, i) => {
        const x = bodyX + gap + i * (bandW + gap);
        return (
          <rect
            key={`${color}-${i}`}
            x={x}
            y="12"
            width={bandW}
            height="32"
            fill={COLOR_META[color].hex}
            stroke={color === 'white' || color === 'none' ? '#94a3b8' : 'none'}
          />
        );
      })}
    </svg>
  );
}

export function ParallelCircuitDiagram() {
  return (
    <svg
      viewBox="0 0 280 120"
      className="mt-3 h-28 w-full max-w-md"
      role="img"
      aria-label="Three resistors in parallel between positive and negative rails"
    >
      <line x1="40" y1="20" x2="40" y2="100" stroke="#163C43" strokeWidth="2" />
      <line x1="240" y1="20" x2="240" y2="100" stroke="#163C43" strokeWidth="2" />
      <text x="20" y="16" className="fill-accent text-[10px]">
        +
      </text>
      <text x="248" y="16" className="fill-accent text-[10px]">
        −
      </text>
      {[35, 60, 85].map((y, i) => (
        <g key={y}>
          <line x1="40" y1={y} x2="90" y2={y} stroke="#163C43" strokeWidth="2" />
          <rect
            x="90"
            y={y - 8}
            width="100"
            height="16"
            rx="2"
            fill="none"
            stroke="#163C43"
            strokeWidth="2"
          />
          <text x="125" y={y + 4} className="fill-accent text-[10px]">
            R{i + 1}
          </text>
          <line
            x1="190"
            y1={y}
            x2="240"
            y2={y}
            stroke="#163C43"
            strokeWidth="2"
          />
        </g>
      ))}
    </svg>
  );
}

export function SeriesCircuitDiagram() {
  return (
    <svg
      viewBox="0 0 320 80"
      className="mt-3 h-20 w-full max-w-md"
      role="img"
      aria-label="Three resistors in series"
    >
      <text x="8" y="28" className="fill-accent text-[10px]">
        +
      </text>
      <line x1="20" y1="40" x2="50" y2="40" stroke="#163C43" strokeWidth="2" />
      {[50, 130, 210].map((x, i) => (
        <g key={x}>
          <rect
            x={x}
            y="32"
            width="60"
            height="16"
            rx="2"
            fill="none"
            stroke="#163C43"
            strokeWidth="2"
          />
          <text x={x + 20} y="28" className="fill-accent text-[10px]">
            R{i + 1}
          </text>
          <line
            x1={x + 60}
            y1="40"
            x2={x + 80}
            y2="40"
            stroke="#163C43"
            strokeWidth="2"
          />
        </g>
      ))}
      <text x="300" y="28" className="fill-accent text-[10px]">
        −
      </text>
    </svg>
  );
}

export function ColorSwatch({
  color,
  selected,
  onSelect,
  name,
}: {
  color: ResistorColor;
  selected: boolean;
  onSelect: () => void;
  name: string;
}) {
  const meta = COLOR_META[color];
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={meta.label}
      name={name}
      onClick={onSelect}
      className={`flex h-9 items-center gap-1.5 rounded-lg border px-2 text-xs ${
        selected
          ? 'border-accent ring-2 ring-ring'
          : 'border-border hover:bg-muted/20'
      }`}
    >
      <span
        className="inline-block h-4 w-4 rounded-full border border-black/10"
        style={{ backgroundColor: meta.hex }}
        aria-hidden
      />
      <span className="text-accent">{meta.label}</span>
    </button>
  );
}
