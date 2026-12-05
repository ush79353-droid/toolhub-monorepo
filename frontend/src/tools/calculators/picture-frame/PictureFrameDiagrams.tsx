'use client';

/** Lightweight SVG measurement diagrams for the guide / results. */

export function FrameStructureDiagram() {
  return (
    <svg
      viewBox="0 0 320 220"
      className="mx-auto h-auto w-full max-w-md rounded-xl border border-border bg-white"
      role="img"
      aria-label="Diagram of picture, mat opening, mat outer edge, and frame moulding layers"
    >
      <rect x="20" y="20" width="280" height="180" fill="#087E8B" opacity="0.85" />
      <rect x="48" y="42" width="224" height="136" fill="#E8F4F5" />
      <rect x="88" y="70" width="144" height="80" fill="#B8D4E8" />
      <text x="160" y="115" textAnchor="middle" className="fill-accent" fontSize="11">
        Picture
      </text>
      <text x="160" y="38" textAnchor="middle" fill="#fff" fontSize="10">
        Frame moulding
      </text>
      <text x="160" y="58" textAnchor="middle" className="fill-muted-foreground" fontSize="9">
        Mat
      </text>
    </svg>
  );
}

export function MatDimensionsDiagram() {
  return (
    <svg
      viewBox="0 0 320 240"
      className="mx-auto h-auto w-full max-w-md rounded-xl border border-border bg-white"
      role="img"
      aria-label="Diagram showing picture width and height inside mat margins making mat outer size"
    >
      <rect x="40" y="40" width="240" height="160" fill="none" stroke="#087E8B" strokeWidth="2" />
      <rect x="90" y="75" width="140" height="90" fill="#B8D4E8" stroke="#5B8DEE" />
      <text x="160" y="125" textAnchor="middle" className="fill-accent" fontSize="11">
        Picture
      </text>
      {/* Width arrow */}
      <line x1="90" y1="200" x2="230" y2="200" stroke="#163C43" strokeWidth="1" />
      <text x="160" y="216" textAnchor="middle" className="fill-muted-foreground" fontSize="9">
        W_picture
      </text>
      {/* Height arrow */}
      <line x1="30" y1="75" x2="30" y2="165" stroke="#163C43" strokeWidth="1" />
      <text
        x="18"
        y="125"
        textAnchor="middle"
        className="fill-muted-foreground"
        fontSize="9"
        transform="rotate(-90 18 125)"
      >
        H_picture
      </text>
      <text x="160" y="32" textAnchor="middle" className="fill-muted-foreground" fontSize="9">
        Mat outer = picture + margins
      </text>
    </svg>
  );
}

export function OuterFrameDiagram() {
  return (
    <svg
      viewBox="0 0 340 250"
      className="mx-auto h-auto w-full max-w-md rounded-xl border border-border bg-white"
      role="img"
      aria-label="Diagram of outer frame width and height including moulding around mat and picture"
    >
      <rect x="24" y="30" width="292" height="180" fill="#087E8B" opacity="0.9" />
      <rect x="52" y="52" width="236" height="136" fill="#E8F4F5" />
      <rect x="96" y="80" width="148" height="80" fill="#B8D4E8" />
      <line x1="24" y1="222" x2="316" y2="222" stroke="#163C43" strokeWidth="1" />
      <text x="170" y="238" textAnchor="middle" className="fill-muted-foreground" fontSize="9">
        W_outer = opening + mats + 2×moulding
      </text>
      <line x1="328" y1="30" x2="328" y2="210" stroke="#163C43" strokeWidth="1" />
      <text
        x="336"
        y="120"
        textAnchor="middle"
        className="fill-muted-foreground"
        fontSize="9"
        transform="rotate(90 336 120)"
      >
        H_outer
      </text>
    </svg>
  );
}
