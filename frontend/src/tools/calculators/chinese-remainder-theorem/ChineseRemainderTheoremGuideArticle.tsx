import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { CRT_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function ChineseRemainderTheoremGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="crt-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is the Chinese Remainder Theorem?
        </h2>
        <p className="mt-3">
          The CRT solves simultaneous congruences with different moduli. When
          moduli are pairwise coprime, a unique solution exists modulo their
          product.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          x ≡ a₁ (mod m₁), x ≡ a₂ (mod m₂), …
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Congruence means equal remainders; pairwise coprime means every pair
          of moduli has gcd 1.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="crt-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How does the Chinese Remainder Theorem work?
        </h2>
        <p className="mt-3">
          Example: x ≡ 2 (mod 3) and x ≡ 3 (mod 5). The number 8 works: 8 mod 3 =
          2 and 8 mod 5 = 3.
        </p>
        <div className={`mt-4 ${formulaClass}`}>x ≡ 8 (mod 15)</div>
      </section>

      <section id="crt-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Chinese Remainder Theorem formula
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          M = Π mᵢ · Mᵢ = M/mᵢ · yᵢ = Mᵢ⁻¹ (mod mᵢ)
          <br />
          x ≡ Σ aᵢ Mᵢ yᵢ (mod M)
        </div>
        <p className="mt-3">
          Modular inverses exist because pairwise coprimality makes gcd(Mᵢ, mᵢ)
          = 1.
        </p>
      </section>

      <section id="crt-method" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to solve the Chinese Remainder Theorem
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Write the system and identify aᵢ, mᵢ.</li>
          <li>Check pairwise coprimality (or gcd compatibility).</li>
          <li>Compute M (or combine with LCMs).</li>
          <li>Form partial products and inverses (classical).</li>
          <li>Sum, reduce modulo M, verify each congruence.</li>
        </ol>
      </section>

      <section id="crt-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Chinese Remainder Theorem examples
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          (2,3)+(3,5) → 8 mod 15
          <br />
          + (2,7) → 23 mod 105
          <br />
          (−1,5)+(2,3) → 14 mod 15
          <br />
          (2,6)+(5,9) → 14 mod 18 · (1,4)+(2,6) → none
        </div>
      </section>

      <section id="crt-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Understanding modular arithmetic
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[18rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">x</th>
                <th className="py-2 pr-3 font-medium">mod 3</th>
                <th className="py-2 pr-3 font-medium">mod 5</th>
                <th className="py-2 font-medium">mod 7</th>
              </tr>
            </thead>
            <tbody>
              {[
                [8, 2, 3, 1],
                [23, 2, 3, 2],
                [38, 2, 3, 3],
                [53, 2, 3, 4],
              ].map(([x, a, b, c]) => (
                <tr key={x} className="border-b border-border/60">
                  <td className="py-1.5 pr-3 tabular-nums">{x}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{a}</td>
                  <td className="py-1.5 pr-3 tabular-nums">{b}</td>
                  <td className="py-1.5 tabular-nums">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          Remainders repeat every modulus; CRT finds x matching several patterns
          at once.
        </p>
      </section>

      <section id="crt-generalized" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Generalized Chinese Remainder Theorem
        </h2>
        <p className="mt-3">
          For x ≡ a (mod m) and x ≡ b (mod n), a solution exists iff a ≡ b (mod
          gcd(m,n)). Then it is unique modulo lcm(m,n) = mn / gcd(m,n).
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          gcd(6,9)=3 | (5−2) → x ≡ 14 (mod 18)
        </div>
      </section>

      <section id="crt-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Applications of the Chinese Remainder Theorem
        </h2>
        <p className="mt-3">
          Computer science, cryptography, number theory, parallel computation,
          scheduling, and coding/error detection all use CRT-style
          reconstructions from modular pieces.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="crt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...CRT_FAQS]} />
        </div>
      </section>
    </div>
  );
}
