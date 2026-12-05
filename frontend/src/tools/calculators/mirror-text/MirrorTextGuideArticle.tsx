import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { MT_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

export function MirrorTextGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Mirror Text Generator reverses or Unicode-mirrors your text in
          real time for creative captions, demos, and playful typography.
        </p>
      </section>

      <section id="mt-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is mirror writing? Why should I mirror a text?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Mirror writing can mean reversing character order, flipping word
          order, or substituting characters with Unicode glyphs that look
          mirrored. People use it for social posts, decorative usernames, and
          classroom demos. Reversing order is not the same as replacing letters
          with mirrored lookalikes.
        </p>
      </section>

      <section id="mt-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I mirror text without a mirror text generator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Manually reverse the character sequence.</li>
          <li>Write from right to left on paper.</li>
          <li>Reverse each word while keeping positions.</li>
          <li>Substitute supported mirror pairs by hand.</li>
        </ol>
        <div className={calloutClass}>
          Manual mirroring is slow and error-prone for long text—especially with
          emoji and punctuation—so an online generator is usually easier.
        </div>
      </section>

      <section id="mt-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The mirror text converter — Example
        </h2>
        <div className={formulaBox}>
          <p>
            <strong>Hello</strong> → reverse → <code>olleH</code>
          </p>
          <p>
            <strong>Hello World</strong> → reverse text →{' '}
            <code>dlroW olleH</code>
          </p>
          <p>
            Reverse each word → <code>olleH dlroW</code>
          </p>
          <p>
            Reverse word order → <code>World Hello</code>
          </p>
          <p className="pt-1 font-medium">Omega Calculator — all modes</p>
          <p>
            Reverse text → <code>rotaluclaC agemO</code>
          </p>
          <p>
            Mirror characters → letters without pairs stay; punctuation pairs
            flip if present
          </p>
          <p>
            Reverse each word → <code>agemO rotaluclaC</code>
          </p>
          <p>
            Reverse word order → <code>Calculator Omega</code>
          </p>
          <p>
            Mirror words and text → map pairs, then reverse graphemes
          </p>
        </div>
      </section>

      <section id="mt-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our Mirror Text Generator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Open the Mirror Text Generator.</li>
          <li>Enter your text.</li>
          <li>Select the transformation mode.</li>
          <li>View the live mirrored output.</li>
          <li>Copy or share the result.</li>
        </ol>
      </section>

      <section id="mt-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Applications of mirror text
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Social media captions and bios</li>
          <li>Creative typography and messaging</li>
          <li>Digital artwork and decorative usernames</li>
          <li>Educational demos of Unicode and reversal</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Not every app or font displays special Unicode the same way—preview
          before publishing.
        </p>
      </section>

      <section id="mt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...MT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
