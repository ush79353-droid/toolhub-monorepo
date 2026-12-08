/** Original educational diagram — seating, eye height, distance, TV edges. */

export function TvMountingDiagram() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 420 220"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Side view: seated viewer eye height, watching distance, TV center and bottom edge"
      >
        {/* Floor */}
        <line
          x1="20"
          y1="190"
          x2="400"
          y2="190"
          className="stroke-current"
          strokeWidth="2"
        />
        {/* Sofa block */}
        <rect
          x="40"
          y="140"
          width="70"
          height="50"
          rx="6"
          className="fill-muted stroke-current"
          strokeWidth="1.5"
        />
        <text x="52" y="170" className="fill-current text-[10px]">
          Sofa
        </text>
        {/* Viewer eye */}
        <circle cx="75" cy="120" r="5" className="fill-primary" />
        <text x="28" y="124" className="fill-current text-[10px]">
          Eye
        </text>
        {/* Eye height WH */}
        <line
          x1="95"
          y1="120"
          x2="95"
          y2="190"
          className="stroke-sky-700"
          strokeWidth="1.5"
          strokeDasharray="3 2"
        />
        <text x="98" y="160" className="fill-sky-800 text-[10px]">
          WH
        </text>
        {/* Distance D */}
        <line
          x1="75"
          y1="200"
          x2="300"
          y2="200"
          className="stroke-current"
          strokeWidth="1.5"
          markerEnd="url(#arrow)"
        />
        <text x="170" y="214" className="fill-current text-[10px]">
          Watching distance D
        </text>
        {/* Wall / TV */}
        <line
          x1="320"
          y1="30"
          x2="320"
          y2="190"
          className="stroke-current"
          strokeWidth="2"
        />
        <rect
          x="300"
          y="55"
          width="40"
          height="70"
          rx="3"
          className="fill-primary/15 stroke-primary"
          strokeWidth="2"
        />
        {/* Center */}
        <circle cx="320" cy="90" r="3.5" className="fill-primary" />
        <text x="348" y="94" className="fill-current text-[10px]">
          TVH
        </text>
        {/* Bottom edge */}
        <line
          x1="340"
          y1="125"
          x2="360"
          y2="125"
          className="stroke-current"
          strokeWidth="1"
        />
        <text x="348" y="138" className="fill-current text-[10px]">
          Bottom
        </text>
        {/* Sight line */}
        <line
          x1="75"
          y1="120"
          x2="320"
          y2="90"
          className="stroke-sky-700"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <text x="160" y="95" className="fill-sky-800 text-[10px]">
          θ / α
        </text>
        {/* Screen height bracket */}
        <line
          x1="292"
          y1="55"
          x2="292"
          y2="125"
          className="stroke-current"
          strokeWidth="1"
        />
        <text x="248" y="95" className="fill-current text-[10px]">
          H
        </text>
        <defs>
          <marker
            id="arrow"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" className="fill-current" />
          </marker>
        </defs>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Side view of eye height (WH), distance (D), viewing angle, TV center
        (TVH), screen height (H), and bottom edge.
      </figcaption>
    </figure>
  );
}
