import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { FRAME_SIZE_CHART } from './chart-data';
import { SUNGLASSES_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function SunglassesGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="introduction"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        Sunglasses Size Calculator – Find Your Perfect Frame Size
      </h2>
      <p className={p}>
        Estimate sunglasses frame size from face width and eyewear markings
        (lens, bridge, temple). Recommendations are approximate — brands vary.
      </p>

      <h2 id="what" className={h2}>
        What Is a Sunglasses Size Calculator?
      </h2>
      <p className={p}>
        A tool that maps facial or frame measurements to retail size bands
        (XS–XL) and optional face-shape style tips.
      </p>

      <h2 id="how-sizes" className={h2}>
        How Sunglasses Sizes Work
      </h2>
      <p className={p}>
        Makers print lens, bridge, and temple lengths. Overall frame width is a
        separate measurement that drives most “small/medium/large” charts.
      </p>

      <h2 id="measure-face" className={h2}>
        How to Measure Your Face for Sunglasses
      </h2>
      <p className={p}>
        Measure cheekbone-to-cheekbone with a soft tape or ruler held flat across
        the front of the face.
      </p>

      <h2 id="temple-temple" className={h2}>
        How to Measure Temple-to-Temple Width
      </h2>
      <p className={p}>
        Measure across the head at the temples. It can differ from cheekbone face
        width — enter both if you have them.
      </p>

      <h2 id="read-numbers" className={h2}>
        How to Read Sunglasses Size Numbers
      </h2>
      <p className={p}>
        Look inside a temple for markings like 52 □ 18 140.
      </p>

      <h2 id="52-18-140" className={h2}>
        What Does 52-18-140 Mean on Glasses?
      </h2>
      <p className={p}>
        52 mm lens width, 18 mm bridge, 140 mm temple. Nominal N = 2×52+18 = 122
        mm is not the overall frame width.
      </p>

      <h2 id="lens-w" className={h2}>
        What Is Lens Width?
      </h2>
      <p className={p}>Horizontal width of one lens, usually in millimeters.</p>

      <h2 id="bridge" className={h2}>
        What Is Bridge Width?
      </h2>
      <p className={p}>Distance between lenses over the nose.</p>

      <h2 id="temple" className={h2}>
        What Is Temple Length?
      </h2>
      <p className={p}>Length of the arm from hinge toward the ear tip.</p>

      <h2 id="frame-w" className={h2}>
        What Is Frame Width?
      </h2>
      <p className={p}>
        Overall front width including rims and endpieces — best measured or taken
        from manufacturer specs.
      </p>

      <h2 id="nominal" className={h2}>
        How to Calculate Nominal Frame Width
      </h2>
      <p className={p}>
        N = 2L + B. Optional F = N + E when you know a verified endpiece/rim
        allowance E.
      </p>

      <h2 id="chart" className={h2}>
        Sunglasses Size Chart
      </h2>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border text-accent">
              <th className="py-2 pr-2">Size</th>
              <th className="py-2 pr-2">Frame width</th>
              <th className="py-2">Lens width</th>
            </tr>
          </thead>
          <tbody>
            {FRAME_SIZE_CHART.map((r) => (
              <tr key={r.size} className="border-b border-border/60">
                <td className="py-1.5 pr-2">
                  {r.size} · {r.label}
                </td>
                <td className="py-1.5 pr-2 tabular-nums">
                  {r.frameWidthMinMm}–{r.frameWidthMaxMm} mm
                </td>
                <td className="py-1.5 tabular-nums">
                  {r.lensWidthMinMm}–{r.lensWidthMaxMm} mm
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="small" className={h2}>
        Small Sunglasses Frames
      </h2>
      <p className={p}>S band ≈ 125–130 mm overall on this chart.</p>

      <h2 id="medium" className={h2}>
        Medium Sunglasses Frames
      </h2>
      <p className={p}>M band ≈ 131–139 mm overall.</p>

      <h2 id="large" className={h2}>
        Large Sunglasses Frames
      </h2>
      <p className={p}>L band ≈ 140–148 mm overall.</p>

      <h2 id="xl" className={h2}>
        Extra-Large Sunglasses Frames
      </h2>
      <p className={p}>XL band ≈ 149–160 mm overall.</p>

      <h2 id="round" className={h2}>
        Sunglasses for Round Faces
      </h2>
      <p className={p}>
        Rectangular or angular frames often add contrast — style preference only.
      </p>

      <h2 id="square" className={h2}>
        Sunglasses for Square Faces
      </h2>
      <p className={p}>Round or oval frames often soften strong angles.</p>

      <h2 id="oval" className={h2}>
        Sunglasses for Oval Faces
      </h2>
      <p className={p}>
        Many shapes work; rectangular, aviator, and wayfarer-inspired styles are
        common starting points.
      </p>

      <h2 id="heart" className={h2}>
        Sunglasses for Heart-Shaped Faces
      </h2>
      <p className={p}>Oval or lightweight frames are frequent suggestions.</p>

      <h2 id="diamond" className={h2}>
        Sunglasses for Diamond-Shaped Faces
      </h2>
      <p className={p}>Oval, cat-eye, or soft rimless contours are often suggested.</p>

      <h2 id="oblong" className={h2}>
        Sunglasses for Oblong Faces
      </h2>
      <p className={p}>
        Taller lenses or oversized fronts can balance length — still check width.
      </p>

      <h2 id="too-small" className={h2}>
        How to Know If Sunglasses Are Too Small
      </h2>
      <p className={p}>
        Pinching temples, sitting high on the cheeks, or a strongly negative
        frame−face difference.
      </p>

      <h2 id="too-big" className={h2}>
        How to Know If Sunglasses Are Too Big
      </h2>
      <p className={p}>
        Sliding, large side gaps, or a large positive frame−face difference.
      </p>

      <h2 id="fit" className={h2}>
        How Sunglasses Should Fit
      </h2>
      <p className={p}>
        Stable on the nose, temples secure, good eye coverage without constant
        cheek pressure.
      </p>

      <h2 id="narrow" className={h2}>
        Sunglasses for Narrow Faces
      </h2>
      <p className={p}>Start with XS/S bands and narrower bridges when available.</p>

      <h2 id="wide" className={h2}>
        Sunglasses for Wide Faces
      </h2>
      <p className={p}>Start with L/XL bands and verify temple comfort.</p>

      <h2 id="aviator" className={h2}>
        Choosing Aviator Sunglasses
      </h2>
      <p className={p}>
        Match bridge and overall width first; teardrop shape is secondary to fit.
      </p>

      <h2 id="oversized" className={h2}>
        Choosing Oversized Sunglasses
      </h2>
      <p className={p}>
        Expect larger lens and frame widths — confirm they do not slip.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Sunglasses Sizing Mistakes
      </h2>
      <p className={p}>
        Treating 2L+B as overall width, ignoring bridge fit, and confusing size
        with UV protection.
      </p>

      <h2 id="shape-vs-size" className={h2}>
        Frame Shape vs. Frame Size
      </h2>
      <p className={p}>
        Shape is silhouette; size is dimensions. Both matter for comfort and look.
      </p>

      <h2 id="tips" className={h2}>
        Sunglasses Buying Tips
      </h2>
      <p className={p}>
        Note a well-fitting pair’s markings, measure face width, and check return
        policies for online buys.
      </p>

      <h2 id="uv" className={h2}>
        UV Protection vs. Sunglasses Size
      </h2>
      <p className={p}>
        Correct fit improves coverage but does not guarantee UV blocking — check
        lens ratings separately.
      </p>

      <h2 id="related" className={h2}>
        Related Calculators
      </h2>
      <ul className={`${p} list-disc pl-5`}>
        <li>
          <Link href="/tools/hat-size-calculator" className="text-accent underline">
            Hat Size Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/glove-size-calculator"
            className="text-accent underline"
          >
            Glove Size Calculator
          </Link>
        </li>
        <li>
          <Link
            href="/tools/ring-size-converter"
            className="text-accent underline"
          >
            Ring Size Converter
          </Link>
        </li>
        <li>
          <Link
            href="/tools/shoe-size-conversion"
            className="text-accent underline"
          >
            Shoe Size Conversion
          </Link>
        </li>
      </ul>

      <h2 id="sunglasses-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...SUNGLASSES_FAQS]} />
      </div>
    </article>
  );
}
