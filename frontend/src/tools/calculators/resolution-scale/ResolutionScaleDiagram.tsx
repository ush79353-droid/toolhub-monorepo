/** Before/after resolution boxes for the guide article. */

export function ResolutionScaleDiagram() {
  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 420 160"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Before and after resolution scaling from 1920 by 1080 to 2880 by 1620"
      >
        <rect
          x="20"
          y="40"
          width="120"
          height="68"
          rx="4"
          className="fill-sky-100 stroke-sky-700"
          strokeWidth="1.5"
        />
        <text x="36" y="78" className="fill-current text-[11px]">
          1920 × 1080
        </text>
        <text x="48" y="128" className="fill-current text-[10px]">
          Original
        </text>
        <path
          d="M160 74 L200 74"
          stroke="currentColor"
          strokeWidth="2"
          markerEnd="url(#rs-arrow)"
        />
        <defs>
          <marker
            id="rs-arrow"
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="3"
            orient="auto"
          >
            <path d="M0,0 L6,3 L0,6 Z" className="fill-current" />
          </marker>
        </defs>
        <text x="168" y="64" className="fill-current text-[10px]">
          150%
        </text>
        <rect
          x="220"
          y="24"
          width="180"
          height="100"
          rx="4"
          className="fill-primary/15 stroke-primary"
          strokeWidth="1.5"
        />
        <text x="250" y="78" className="fill-current text-[11px]">
          2880 × 1620
        </text>
        <text x="275" y="142" className="fill-current text-[10px]">
          Scaled
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Uniform 150% scale enlarges both sides by 1.5× and multiplies total
        pixels by 2.25×.
      </figcaption>
    </figure>
  );
}
