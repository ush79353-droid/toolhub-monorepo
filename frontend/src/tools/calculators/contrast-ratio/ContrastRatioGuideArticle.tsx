import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CR_FAQS, EXAMPLES } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
  {
    slug: 'camera-field-of-view-calculator',
    label: 'Camera Field of View Calculator',
  },
  {
    slug: 'blink-free-photo-calculator',
    label: 'Blink-free Photo Calculator',
  },
] as const;

export function ContrastRatioGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Contrast Ratio Calculator compares a foreground and background
          color using WCAG relative luminance, reports the contrast ratio, and
          checks AA/AAA thresholds for normal text, large text, and UI
          components. Designers use it to keep body copy, headings, and controls
          readable.
        </p>
      </section>

      <section id="cr-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a color contrast ratio?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A color contrast ratio quantifies how different two colors are in
          relative luminance. Values range from 1:1 (identical) to 21:1 (black
          on white). Higher ratios usually improve text readability on screens.
        </p>
        <div className={calloutClass}>
          Contrast ratio alone does not guarantee complete accessibility —
          spacing, font size, motion, and other WCAG criteria still matter.
        </div>
      </section>

      <section id="cr-howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate the color contrast ratio between two colors?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify both colors (HEX or RGB).</li>
          <li>Normalize each channel by dividing by 255.</li>
          <li>Convert sRGB channels to linear RGB (gamma decode).</li>
          <li>Compute relative luminance L.</li>
          <li>Place the lighter L in the numerator.</li>
          <li>Compute CR = (Llighter + 0.05) / (Ldarker + 0.05).</li>
        </ol>
        <div className={formulaClass}>
          L = 0.2126·R + 0.7152·G + 0.0722·B
          <br />
          CR = (L_lighter + 0.05) / (L_darker + 0.05)
        </div>
        <p className="mt-3 text-muted-foreground">
          Worked example: #000000 vs #FFFFFF → L = 0 and 1 → CR ={' '}
          {EXAMPLES.blackWhiteLabel}.
        </p>
      </section>

      <section id="cr-same" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Is contrast ratio the same as color contrast ratio?
        </h2>
        <p className="mt-3 text-muted-foreground">
          In accessibility tooling the terms are often interchangeable: both
          refer to the WCAG numeric ratio. Visual “contrast” in design is
          broader (hue, saturation, lighting). The calculator reports the
          numeric WCAG contrast ratio only.
        </p>
      </section>

      <section id="cr-good" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a good contrast ratio?
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-muted/40 text-accent">
              <tr>
                <th className="px-3 py-2 font-semibold">Text or element</th>
                <th className="px-3 py-2 font-semibold">WCAG AA</th>
                <th className="px-3 py-2 font-semibold">WCAG AAA</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-t border-border">
                <td className="px-3 py-2">Normal text (1.4.3)</td>
                <td className="px-3 py-2">4.5:1</td>
                <td className="px-3 py-2">7:1</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">Large text (1.4.3)</td>
                <td className="px-3 py-2">3:1</td>
                <td className="px-3 py-2">4.5:1</td>
              </tr>
              <tr className="border-t border-border">
                <td className="px-3 py-2">UI / graphics (1.4.11)</td>
                <td className="px-3 py-2">3:1</td>
                <td className="px-3 py-2">No general AAA twin</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Large text means at least 18 pt regular or 14 pt bold (CSS px
          equivalents). Do not treat every bold style as large text.
        </p>
      </section>

      <section id="cr-check" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I check the color contrast ratio with the color contrast
          checker?
        </h2>
        <p className="mt-3 font-medium text-accent">Using color codes</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select “Show the color codes”.</li>
          <li>Enter foreground and background HEX or RGB (or use the pickers).</li>
          <li>Choose normal text, large text, or UI focus.</li>
          <li>Read the ratio, AA/AAA badges, and live preview.</li>
        </ol>
        <p className="mt-3 font-medium text-accent">Using relative luminance</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select “Show the relative luminance”.</li>
          <li>Keep or adjust the two colors.</li>
          <li>Compare L values and the same contrast / WCAG outcomes.</li>
        </ol>
      </section>

      <section id="cr-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Practical accessibility examples
        </h2>
        <p className="mt-3 text-muted-foreground">
          Apply contrast checks to body text, headings, links, buttons, form
          labels, input borders, icons, charts, and dashboards. Do not rely on
          color alone to convey state — pair hue with text or icons.
        </p>
      </section>

      <section id="cr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...CR_FAQS]} />
        </div>
      </section>

      <section className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="text-primary underline-offset-2 hover:underline"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
