import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ALDRETE_FAQS } from './content';

export function AldreteGuideArticle() {
  return (
    <article className="prose prose-sm max-w-none text-accent">
      <section id="what-is" className="scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">
          What Is the Aldrete Score?
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The Aldrete postanesthetic recovery score evaluates recovery after
          anesthesia across five physiologic domains. Each domain scores 0, 1,
          or 2 points for a maximum of 10. This page uses the original 1970
          color-based form (Aldrete &amp; Kroulik), not the later
          oxygen-saturation modification.
        </p>
      </section>

      <section id="categories" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">Scoring Categories</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>Consciousness — fully awake / arousable / not responding</li>
          <li>Mobility — four / two / zero extremities on command</li>
          <li>Respiration — normal deep breathing or cough / limited or dyspnea / apnea</li>
          <li>
            Circulation — BP within ±20% / 20–49% deviation / ≥50% deviation vs
            pre-anesthetic
          </li>
          <li>Color — normal / pale, dusky, blotchy, or jaundiced / cyanotic</li>
        </ul>
      </section>

      <section id="interpretation" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">Interpretation</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          <li>9–10 — commonly cited PACU readiness threshold</li>
          <li>≤8 — commonly prompts continued close observation</li>
        </ul>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Thresholds are educational context only. Discharge is never authorized
          by this calculator alone. Overview:{' '}
          <a
            href="https://www.ncbi.nlm.nih.gov/books/NBK594237/"
            className="text-primary underline-offset-2 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            NCBI Bookshelf NBK594237
          </a>
          .
        </p>
      </section>

      <section id="how-to" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">How to Use</h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>Select one option for each of the five categories.</li>
          <li>Read the total Aldrete score (0–10) and band note.</li>
          <li>Use Reload calculator to clear all selections.</li>
        </ol>
      </section>

      <section id="faq" className="mt-8 scroll-mt-24">
        <h2 className="text-xl font-semibold text-accent">FAQ</h2>
        <FAQAccordion items={[...ALDRETE_FAQS]} />
      </section>
    </article>
  );
}
