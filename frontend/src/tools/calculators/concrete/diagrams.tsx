/** Technical line diagrams for concrete modules (original SVG). */

const stroke = '#163C43';
const muted = '#6B8A90';

export function SlabDiagram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 140"
      className={className}
      role="img"
      aria-label="Rectangular slab with length width and height"
    >
      <polygon
        points="40,90 140,90 170,50 70,50"
        fill="#E8F4F2"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <polygon
        points="140,90 170,50 170,80 140,120"
        fill="#D5EAE6"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <polygon
        points="40,90 140,90 140,120 40,120"
        fill="#C5E0DB"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <text x="90" y="132" fill={muted} fontSize="11">
        l
      </text>
      <text x="18" y="108" fill={muted} fontSize="11">
        w
      </text>
      <text x="175" y="70" fill={muted} fontSize="11">
        h
      </text>
    </svg>
  );
}

export function CylinderDiagram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      role="img"
      aria-label="Cylinder with diameter and height"
    >
      <ellipse
        cx="80"
        cy="36"
        rx="48"
        ry="16"
        fill="#E8F4F2"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path
        d="M32 36 V120 C32 136 128 136 128 120 V36"
        fill="#D5EAE6"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <ellipse
        cx="80"
        cy="120"
        rx="48"
        ry="16"
        fill="#C5E0DB"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <line
        x1="32"
        y1="36"
        x2="128"
        y2="36"
        stroke={muted}
        strokeDasharray="3 2"
      />
      <text x="72" y="28" fill={muted} fontSize="11">
        d
      </text>
      <text x="134" y="84" fill={muted} fontSize="11">
        h
      </text>
    </svg>
  );
}

export function TubeDiagram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      role="img"
      aria-label="Hollow tube with outer and inner diameters"
    >
      <ellipse
        cx="80"
        cy="36"
        rx="50"
        ry="16"
        fill="#E8F4F2"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <ellipse
        cx="80"
        cy="36"
        rx="30"
        ry="10"
        fill="#fff"
        stroke={stroke}
        strokeWidth="1.2"
      />
      <path
        d="M30 36 V118 C30 136 130 136 130 118 V36"
        fill="#D5EAE6"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <path
        d="M50 36 V118 C50 128 110 128 110 118 V36"
        fill="#fff"
        stroke={stroke}
        strokeWidth="1.2"
      />
      <ellipse
        cx="80"
        cy="118"
        rx="50"
        ry="16"
        fill="#C5E0DB"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <ellipse
        cx="80"
        cy="118"
        rx="30"
        ry="10"
        fill="#fff"
        stroke={stroke}
        strokeWidth="1.2"
      />
      <text x="68" y="22" fill={muted} fontSize="10">
        d1
      </text>
      <text x="72" y="40" fill={muted} fontSize="9">
        d2
      </text>
      <text x="136" y="84" fill={muted} fontSize="11">
        h
      </text>
    </svg>
  );
}

export function CurbDiagram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 120"
      className={className}
      role="img"
      aria-label="Curb and gutter L-shaped cross section"
    >
      {/* horizontal flag / gutter */}
      <rect
        x="40"
        y="70"
        width="120"
        height="22"
        fill="#D5EAE6"
        stroke={stroke}
        strokeWidth="1.5"
      />
      {/* vertical curb stem */}
      <rect
        x="40"
        y="30"
        width="28"
        height="40"
        fill="#E8F4F2"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <text x="46" y="24" fill={muted} fontSize="9">
        curb h
      </text>
      <text x="12" y="55" fill={muted} fontSize="9">
        cd
      </text>
      <text x="100" y="66" fill={muted} fontSize="9">
        gutter w
      </text>
      <text x="165" y="84" fill={muted} fontSize="9">
        ft
      </text>
      <text x="88" y="110" fill={muted} fontSize="9">
        length →
      </text>
    </svg>
  );
}

export function StairsDiagram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 130"
      className={className}
      role="img"
      aria-label="Concrete stairs with run rise width and platform"
    >
      <path
        d="M20 100 H50 V80 H80 V60 H110 V40 H140 V100 Z"
        fill="#E8F4F2"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <rect
        x="140"
        y="40"
        width="18"
        height="60"
        fill="#C5E0DB"
        stroke={stroke}
        strokeWidth="1.5"
      />
      <text x="55" y="96" fill={muted} fontSize="9">
        run
      </text>
      <text x="28" y="72" fill={muted} fontSize="9">
        rise
      </text>
      <text x="148" y="36" fill={muted} fontSize="9">
        pd
      </text>
      <text x="70" y="120" fill={muted} fontSize="9">
        width ⊙ · N risers
      </text>
    </svg>
  );
}
