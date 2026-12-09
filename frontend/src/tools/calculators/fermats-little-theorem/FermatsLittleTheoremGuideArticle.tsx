import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { FLT_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function FermatsLittleTheoremGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="flt-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is Fermat&apos;s Little Theorem?
        </h2>
        <p className="mt-3">
          A core modular-arithmetic result: if p is prime and a is not divisible
          by p, then a raised to p−1 leaves remainder 1 when divided by p.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          a^(p−1) ≡ 1 (mod p) · a^p ≡ a (mod p)
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Useful for reducing powers, finding inverses modulo primes, and
          screening composites — not a standalone primality proof.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="flt-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Worked examples
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          3^6 ≡ 1 (mod 7) · 2^4 ≡ 1 (mod 5) · 4^6 ≡ 1 (mod 7)
          <br />
          6^10 ≡ 1 (mod 11) · 7^7 ≡ 7 (mod 7) — general form only
        </div>
      </section>

      <section id="flt-inverse" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to find multiplicative inverses
        </h2>
        <p className="mt-3">
          From a^(p−1) ≡ 1, multiply by the inverse idea to get a^(p−2) ≡ a⁻¹
          (mod p) when gcd(a,p)=1.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          3⁻¹ ≡ 3^5 ≡ 5 (mod 7) · check: 3×5 = 15 ≡ 1 (mod 7)
        </div>
      </section>

      <section id="flt-prime" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Primality testing with Fermat&apos;s Little Theorem
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Pick n &gt; 1 and a base a with gcd(a,n)=1.</li>
          <li>Compute a^(n−1) mod n.</li>
          <li>If not 1, n is composite.</li>
          <li>If 1, n is only a probable prime for that base.</li>
        </ol>
        <p className={`mt-4 ${calloutClass}`}>
          Carmichael numbers can pass many Fermat tests while remaining
          composite. This calculator validates p with a deterministic trial
          check — not with a Fermat screen alone.
        </p>
      </section>

      <section id="flt-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Enter integer a (negatives allowed).</li>
          <li>Enter a prime p &gt; 1.</li>
          <li>Read a^(p−1) mod p, verification status, and steps.</li>
          <li>When coprime, also see a⁻¹ ≡ a^(p−2) (mod p).</li>
        </ol>
      </section>

      <section id="flt-props" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Important properties
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          p prime · gcd(a,p)=1 ⇒ a^(p−1)≡1 · always a^p≡a
          <br />
          a⁻¹ ≡ a^(p−2) (mod p) · Fermat tests ≠ primality proofs
        </div>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="flt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...FLT_FAQS]} />
        </div>
      </section>
    </div>
  );
}
