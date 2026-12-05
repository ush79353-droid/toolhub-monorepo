import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PE_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tableWrap = 'mt-4 overflow-x-auto';
const tableClass =
  'w-full min-w-[20rem] border-collapse text-sm text-accent [&_th]:border [&_th]:border-border [&_th]:bg-muted/40 [&_th]:px-2 [&_th]:py-1.5 [&_th]:text-left [&_td]:border [&_td]:border-border [&_td]:px-2 [&_td]:py-1.5';

function bits(L: number, N: number): string {
  return (L * Math.log2(N)).toFixed(2);
}

export function PasswordEntropyGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Password Entropy Calculator estimates theoretical entropy in bits
          from password length and the size of the unique character pool—without
          ever asking for your real password.
        </p>
      </section>

      <section id="pe-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is password entropy?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Password entropy measures unpredictability. Longer passwords and larger
          character pools increase the number of possible strings (N^L). Random
          selection from that pool yields about L × log₂(N) bits of entropy.
          Predictable human choices usually deliver less.
        </p>
      </section>

      <section id="pe-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this password entropy calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enable or disable lowercase letters (a–z).</li>
          <li>Enable or disable uppercase letters (A–Z).</li>
          <li>Enable or disable digits (0–9).</li>
          <li>Enable or disable the configured symbol set.</li>
          <li>Optionally open Custom characters and add extra glyphs.</li>
          <li>Enter password length L.</li>
          <li>Review entropy H, pool size N, combinations, and strength.</li>
        </ol>
        <div className={formulaBox}>
          <p>
            Demo: L=12, N=94 (26+26+10+32) → H ≈{' '}
            <strong>{bits(12, 94)} bits</strong> (Strong band).
          </p>
        </div>
      </section>

      <section id="pe-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Password entropy formula
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>H = L × log₂(N)</strong>
          </p>
          <p>H = entropy (bits) · L = length · N = unique pool size</p>
          <p>
            Example: L = 12, N = 94 → H = 12 × log₂(94) ≈ {bits(12, 94)} bits
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Increasing L multiplies entropy linearly for a fixed N. Growing N
          helps, but length usually moves the needle faster.
        </p>
      </section>

      <section id="pe-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate password entropy? Examples
        </h2>
        <div className={tableWrap}>
          <table className={tableClass}>
            <thead>
              <tr>
                <th>Character set</th>
                <th>Pool size</th>
                <th>Length</th>
                <th>Entropy (bits)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Lowercase only</td>
                <td>26</td>
                <td>8</td>
                <td>{bits(8, 26)}</td>
              </tr>
              <tr>
                <td>Lowercase + uppercase</td>
                <td>52</td>
                <td>10</td>
                <td>{bits(10, 52)}</td>
              </tr>
              <tr>
                <td>Letters + numbers</td>
                <td>62</td>
                <td>12</td>
                <td>{bits(12, 62)}</td>
              </tr>
              <tr>
                <td>Letters + numbers + symbols</td>
                <td>94</td>
                <td>12</td>
                <td>{bits(12, 94)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={calloutClass}>
          Worked step: letters+numbers+symbols → N=94, L=12 → log₂(94) ≈ 6.555 →
          12 × 6.555 ≈ {bits(12, 94)} bits.
        </div>
      </section>

      <section id="pe-limits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Password entropy is not all that matters
        </h2>
        <p className="mt-3 text-muted-foreground">
          Dictionary words, keyboard patterns, reuse, phishing, credential
          stuffing, and weak hashing can defeat high nominal entropy. Prefer
          password managers, unique secrets, modern hashing, and MFA.
        </p>
        <div className={calloutClass}>
          Human-generated passwords are rarely uniformly random. Treat the
          calculator’s bits as an upper-bound estimate for the configured pool,
          not a guarantee of real-world resistance.
        </div>
      </section>

      <section id="pe-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PE_FAQS]} />
        </div>
      </section>
    </article>
  );
}
