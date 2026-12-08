import type { ReactNode } from 'react';
import type { ShapeId } from './types';

const stroke = '#163c43';
const muted = '#64748b';

function SvgShell({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <svg
      viewBox="0 0 160 120"
      className="h-28 w-full max-w-[11rem] text-accent"
      role="img"
      aria-label={label}
    >
      {children}
    </svg>
  );
}

export function ShapeDiagram({ shape }: { shape: ShapeId }) {
  switch (shape) {
    case 'rectangle':
      return (
        <SvgShell label="Rectangle diagram">
          <rect x="30" y="25" width="100" height="70" fill="none" stroke={stroke} strokeWidth="2" />
          <text x="80" y="18" textAnchor="middle" fontSize="10" fill={muted}>
            Length
          </text>
          <text x="18" y="65" textAnchor="middle" fontSize="10" fill={muted} transform="rotate(-90 18 65)">
            Width
          </text>
        </SvgShell>
      );
    case 'rectangleBorder':
      return (
        <SvgShell label="Rectangle border diagram">
          <rect x="25" y="20" width="110" height="80" fill="none" stroke={stroke} strokeWidth="2" />
          <rect x="45" y="35" width="70" height="50" fill="none" stroke={stroke} strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="80" y="14" textAnchor="middle" fontSize="9" fill={muted}>
            Outer
          </text>
          <text x="80" y="112" textAnchor="middle" fontSize="9" fill={muted}>
            Border
          </text>
        </SvgShell>
      );
    case 'circle':
      return (
        <SvgShell label="Circle diagram">
          <circle cx="80" cy="60" r="40" fill="none" stroke={stroke} strokeWidth="2" />
          <line x1="40" y1="60" x2="120" y2="60" stroke={stroke} strokeWidth="1.5" />
          <text x="80" y="52" textAnchor="middle" fontSize="10" fill={muted}>
            Diameter
          </text>
        </SvgShell>
      );
    case 'ring':
      return (
        <SvgShell label="Ring diagram">
          <circle cx="80" cy="60" r="42" fill="none" stroke={stroke} strokeWidth="2" />
          <circle cx="80" cy="60" r="28" fill="none" stroke={stroke} strokeWidth="1.5" strokeDasharray="4 2" />
          <text x="80" y="14" textAnchor="middle" fontSize="9" fill={muted}>
            Outer Ø
          </text>
          <text x="80" y="112" textAnchor="middle" fontSize="9" fill={muted}>
            Border
          </text>
        </SvgShell>
      );
    case 'triangleEdges':
      return (
        <SvgShell label="Triangle edges diagram">
          <polygon points="80,18 30,100 130,100" fill="none" stroke={stroke} strokeWidth="2" />
          <text x="48" y="60" fontSize="10" fill={muted}>
            a
          </text>
          <text x="108" y="60" fontSize="10" fill={muted}>
            b
          </text>
          <text x="80" y="114" textAnchor="middle" fontSize="10" fill={muted}>
            c
          </text>
        </SvgShell>
      );
    case 'triangleBase':
      return (
        <SvgShell label="Triangle base height diagram">
          <polygon points="80,20 30,100 130,100" fill="none" stroke={stroke} strokeWidth="2" />
          <line x1="80" y1="20" x2="80" y2="100" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="88" y="65" fontSize="10" fill={muted}>
            h
          </text>
          <text x="80" y="114" textAnchor="middle" fontSize="10" fill={muted}>
            Base
          </text>
        </SvgShell>
      );
    case 'trapezoid':
      return (
        <SvgShell label="Trapezoid diagram">
          <polygon points="50,30 110,30 135,95 25,95" fill="none" stroke={stroke} strokeWidth="2" />
          <line x1="80" y1="30" x2="80" y2="95" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="80" y="22" textAnchor="middle" fontSize="9" fill={muted}>
            b₁
          </text>
          <text x="80" y="112" textAnchor="middle" fontSize="9" fill={muted}>
            b₂
          </text>
          <text x="88" y="65" fontSize="9" fill={muted}>
            h
          </text>
        </SvgShell>
      );
    case 'sector':
      return (
        <SvgShell label="Sector diagram">
          <path
            d="M80 60 L120 60 A40 40 0 0 0 80 20 Z"
            fill="none"
            stroke={stroke}
            strokeWidth="2"
          />
          <text x="105" y="42" fontSize="9" fill={muted}>
            θ
          </text>
          <text x="100" y="72" fontSize="9" fill={muted}>
            r
          </text>
        </SvgShell>
      );
    case 'parallelogram':
      return (
        <SvgShell label="Parallelogram diagram">
          <polygon points="40,90 110,90 135,30 65,30" fill="none" stroke={stroke} strokeWidth="2" />
          <line x1="65" y1="30" x2="65" y2="90" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="75" y="65" fontSize="10" fill={muted}>
            h
          </text>
          <text x="75" y="112" textAnchor="middle" fontSize="10" fill={muted}>
            Base
          </text>
        </SvgShell>
      );
  }
}
