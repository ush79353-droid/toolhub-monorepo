import type { SandboxShape } from './types';

const stroke = '#163c43';
const sand = 'rgba(234, 179, 8, 0.35)';
const sandDark = 'rgba(202, 138, 4, 0.45)';

export function SandboxDiagram({ shape }: { shape: SandboxShape }) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-border bg-muted/15 px-2 py-3"
      role="img"
      aria-label={`Diagram of a ${shape} sandbox`}
    >
      <svg
        viewBox="0 0 280 160"
        className="mx-auto h-auto w-full max-w-sm"
        aria-hidden="true"
      >
        {shape === 'round' ? <Round /> : null}
        {shape === 'rect' ? <Rect /> : null}
        {shape === 'pentagon' ? <Pentagon /> : null}
        {shape === 'hexagon' ? <Hexagon /> : null}
        {shape === 'custom' ? <Custom /> : null}
      </svg>
    </div>
  );
}

function Round() {
  return (
    <g stroke={stroke} strokeWidth="1.8">
      <circle cx="140" cy="78" r="52" fill={sand} />
      <line x1="140" y1="78" x2="192" y2="78" stroke="#b45309" strokeWidth="2" />
      <circle cx="140" cy="78" r="2.5" fill="#b45309" stroke="none" />
      <text x="158" y="72" fontSize="11" fill="#64748b">
        r
      </text>
      <text x="118" y="148" fontSize="10" fill="#64748b">
        Round · π r² h
      </text>
    </g>
  );
}

function Rect() {
  return (
    <g stroke={stroke} strokeWidth="1.8" fill={sand}>
      <rect x="60" y="40" width="160" height="90" rx="4" />
      <text x="130" y="88" fontSize="11" fill="#64748b" textAnchor="middle">
        L × W
      </text>
      <text x="100" y="148" fontSize="10" fill="#64748b">
        4-sided · L × W × h
      </text>
    </g>
  );
}

function Pentagon() {
  const pts = regularPolygon(140, 78, 55, 5, -Math.PI / 2);
  return (
    <g stroke={stroke} strokeWidth="1.8">
      <polygon points={pts} fill={sand} />
      <text x="95" y="148" fontSize="10" fill="#64748b">
        Regular pentagon · side s
      </text>
    </g>
  );
}

function Hexagon() {
  const pts = regularPolygon(140, 78, 55, 6, 0);
  return (
    <g stroke={stroke} strokeWidth="1.8">
      <polygon points={pts} fill={sandDark} />
      <text x="95" y="148" fontSize="10" fill="#64748b">
        Regular hexagon · side s
      </text>
    </g>
  );
}

function Custom() {
  return (
    <g stroke={stroke} strokeWidth="1.8">
      <path
        d="M70 50 L180 40 L210 100 L120 120 L55 95 Z"
        fill={sand}
      />
      <text x="105" y="148" fontSize="10" fill="#64748b">
        Custom · area A × h
      </text>
    </g>
  );
}

function regularPolygon(
  cx: number,
  cy: number,
  r: number,
  n: number,
  rot: number
): string {
  const parts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = rot + (i * 2 * Math.PI) / n;
    parts.push(`${cx + r * Math.cos(a)},${cy + r * Math.sin(a)}`);
  }
  return parts.join(' ');
}
