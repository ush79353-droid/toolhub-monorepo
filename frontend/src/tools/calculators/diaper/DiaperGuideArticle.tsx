import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DIAPER_FAQS } from './content';
import { DIAPER_SIZE_RANGES } from './types';

export function DiaperGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Diaper Calculator</h2>
        <p className="mt-3 text-muted-foreground">
          Parents often need a quick plan for diaper size, how many diapers a
          period will consume, how many boxes to buy, and what that might cost.
          Weight guides size better than age alone; age helps estimate daily
          changes; inventory and pack size determine extra boxes. Related:{' '}
          <Link
            href="/tools/day-counter"
            className="text-primary hover:underline"
          >
            Day Counter
          </Link>
          ,{' '}
          <Link
            href="/tools/unit-price-calculator"
            className="text-primary hover:underline"
          >
            Unit Price Calculator
          </Link>
          .
        </p>
      </section>

      <section id="diaper-size-guide" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What size of diaper does your baby need?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Most charts key off weight. Ranges overlap and brands differ—treat
          recommendations as a starting point and check the package chart.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">Size</th>
                <th className="py-2 font-semibold text-accent">
                  Approx. weight
                </th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {DIAPER_SIZE_RANGES.map((row) => (
                <tr key={row.size} className="border-b border-border">
                  <td className="py-2 pr-3">{row.label}</td>
                  <td className="py-2">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="how-to-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our diaper calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the baby&apos;s age.</li>
          <li>Select the required time period.</li>
          <li>Enter available diapers.</li>
          <li>Enter the baby&apos;s weight.</li>
          <li>Review or override the recommended diaper size.</li>
          <li>Enter diapers per box.</li>
          <li>Optionally enter cost per box and currency.</li>
          <li>Review totals, boxes, and estimated cost.</li>
        </ol>
      </section>

      <section id="daily-usage" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How many diapers does my baby need daily?
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold text-accent">Age</th>
                <th className="py-2 font-semibold text-accent">
                  Diapers per day
                </th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="py-2 pr-3">0–1 month</td>
                <td className="py-2">10–12</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">1–4 months</td>
                <td className="py-2">8–10</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">4–6 months</td>
                <td className="py-2">7–9</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">6–12 months</td>
                <td className="py-2">6–8</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">12–24 months</td>
                <td className="py-2">5–7</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 pr-3">24+ months</td>
                <td className="py-2">4–6</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          The calculator uses midpoints of these planning ranges unless you
          override daily usage. Real babies vary.
        </p>
      </section>

      <section id="bigger-diaper-signs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to tell if your baby needs a bigger diaper
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Frequent leaks</li>
          <li>Red marks around the waist or thighs</li>
          <li>Tight waistband or hard-to-fasten tabs</li>
          <li>Inadequate coverage or reduced comfort</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          When in doubt, check the manufacturer chart and try a pack of the next
          size.
        </p>
      </section>

      <section id="diaper-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...DIAPER_FAQS]} />
        </div>
      </section>
    </article>
  );
}
