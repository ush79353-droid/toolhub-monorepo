import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CF_FAQS, EXAMPLES, SENSOR_TABLE } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
  {
    slug: 'blink-free-photo-calculator',
    label: 'Blink-free Photo Calculator',
  },
  { slug: 'contrast-ratio-calculator', label: 'Contrast Ratio Calculator' },
] as const;

export function CropFactorGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Crop Factor Calculator compares camera sensor sizes to 35mm
          full-frame, computes the diagonal crop factor, and converts actual
          lens focal lengths into 35mm-equivalent focal lengths (and back).
          Photographers, filmmakers, and camera enthusiasts use it to compare
          lenses across formats — full-frame, APS-C, Micro Four Thirds, compact
          “inch-type” sensors, and custom dimensions — without confusing field
          of view with a change in the lens’s physical optics.
        </p>
        <p className="mt-3 text-muted-foreground">
          Enter your sensor (preset or custom width × height), your actual focal
          length, and optionally an f-number for a depth-of-field comparison
          aid. Results update automatically with crop factor, equivalents, and a
          live sensor overlay diagram.
        </p>
      </section>

      <section id="cf-35mm" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What does 35mm mean?
        </h2>
        <p className="mt-3 text-muted-foreground">
          In photography, “35mm” usually refers to the classic still-film format
          whose usable image area is about 36 × 24 mm. Digital full-frame
          sensors match that frame size, so “35mm equivalent” focal length means
          “the field of view you would get on a 36 × 24 mm sensor with that
          focal length.”
        </p>
        <p className="mt-3 text-muted-foreground">
          The label is a comparison reference — not a claim that every digital
          camera uses a 35mm-wide sensor. Smaller sensors crop a tighter portion
          of the same lens’s image circle, which is why equivalent focal lengths
          became a shared language across formats.
        </p>
        <div className={calloutClass}>
          Full-frame diagonal D_FF = √(36² + 24²) ≈ {EXAMPLES.ffDiagonal} mm.
          That constant is the reference for standard crop-factor math.
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-4">
          <svg
            viewBox="0 0 320 160"
            className="mx-auto h-auto w-full max-w-md"
            role="img"
            aria-label="36 by 24 millimeter full-frame rectangle labeled 35mm film frame"
          >
            <rect
              x="40"
              y="30"
              width="240"
              height="100"
              fill="#f8fafc"
              stroke="#087E8B"
              strokeWidth="3"
              rx="4"
            />
            <text
              x="160"
              y="78"
              textAnchor="middle"
              className="fill-accent"
              fontSize="14"
              fontWeight="600"
            >
              36 × 24 mm
            </text>
            <text
              x="160"
              y="98"
              textAnchor="middle"
              className="fill-slate-500"
              fontSize="11"
            >
              35mm / full-frame reference
            </text>
          </svg>
        </div>
      </section>

      <section id="cf-crop-sensor" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a crop sensor camera?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A crop-sensor camera uses an imaging area smaller than 36 × 24 mm —
          APS-C, Micro Four Thirds, 1″-type, and many phone or compact sensors.
          The lens still projects the same image circle; the smaller sensor
          records a smaller central portion, so the captured field of view is
          narrower than full-frame at the same focal length.
        </p>
        <p className="mt-3 text-muted-foreground">
          That narrower view is why a 50 mm lens on APS-C “looks” more like a
          short telephoto on full-frame. The physical focal length does not
          increase — only the recorded FOV changes relative to the full-frame
          reference.
        </p>
        <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white p-4">
          <svg
            viewBox="0 0 320 200"
            className="mx-auto h-auto w-full max-w-md"
            role="img"
            aria-label="Full-frame rectangle with smaller APS-C and Micro Four Thirds rectangles nested inside"
          >
            <rect
              x="30"
              y="20"
              width="260"
              height="150"
              fill="none"
              stroke="#087E8B"
              strokeWidth="2.5"
              rx="3"
            />
            <text x="36" y="38" className="fill-accent" fontSize="11" fontWeight="600">
              Full-frame 36×24
            </text>
            <rect
              x="70"
              y="45"
              width="170"
              height="100"
              fill="rgba(8,126,139,0.08)"
              stroke="#0ea5e9"
              strokeWidth="2"
              rx="2"
            />
            <text x="76" y="62" className="fill-sky-700" fontSize="10" fontWeight="600">
              APS-C ≈ 1.5–1.6×
            </text>
            <rect
              x="105"
              y="70"
              width="100"
              height="60"
              fill="rgba(220,38,38,0.1)"
              stroke="#DC2626"
              strokeWidth="2"
              rx="2"
            />
            <text x="112" y="95" className="fill-rose-700" fontSize="10" fontWeight="600">
              MFT ≈ 2×
            </text>
          </svg>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Smaller sensors capture a tighter portion of the same lens image
            circle (illustrative, not to exact scale for every body).
          </p>
        </div>
      </section>

      <section id="cf-how-calculate" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate crop factor?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Use the sensor diagonal. With width W and height H in millimeters:
        </p>
        <div className={formulaClass}>
          D = √(W² + H²)
          <br />
          CF = D_FF / D ≈ 43.27 / D
          <br />
          F_eq = F_actual × CF
        </div>
        <p className="mt-3 text-muted-foreground">
          Worked examples (approximate manufacturer sizes):
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Full-frame 36×24 mm → CF ≈ 1.00×</li>
          <li>Canon APS-C ~22.3×14.9 mm → CF ≈ {EXAMPLES.canonCf}</li>
          <li>Nikon/Sony APS-C ~23.5×15.6 mm → CF ≈ {EXAMPLES.nikonCf}</li>
          <li>Micro Four Thirds ~17.3×13 mm → CF ≈ {EXAMPLES.mftCf}</li>
          <li>1″ type ~13.2×8.8 mm → CF ≈ {EXAMPLES.oneInchCf}</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Horizontal (36/W) and vertical (24/H) crop ratios can differ from the
          diagonal CF when aspect ratios differ. Standard “35mm equivalent”
          focal length uses the diagonal crop factor.
        </p>

        <h3 className="mt-6 text-lg font-semibold text-accent">
          Sensor format comparison
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Camera sensor</th>
                <th className="px-3 py-2 font-semibold">Width (mm)</th>
                <th className="px-3 py-2 font-semibold">Height (mm)</th>
                <th className="px-3 py-2 font-semibold">Diagonal (mm)</th>
                <th className="px-3 py-2 font-semibold">Crop factor</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {SENSOR_TABLE.map((row) => (
                <tr key={row.label} className="border-t border-border">
                  <td className="px-3 py-2">{row.label}</td>
                  <td className="px-3 py-2 tabular-nums">{row.width}</td>
                  <td className="px-3 py-2 tabular-nums">{row.height}</td>
                  <td className="px-3 py-2 tabular-nums">{row.diagonal}</td>
                  <td className="px-3 py-2 tabular-nums">{row.cropFactor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Dimensions are approximate. “Inch-type” names are optical-format
          labels, not literal physical diagonals. Medium-format sizes vary by
          system (table uses a common 44×33 mm example).
        </p>
      </section>

      <section id="cf-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the crop factor calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select your camera’s sensor format from the dropdown.</li>
          <li>
            Or choose Custom and enter sensor width and height in millimeters.
          </li>
          <li>
            Choose Actual → 35mm equivalent, then enter your lens’s actual focal
            length — or reverse the mode and enter a desired full-frame
            equivalent.
          </li>
          <li>Optionally enter an f-number for a DOF-comparable aperture.</li>
          <li>
            Review crop factor, equivalents, horizontal/vertical crop ratios,
            and the sensor overlay diagram.
          </li>
          <li>
            Change focal length or sensor to compare kits (for example 18 mm,
            35 mm, 50 mm, 85 mm, 200 mm).
          </li>
        </ol>
        <div className={calloutClass}>
          Example: 50 mm on a ~1.5× APS-C body → ≈ {EXAMPLES.eq50x15} mm
          full-frame equivalent FOV. Reverse: want 75 mm FOV on that body → use
          about 50 mm actual.
        </div>
      </section>

      <section id="cf-magnification" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Does a crop sensor increase magnification?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Crop factor does not optically magnify the image or change the lens’s
          focal length. It records a smaller portion of the image circle, which
          looks like “more reach” when you compare framing to full-frame. That
          is a field-of-view crop, not optical zoom.
        </p>
        <p className="mt-3 text-muted-foreground">
          Final detail also depends on pixel density, resolution, lens quality,
          diffraction, and shooting conditions. A high-megapixel crop body can
          resolve more from the cropped region; a low-resolution crop may not
          match a high-resolution full-frame crop of the same FOV.
        </p>
      </section>

      <section id="cf-dof" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What happens to depth of field and f-stop settings?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Physical aperture and f-number for exposure stay the same when you
          mount the same lens on a crop body. Light per unit sensor area for a
          given f-number does not magically change because of crop factor.
        </p>
        <p className="mt-3 text-muted-foreground">
          Depth of field comparisons get subtler: if you match framing by
          stepping back or using a longer equivalent focal length, DOF often
          looks deeper on the smaller sensor for the same f-number. Writers
          sometimes quote an “equivalent” aperture ≈ f × CF for DOF talk only —
          for example f/2.8 on 1.5× ≈ f/4.2 DOF-comparable on full-frame. That
          is not a new exposure setting.
        </p>
        <div className={formulaClass}>
          f_eq (DOF comparison) ≈ f_physical × CF
        </div>
      </section>

      <section id="cf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CF_FAQS]} />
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
