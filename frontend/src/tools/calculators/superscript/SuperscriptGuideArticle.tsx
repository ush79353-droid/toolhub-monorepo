import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { convertToSuperscript } from './calculation';
import { SUP_FAQS } from './content';
import {
  SUPERSCRIPT_DIGITS,
  SUPERSCRIPT_SMALL,
} from '../subscript/mappings';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const x2 = convertToSuperscript('x2');
const ten3 = convertToSuperscript('10^3');
const emc = convertToSuperscript('E = mc2');

export function SuperscriptGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Superscript Generator converts supported characters into Unicode
          superscript forms for exponents, powers, and portable plain-text
          math. A complementary Subscript section produces lowered characters
          for chemistry-style indices.
        </p>
        <div className={calloutClass}>
          Examples: x2 → <span className="font-mono">{x2}</span>
          {' · '}
          10^3 → <span className="font-mono">{ten3}</span>
          {' · '}
          E = mc2 → <span className="font-mono">{emc}</span>
        </div>
      </section>

      <section id="sup-def" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Definition of a superscript: What is a superscript?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A superscript sits slightly above the normal baseline and is often
          drawn smaller. Unicode provides dedicated characters such as ² and ⁿ
          so the raised look travels in plain text—unlike CSS or word-processor
          styling that may vanish on paste.
        </p>
        <p className="mt-3 text-muted-foreground">
          Common examples include{' '}
          <span className="font-mono">{x2}</span>,{' '}
          <span className="font-mono">{convertToSuperscript('103')}</span>,{' '}
          <span className="font-mono">{convertToSuperscript('an')}</span>, and{' '}
          <span className="font-mono">{emc}</span>.
        </p>
        <div className={calloutClass}>
          Need lowered characters? Use the accordion below or the dedicated{' '}
          <Link
            href="/tools/subscript-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Subscript Generator
          </Link>
          .
        </div>
      </section>

      <section id="sup-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to do a superscript
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>
            Built-in formatting in Word or Google Docs (Format → Text →
            Superscript). Shortcuts vary by OS and app.
          </li>
          <li>
            Keyboard shortcuts where the host application defines them—always
            check the app’s docs.
          </li>
          <li>
            Unicode superscript characters from this generator for portable
            plain text.
          </li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Quick samples:{' '}
          <span className="font-mono">{x2}</span>,{' '}
          <span className="font-mono">{convertToSuperscript('m3')}</span>,{' '}
          <span className="font-mono">{convertToSuperscript('104')}</span>.
        </p>
      </section>

      <section id="sup-mechanics" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The mechanics behind the tool: How to use our Superscript Generator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter or paste text into the input field.</li>
          <li>The generator identifies supported characters.</li>
          <li>
            Each supported character is mapped to its Unicode superscript
            equivalent.
          </li>
          <li>Unsupported characters remain unchanged.</li>
          <li>The output updates automatically.</li>
          <li>Copy the generated text.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Unlike traditional formatting, Unicode conversion changes the
          characters themselves so the result survives plain-text paste.
        </p>
      </section>

      <section id="sup-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why do only some characters have a superscript version?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Unicode coverage grew unevenly: digits and many lowercase letters
          exist, while some uppercase letters and symbols do not. Visual
          resemblance is not enough—this tool only emits verified code points.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-white">
          <table className="w-full min-w-[14rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Supported</th>
                <th className="px-3 py-2 font-semibold">Superscript</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[...SUPERSCRIPT_DIGITS, ...SUPERSCRIPT_SMALL].map((row) => (
                <tr key={row.regular} className="border-b border-border">
                  <td className="px-3 py-2 font-mono">{row.regular}</td>
                  <td className="px-3 py-2 font-mono text-accent">
                    {row.mapped}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="sup-science" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use superscripts in sciences and academia
        </h2>
        <h3 className="mt-4 text-lg font-semibold text-accent">
          Chemistry, maths, and physics
        </h3>
        <p className="mt-2 text-muted-foreground">
          Use superscripts for exponents, powers, scientific notation, and some
          charge notations. Chemical{' '}
          <em>subscripts</em> (H₂O) and superscript charges serve different
          roles—expand the Subscript section for indices.
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <span className="font-mono">{x2}</span>,{' '}
            <span className="font-mono">{convertToSuperscript('x3')}</span>
          </li>
          <li>
            <span className="font-mono">{convertToSuperscript('106')}</span>
          </li>
          <li>
            <span className="font-mono">{convertToSuperscript('cm3')}</span>
          </li>
        </ul>
        <h3 className="mt-4 text-lg font-semibold text-accent">
          Academic citations
        </h3>
        <p className="mt-2 text-muted-foreground">
          Some papers and footnotes use raised reference numbers. Citation
          styles differ—follow your style guide. Unicode superscripts can help
          in plain-text drafts, but publishers often prefer native document
          styling.
        </p>
      </section>

      <section id="sup-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...SUP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
