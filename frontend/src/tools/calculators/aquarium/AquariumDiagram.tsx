import type { AquariumShape } from './types';

const stroke = '#163c43';
const fill = 'rgba(56, 189, 248, 0.18)';

export function AquariumDiagram({ shape }: { shape: AquariumShape }) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-border bg-muted/15 px-2 py-3"
      role="img"
      aria-label={`Technical diagram of a ${shape.replace(/-/g, ' ')} aquarium`}
    >
      <svg
        viewBox="0 0 280 160"
        className="mx-auto h-auto w-full max-w-sm"
        aria-hidden="true"
      >
        {shape === 'rectangular' ? <Rectangular /> : null}
        {shape === 'cube' ? <Cube /> : null}
        {shape === 'bow-front' ? <BowFront /> : null}
        {shape === 'corner-bow-front' ? <CornerBow /> : null}
        {shape === 'cylinder' ? <Cylinder /> : null}
        {shape === 'half-cylinder' ? <HalfCylinder /> : null}
        {shape === 'quarter-cylinder' ? <QuarterCylinder /> : null}
      </svg>
    </div>
  );
}

function Rectangular() {
  return (
    <g stroke={stroke} fill={fill} strokeWidth="1.6">
      <path d="M40 120 L120 120 L160 90 L80 90 Z" />
      <path d="M40 120 L40 50 L80 30 L80 90 Z" fill="rgba(56,189,248,0.1)" />
      <path d="M80 30 L160 30 L160 90 L80 90 Z" fill="rgba(56,189,248,0.25)" />
      <text x="90" y="145" fontSize="10" fill="#64748b">
        L × W × H
      </text>
    </g>
  );
}

function Cube() {
  return (
    <g stroke={stroke} fill={fill} strokeWidth="1.6">
      <path d="M70 115 L130 115 L160 90 L100 90 Z" />
      <path d="M70 115 L70 55 L100 35 L100 90 Z" fill="rgba(56,189,248,0.1)" />
      <path d="M100 35 L160 35 L160 90 L100 90 Z" fill="rgba(56,189,248,0.25)" />
      <text x="105" y="145" fontSize="10" fill="#64748b">
        a³
      </text>
    </g>
  );
}

function BowFront() {
  return (
    <g stroke={stroke} fill={fill} strokeWidth="1.6">
      <path d="M50 115 L140 115 L170 90 L90 90 Z" />
      <path d="M50 115 L50 55 L90 40 L90 90 Z" fill="rgba(56,189,248,0.1)" />
      <path
        d="M90 40 L155 40 Q195 70 155 90 L90 90 Z"
        fill="rgba(56,189,248,0.28)"
      />
      <text x="85" y="145" fontSize="10" fill="#64748b">
        rect + segment
      </text>
    </g>
  );
}

function CornerBow() {
  return (
    <g stroke={stroke} fill={fill} strokeWidth="1.6">
      <path d="M60 120 L60 40 L90 40" fill="none" />
      <path d="M60 120 L180 120" fill="none" />
      <path
        d="M90 40 A90 90 0 0 1 180 120 L60 120 L60 40 Z"
        fill="rgba(56,189,248,0.25)"
      />
      <text x="95" y="145" fontSize="10" fill="#64748b">
        π r² / 4 × H
      </text>
    </g>
  );
}

function Cylinder() {
  return (
    <g stroke={stroke} fill={fill} strokeWidth="1.6">
      <ellipse cx="140" cy="115" rx="55" ry="16" />
      <path d="M85 115 L85 45" fill="none" />
      <path d="M195 115 L195 45" fill="none" />
      <ellipse cx="140" cy="45" rx="55" ry="16" fill="rgba(56,189,248,0.3)" />
      <text x="115" y="145" fontSize="10" fill="#64748b">
        π r² h
      </text>
    </g>
  );
}

function HalfCylinder() {
  return (
    <g stroke={stroke} fill={fill} strokeWidth="1.6">
      <path d="M70 120 L70 50" fill="none" />
      <path
        d="M70 50 A70 70 0 0 1 70 120 Z"
        fill="rgba(56,189,248,0.25)"
      />
      <path d="M70 50 L70 120" fill="none" />
      <text x="100" y="145" fontSize="10" fill="#64748b">
        π r² h / 2
      </text>
    </g>
  );
}

function QuarterCylinder() {
  return (
    <g stroke={stroke} fill={fill} strokeWidth="1.6">
      <path d="M70 120 L70 50" fill="none" />
      <path d="M70 120 L160 120" fill="none" />
      <path
        d="M70 50 A70 70 0 0 1 160 120 L70 120 Z"
        fill="rgba(56,189,248,0.25)"
      />
      <text x="95" y="145" fontSize="10" fill="#64748b">
        π r² h / 4
      </text>
    </g>
  );
}
