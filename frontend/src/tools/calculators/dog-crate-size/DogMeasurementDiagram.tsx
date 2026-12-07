/** Original instructional SVG — dog height (withers) and length (nose→tail). */
export function DogMeasurementDiagram() {
  return (
    <figure className="rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 320 160"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Measure dog height at the withers and length from nose to base of tail"
      >
        <title>Dog measurement guide</title>
        {/* ground */}
        <line x1="20" y1="130" x2="300" y2="130" stroke="currentColor" strokeOpacity="0.25" />
        {/* simple dog silhouette */}
        <path
          d="M70 110 C80 70 120 55 150 60 C180 50 220 55 245 75 C260 85 265 100 250 110 L230 110 C220 95 200 90 180 95 L160 110 L90 110 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="255" cy="70" r="12" fill="none" stroke="currentColor" strokeWidth="2" />
        {/* height arrow */}
        <line x1="150" y1="60" x2="150" y2="130" stroke="#c45c26" strokeWidth="1.5" strokeDasharray="4 3" />
        <text x="158" y="100" className="fill-current" fontSize="11">
          Height
        </text>
        {/* length arrow */}
        <line x1="70" y1="140" x2="250" y2="140" stroke="#c45c26" strokeWidth="1.5" markerEnd="url(#arrow)" />
        <text x="140" y="154" className="fill-current" fontSize="11">
          Length
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        Height: floor to withers. Length: nose tip to base of tail (not including the tail).
      </figcaption>
    </figure>
  );
}
