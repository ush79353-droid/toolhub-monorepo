import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { BF_FAQS, EXAMPLES } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'aspect-ratio-calculator', label: 'Aspect Ratio Calculator' },
  {
    slug: 'pixel-aspect-ratio-calculator',
    label: 'Pixel Aspect Ratio Calculator',
  },
  { slug: '3d-render-calculator', label: '3D Render Calculator' },
] as const;

export function BlinkFreePhotoGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Blink-free Photo Calculator estimates how likely a group photo is
          to catch everyone with open eyes, and how many independent frames you
          should take to reach a high confidence level. Larger groups and poorer
          light both push the odds down, so burst mode becomes more important.
        </p>
      </section>

      <section id="bf-blink" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why we blink: How many times do you blink a day?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Blinking is mostly automatic. It lubricates the cornea, sweeps away
          dust, spreads tears that help fight microbes, and protects against
          sudden threats. Attention, dryness, wind, smoke, stress, and fatigue
          all change how often someone blinks — there is no single universal
          rate.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>Typical resting rates are often cited near 15–20 blinks/minute.</li>
          <li>A blink commonly lasts on the order of 100–400 ms (≈0.25 s median in this model).</li>
          <li>That order of magnitude implies thousands of blinks per waking day.</li>
          <li>During a posed photo people often blink less than at rest — the good-light model uses 10/min.</li>
        </ul>
        <div className={calloutClass}>
          Longer exposures make it easier to catch a mid-blink even when the
          blink rate is unchanged. Faster shutters in good light help.
        </div>
      </section>

      <section id="bf-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Using the blink-free photo calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the number of people in the frame.</li>
          <li>Select good or bad light (this sets the default individual probability).</li>
          <li>Review or override the individual eyes-open probability (0–1 scale).</li>
          <li>Read the group blink-free probability for one shot.</li>
          <li>Note how many photos are suggested for 99% confidence.</li>
          <li>Use the chart ranges to compare good vs bad light across group sizes.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Let PS be the probability one shot is blink-free and PF = 1 − PS the
          failure probability. For T independent shots:
        </p>
        <div className={formulaClass}>
          PS = 1 − PF
          <br />
          P(at least one success) = 1 − PF^T
          <br />
          T ≥ ln(1 − C) / ln(PF) &nbsp;&nbsp;(then take the ceiling)
        </div>
        <p className="mt-3 text-muted-foreground">
          Worked example (good light, N = 5): individual P_open ={' '}
          {EXAMPLES.pGood.toFixed(6)} (23/24). Group PS ≈ {EXAMPLES.ps5.toFixed(4)}{' '}
          ({EXAMPLES.ps5Pct}). PF ≈ {EXAMPLES.pf5.toFixed(4)}. For C = 99%, T ={' '}
          {EXAMPLES.photos5} photos after rounding up.
        </p>
      </section>

      <section id="bf-ig" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Blink-free photos and the IG Nobel Prize
        </h2>
        <p className="mt-3 text-muted-foreground">
          Nic Svenson and Dr Piers Barnes (CSIRO) popularized a simple
          probability treatment of group-photo blinks after Svenson grew tired of
          closed eyes in her pictures. Their approach treats blinks as
          independent, uses a photo-aware blink rate (about 10/min when posing,
          higher in harsher conditions), and a blink duration near 0.25 s.
        </p>
        <div className={formulaClass}>
          P_open = 1 − x · t
          <br />
          PS = P_open^N
        </div>
        <p className="mt-3 text-muted-foreground">
          With x = 10/60 s⁻¹ and t = 0.25 s, P_open = 23/24. Raising that to the
          group size gives the single-shot odds; the logarithmic shot-count
          formula then answers “how many frames for ~99% confidence?” The work
          is often cited in the context of the Ig Nobel prizes — awards that
          “make people laugh, then think” — because a mundane annoyance maps
          cleanly onto elementary probability.
        </p>
        <div className={calloutClass}>
          This page summarizes the publicly described model used by common
          blink-free calculators. It is not a reproduction of CSIRO internal
          data or a claim about any specific award citation details beyond the
          widely reported Svenson–Barnes framing.
        </div>
      </section>

      <section id="bf-tips" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to not blink in photos?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Take several frames instead of relying on one.</li>
          <li>Ask everyone to look toward the lens on a clear cue.</li>
          <li>Use adequate light so you can keep shutter speeds reasonably short.</li>
          <li>Avoid unnecessarily long exposures for posed groups.</li>
          <li>Use burst / continuous drive when available.</li>
          <li>Brief the group before the countdown.</li>
          <li>Review the frames before ending the session.</li>
          <li>Prefer a shutter that freezes expression when light allows.</li>
          <li>For large groups, plan more frames up front (see the chart).</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Do not force people to hold their eyes open uncomfortably. Normal
          blinking is healthy; the practical fix is timing, light, and multiple
          independent captures.
        </p>
      </section>

      <section id="bf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...BF_FAQS]} />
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
