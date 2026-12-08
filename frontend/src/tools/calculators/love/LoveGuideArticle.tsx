import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { LOVE_FAQS } from './content';

const related = [
  { slug: 'drake-equation-for-love-calculator', label: 'Drake Equation for Love' },
  { slug: 'age-calculator', label: 'Age Calculator' },
  { slug: 'percentage-calculator', label: 'Percentage Calculator' },
  { slug: 'dating-theory-calculator', label: 'Dating Theory Calculator' },
] as const;

export function LoveGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="love-defs" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Definitions of Love
        </h2>
        <p className="mt-3">
          Love can mean romantic affection, deep friendship, family bonds, or
          self-care. People experience and express it differently across
          cultures and relationships.
        </p>
      </section>

      <section id="love-approach" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Approaching Love
        </h2>
        <p className="mt-3">
          Attraction, emotional connection, shared interests, personality
          differences, communication, mutual respect, and understanding all
          shape how relationships grow. Names and numerical scores cannot
          accurately judge a partnership.
        </p>
      </section>

      <section id="love-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Does the Love Calculator Work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Enter two names.</li>
          <li>Normalize (trim, lowercase, collapse spaces).</li>
          <li>Sort so order does not matter, then join them.</li>
          <li>Hash the string and map to an integer 0–100.</li>
          <li>Show the percentage with a playful message.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="love-meaning" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Does a Love Percentage Mean?
        </h2>
        <p className="mt-3">
          A high score does not guarantee success, and a low score does not mean
          incompatibility. Treat the result as entertainment — real
          compatibility needs mutual understanding.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="love-strong" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Makes a Relationship Strong?
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Trust and honesty</li>
          <li>Respect and emotional support</li>
          <li>Clear communication</li>
          <li>Shared values and healthy boundaries</li>
          <li>Constructive conflict resolution</li>
        </ul>
      </section>

      <section id="love-tips" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Tips for Building a Healthy Relationship
        </h2>
        <p className="mt-3">
          Listen actively, show appreciation, keep promises, give space when
          needed, and ask for help when conflicts feel stuck. Small consistent
          habits matter more than a calculator score.
        </p>
      </section>

      <section id="love-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...LOVE_FAQS]} />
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
                className="font-medium text-primary underline-offset-2 hover:underline"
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
