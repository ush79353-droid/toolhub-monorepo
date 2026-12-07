import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, FL_FAQS, SENSOR_TABLE } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
  { slug: 'crop-factor-calculator', label: 'Crop Factor Calculator' },
  { slug: 'depth-of-field-calculator', label: 'Depth of Field Calculator' },
  { slug: 'exposure-calculator', label: 'Exposure Calculator' },
] as const;

function LensDiagram() {
  return (
    <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white p-4">
      <svg
        viewBox="0 0 340 140"
        className="mx-auto h-auto w-full max-w-md"
        role="img"
        aria-label="Object, lens principal plane, focal point, and image plane"
      >
        <rect x="20" y="50" width="28" height="40" fill="#087E8B" opacity="0.8" />
        <text x="34" y="110" textAnchor="middle" className="fill-accent" fontSize="9">
          Object
        </text>
        <ellipse
          cx="150"
          cy="70"
          rx="12"
          ry="36"
          fill="none"
          stroke="#087E8B"
          strokeWidth="2"
        />
        <line x1="150" y1="30" x2="150" y2="110" stroke="#94a3b8" strokeDasharray="3 2" />
        <text x="150" y="24" textAnchor="middle" className="fill-slate-500" fontSize="8">
          Principal plane
        </text>
        <circle cx="220" cy="70" r="4" fill="#DC2626" />
        <text x="220" y="58" textAnchor="middle" className="fill-rose-700" fontSize="8">
          Focus
        </text>
        <rect x="280" y="45" width="8" height="50" fill="#0f172a" />
        <text x="284" y="110" textAnchor="middle" className="fill-accent" fontSize="8">
          Image
        </text>
        <line x1="150" y1="70" x2="220" y2="70" stroke="#0ea5e9" strokeWidth="2" />
        <text x="185" y="64" textAnchor="middle" className="fill-sky-700" fontSize="9" fontWeight="600">
          f
        </text>
      </svg>
    </div>
  );
}

export function FocalLengthGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Focal Length Calculator links object size, image size, and object
          distance to magnification and thin-lens focal length, then estimates
          horizontal, vertical, and diagonal angle of view for your sensor.
        </p>
      </section>

      <section id="fl-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What&apos;s the focal length?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Focal length describes where parallel rays converge relative to the
          lens’s principal plane. Longer focal lengths magnify a narrower slice
          of the scene on a given sensor; shorter ones widen the field of view.
          Values are usually quoted in millimeters.
        </p>
        <LensDiagram />
        <div className={calloutClass}>
          Focal length is an optical property — not simply the physical length
          of the lens barrel. Internal focusing and compound designs can shift
          effective behavior versus a simple thin lens.
        </div>
      </section>

      <section id="fl-lens-types" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Focal length and lens types
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Category</th>
                <th className="px-3 py-2 font-semibold">
                  Typical full-frame range
                </th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-2">Ultra-wide</td>
                <td className="px-3 py-2">&lt; ~24 mm</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Wide</td>
                <td className="px-3 py-2">~24–35 mm</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Standard</td>
                <td className="px-3 py-2">~40–60 mm</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Short telephoto</td>
                <td className="px-3 py-2">~70–135 mm</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Telephoto</td>
                <td className="px-3 py-2">~135–300 mm</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Super-telephoto</td>
                <td className="px-3 py-2">&gt; ~300 mm</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Categories are illustrative — field of view also depends on sensor
          size. The same 50 mm lens is “normal” on full-frame and longer on
          APS-C in framing terms.
        </p>
      </section>

      <section id="fl-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the focal length calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose a calculation mode (sizes, distances, image distance, or AOV).</li>
          <li>Enter object size and image size when using magnification mode.</li>
          <li>Enter object distance (and image distance or focal length as needed).</li>
          <li>Select units consistently — the engine converts everything to mm.</li>
          <li>Pick a sensor preset or enter custom width × height.</li>
          <li>Read magnification, focal length, image distance, and AOV results.</li>
        </ol>
        <div className={calloutClass}>
          Example: object 100 mm, image 10 mm, distance 1000 mm → m = 0.1 → f ≈{' '}
          {EXAMPLES.f} mm.
        </div>
      </section>

      <section id="fl-how-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate focal length
        </h2>
        <div className={formulaClass}>
          1/f = 1/u + 1/v
          <br />
          m = v/u = hi/ho
          <br />
          f = m·u / (1+m) = u·hi / (ho+hi)
        </div>
        <p className="mt-3 text-muted-foreground">
          Worked example: u = 1000 mm, ho = 100 mm, hi = 10 mm → m ={' '}
          {EXAMPLES.m} → f = {EXAMPLES.f} mm.
        </p>
      </section>

      <section id="fl-magnification" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How magnification affects focal length
        </h2>
        <p className="mt-3 text-muted-foreground">
          Higher magnification at the same object distance requires a longer
          focal length in the thin-lens model (f grows toward u as m increases).
          Magnification alone is not enough — you always need another independent
          measurement such as u or v.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>0.1× — modest reduction (example above).</li>
          <li>0.5× — half-size on the sensor.</li>
          <li>1× — life-size (macro boundary for many definitions).</li>
          <li>2× — twice life-size.</li>
        </ul>
      </section>

      <section id="fl-aov" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate angle of view
        </h2>
        <div className={formulaClass}>
          AOV = 2 · arctan(d / (2·f))
        </div>
        <p className="mt-3 text-muted-foreground">
          Full-frame 36×24 mm at 50 mm: horizontal ≈ {EXAMPLES.aovH}°, vertical ≈{' '}
          {EXAMPLES.aovV}°, diagonal ≈ {EXAMPLES.aovD}°.
        </p>
        <h3 className="mt-6 text-lg font-semibold text-accent">
          Sensor format comparison
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Sensor format</th>
                <th className="px-3 py-2 font-semibold">Width (mm)</th>
                <th className="px-3 py-2 font-semibold">Height (mm)</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {SENSOR_TABLE.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="px-3 py-2">{row.label}</td>
                  <td className="px-3 py-2 tabular-nums">{row.width}</td>
                  <td className="px-3 py-2 tabular-nums">{row.height}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="fl-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...FL_FAQS]} />
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
