import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { HASH_EXAMPLES } from './types';
import { HI_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const sha256Hello = HASH_EXAMPLES.find((e) => e.label === 'SHA-256')!.hash;

export function HashIdentifierGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Hash Identifier helps you classify a pasted digest by length and
          format—listing possible algorithms rather than claiming certainty from
          hex length alone—and optionally generate digests locally.
        </p>
      </section>

      <section id="hi-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is a hash?</h2>
        <p className="mt-3 text-muted-foreground">
          A cryptographic hash function maps arbitrary input to a fixed-length
          digest. Tiny input changes avalanche into very different digests.
          Hashing is generally one-way and is not encryption.
        </p>
        <div className={formulaBox}>
          <p>
            Example: SHA-256(&quot;hello&quot;) ={' '}
            <code className="break-all text-xs">{sha256Hello}</code>
          </p>
        </div>
      </section>

      <section id="hi-functions" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What are hash functions?
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Deterministic fixed-length output</li>
          <li>Efficient to compute</li>
          <li>Avalanche effect</li>
          <li>Preimage / second-preimage / collision resistance goals</li>
        </ul>
      </section>

      <section id="hi-tables" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Hash tables</h2>
        <p className="mt-3 text-muted-foreground">
          A hash table is a data structure that maps keys to buckets via a hash
          function for fast lookup. That engineering concept is separate from a
          cryptographic digest pasted into this tool.
        </p>
      </section>

      <section id="hi-identify" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I identify a hash function?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Trim whitespace and check hex (or structured encoding).</li>
          <li>Count hex characters → bytes and bits.</li>
          <li>List algorithms that emit that digest size.</li>
          <li>Treat results as possible matches, not proof.</li>
        </ol>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[300px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Algorithm</th>
                <th className="py-2 pr-3 font-semibold">Bits</th>
                <th className="py-2 font-semibold">Hex chars</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                ['MD5', '128', '32'],
                ['SHA-1', '160', '40'],
                ['SHA-224', '224', '56'],
                ['SHA-256', '256', '64'],
                ['SHA-384', '384', '96'],
                ['SHA-512', '512', '128'],
                ['SHA3-256', '256', '64'],
                ['RIPEMD-160', '160', '40'],
              ].map(([a, b, h]) => (
                <tr key={a} className="border-b border-border/70">
                  <td className="py-2 pr-3">{a}</td>
                  <td className="py-2 pr-3">{b}</td>
                  <td className="py-2">{h}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="hi-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use Omega&apos;s hash identifier
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Paste a hash (or click an example).</li>
          <li>Review length, bits, and possible algorithms.</li>
          <li>Or switch to Generate to hash local text with MD5/SHA-*.</li>
        </ol>
        <div className={calloutClass}>
          Matching digest length does not prove which algorithm produced the
          value.
        </div>
      </section>

      <section id="hi-encrypt" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Is hashing the same as encryption?
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[280px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Hashing</th>
                <th className="py-2 font-semibold">Encryption</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border/70">
                <td className="py-2 pr-3">One-way digest</td>
                <td className="py-2">Reversible with a key</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Integrity / fingerprints</td>
                <td className="py-2">Confidentiality</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="hi-algos" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Common hash algorithms
        </h2>
        <p className="mt-3 text-muted-foreground">
          MD5 and SHA-1 remain in legacy systems but are unsuitable for modern
          collision-resistant security. Prefer SHA-2, SHA-3, or BLAKE2 for
          digests, and Argon2/bcrypt for passwords.
        </p>
      </section>

      <section id="hi-limits" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Hash identification limitations
        </h2>
        <p className="mt-3 text-muted-foreground">
          Identical lengths span multiple algorithms; raw hex lacks metadata;
          truncated digests confuse classifiers; salted password hashes often
          use structured encodings instead of bare hex.
        </p>
      </section>

      <section id="hi-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...HI_FAQS]} />
        </div>
      </section>
    </article>
  );
}
