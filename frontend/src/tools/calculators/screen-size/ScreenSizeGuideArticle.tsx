import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { inchesToCm } from './calculation';
import { COMPARISON_ROWS, EXAMPLES, SS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'projector-calculator', label: 'Projector Calculator' },
  { slug: 'resolution-scale-calculator', label: 'Resolution Scale Calculator' },
  {
    slug: 'ppi-calculator-pixels-per-inch',
    label: 'PPI Calculator (Pixels Per Inch)',
  },
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
  { slug: 'image-ratio-calculator', label: 'Image Ratio Calculator' },
] as const;

function CurvedIllustration() {
  return (
    <figure className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-3">
      <svg
        viewBox="0 0 420 160"
        className="h-auto w-full text-accent"
        role="img"
        aria-label="Curved screen showing chord, arc, radius, and sagitta"
      >
        <path
          d="M60 120 Q210 20 360 120"
          className="fill-none stroke-primary"
          strokeWidth="3"
        />
        <line
          x1="60"
          y1="120"
          x2="360"
          y2="120"
          className="stroke-sky-700"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
        <line
          x1="210"
          y1="40"
          x2="210"
          y2="120"
          className="stroke-current"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
        <circle cx="210" cy="200" r="4" className="fill-accent" />
        <text x="200" y="150" className="fill-current text-[10px]">
          R
        </text>
        <text x="180" y="110" className="fill-current text-[10px]">
          Sagitta
        </text>
        <text x="170" y="136" className="fill-sky-800 text-[10px]">
          Chord (≈ width)
        </text>
        <text x="250" y="55" className="fill-primary text-[10px]">
          Arc
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        1000R means radius = 1000 mm. Chord is the straight width; arc follows
        the panel; sagitta is curve depth from the chord.
      </figcaption>
    </figure>
  );
}

export function ScreenSizeGuideArticle() {
  const { phone, tv55, tv65, uw34, crt20 } = EXAMPLES;

  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="ss-aspect" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the aspect ratio?
        </h2>
        <p className="mt-3">
          Aspect ratio is the width-to-height relationship of a rectangle,
          written a:b. Common display ratios include 16:9 (HDTV), 16:10
          (laptops), 21:9 (ultrawide), and 4:3 (legacy). The same diagonal can
          look very different depending on aspect ratio — diagonal alone does
          not fix width or height.
        </p>
        <div className={calloutClass}>
          Always pair diagonal with an aspect ratio (or a known side) before
          computing physical dimensions.
        </div>
      </section>

      <section id="ss-phone" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What does a 5.8-inch phone mean?
        </h2>
        <p className="mt-3">
          Phone “screen size” is almost always the panel diagonal. For a 5.8″
          display at 16:9:
        </p>
        <div className={formulaClass}>
          W = 5.8 × 16 / √(16²+9²) ≈ {phone.w.toFixed(3)} in
          <br />
          H = 5.8 × 9 / √(16²+9²) ≈ {phone.h.toFixed(3)} in
        </div>
        <p className="mt-3">
          That is about {inchesToCm(phone.w).toFixed(1)} ×{' '}
          {inchesToCm(phone.h).toFixed(1)} cm. Tall phone ratios and curved
          edges mean the marketed diagonal may not match a simple flat
          rectangle you can measure with a ruler on the glass.
        </p>
      </section>

      <section id="ss-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How can I use the screen size calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Select aspect ratio (or enter a custom a:b).</li>
          <li>Choose flat or curved.</li>
          <li>Enter the diagonal and unit (in / cm / mm).</li>
          <li>Review calculated width, height, and area.</li>
          <li>
            Or switch to width+height mode / diagonal+one side when you already
            know those measurements.
          </li>
          <li>
            For curved panels, pick a curvature rating (e.g. 1800R) to see
            chord, arc, and sagitta.
          </li>
        </ol>
      </section>

      <section id="ss-curved" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to measure a curved TV screen size
        </h2>
        <p className="mt-3">
          Curved TVs and monitors are still sold by rectangular diagonal. The
          curvature rating (1000R, 1500R, 1800R, …) is the radius of the
          approximating circle in millimeters — smaller R is a tighter bend.
        </p>
        <div className={formulaClass}>
          θ = 2 arcsin(C / (2R))
          <br />
          Arc L = R θ
          <br />
          Sagitta S = R − √(R² − (C/2)²)
        </div>
        <CurvedIllustration />
        <div className={calloutClass}>
          Do not confuse R with diagonal inches. Compare immersion using both
          diagonal size and seating distance; use curvature metrics only when
          width and R are known.
        </div>
      </section>

      <section id="ss-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate screen size manually
        </h2>
        <div className={formulaClass}>
          D = √(W² + H²)
          <br />
          W = D × a / √(a² + b²)
          <br />
          H = D × b / √(a² + b²)
          <br />
          A = W × H
        </div>
        <p className="mt-3 font-medium">Example A — 55″ 16:9</p>
        <div className={formulaClass}>
          W ≈ {tv55.w.toFixed(2)} in ({inchesToCm(tv55.w).toFixed(1)} cm)
          <br />
          H ≈ {tv55.h.toFixed(2)} in ({inchesToCm(tv55.h).toFixed(1)} cm)
        </div>
        <p className="mt-3 font-medium">Example B — 65″ 16:9</p>
        <div className={formulaClass}>
          W ≈ {tv65.w.toFixed(2)} in · H ≈ {tv65.h.toFixed(2)} in
        </div>
        <p className="mt-3 font-medium">Example C — 34″ 21:9 ultrawide</p>
        <div className={formulaClass}>
          W ≈ {uw34.w.toFixed(2)} in · H ≈ {uw34.h.toFixed(2)} in
        </div>
        <p className="mt-3 font-medium">Example D — 20″ 4:3</p>
        <div className={formulaClass}>
          W = {crt20.w.toFixed(0)} in · H = {crt20.h.toFixed(0)} in
        </div>
      </section>

      <section id="ss-compare" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Screen size comparison
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Screen</th>
                <th className="py-2 pr-3 font-semibold">Diag.</th>
                <th className="py-2 pr-3 font-semibold">Aspect</th>
                <th className="py-2 pr-3 font-semibold">Width</th>
                <th className="py-2 pr-3 font-semibold">Height</th>
                <th className="py-2 font-semibold">Area</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.name} className="border-b border-border/70">
                  <td className="py-2 pr-3">{row.name}</td>
                  <td className="py-2 pr-3 tabular-nums">{row.diagonal}″</td>
                  <td className="py-2 pr-3 tabular-nums">{row.aspect}</td>
                  <td className="py-2 pr-3 tabular-nums">
                    {row.width.toFixed(2)}″
                  </td>
                  <td className="py-2 pr-3 tabular-nums">
                    {row.height.toFixed(2)}″
                  </td>
                  <td className="py-2 tabular-nums">
                    {row.area.toFixed(0)} in²
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ss-viewing" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Screen size and viewing distance
        </h2>
        <p className="mt-3">
          Larger diagonals and wider aspect ratios increase immersion, but
          seating distance and resolution matter just as much. A huge screen
          viewed from too far away wastes FOV; sitting too close on a low-PPI
          panel makes pixels obvious. For projector throw and seating angles,
          see the{' '}
          <Link
            href="/tools/projector-calculator"
            className="text-primary underline-offset-2 hover:underline"
          >
            Projector Calculator
          </Link>
          .
        </p>
      </section>

      <section id="ss-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...SS_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
