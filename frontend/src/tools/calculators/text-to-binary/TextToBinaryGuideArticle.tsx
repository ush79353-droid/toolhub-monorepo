import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { ASCII_BINARY_SAMPLES, T2B_FAQS } from './content';

const related = [
  { slug: 'binary-to-text-converter', label: 'Binary to Text Converter' },
  { slug: 'ascii-converter', label: 'ASCII Converter' },
  { slug: 'text-to-hexadecimal-converter', label: 'Text-to-Hexadecimal Converter' },
  { slug: 'hex-to-text-converter', label: 'Hex-to-Text Converter' },
  { slug: 'binary-converter', label: 'Binary Converter' },
] as const;

export function TextToBinaryGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="t2b-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to use this binary converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Type or paste text into the Enter the text box.</li>
          <li>Choose a character encoding.</li>
          <li>Select your preferred separator.</li>
          <li>Read the generated result under Binary conversion.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          UTF-8 is recommended for emojis and most languages. UTF-16 options use
          an explicit byte order with no BOM. Windows-1252 is for legacy Western
          European text only.
        </p>
      </section>

      <section id="t2b-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What Is Binary Code?
        </h2>
        <p className="mt-3">
          Binary is a base-2 number system using only 0 and 1. Computers store
          and process data as bits; eight bits make one byte.
        </p>
      </section>

      <section id="t2b-work" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How Does Text-to-Binary Conversion Work?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Text contains characters.</li>
          <li>A character encoding turns characters into bytes.</li>
          <li>Each byte is eight bits.</li>
          <li>Each byte is written as an eight-digit binary number.</li>
          <li>Those groups are joined with your separator.</li>
        </ol>
      </section>

      <section id="t2b-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to Convert Text to Binary Manually
        </h2>
        <p className="mt-3">
          Character <strong>A</strong> → ASCII/UTF-8 decimal <strong>65</strong>{' '}
          → binary <span className="font-mono">01000001</span>. Divide by two
          repeatedly (or use bit place values 128…1) and pad to eight bits.
        </p>
      </section>

      <section id="t2b-enc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Understanding Character Encoding
        </h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[24rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left">
                <th className="px-3 py-2">Encoding</th>
                <th className="px-3 py-2">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/70">
                <td className="px-3 py-2 font-medium">UTF-8</td>
                <td className="px-3 py-2">Variable-length Unicode encoding</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="px-3 py-2 font-medium">UTF-16</td>
                <td className="px-3 py-2">
                  Unicode with 16-bit code units (LE here, no BOM)
                </td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="px-3 py-2 font-medium">UTF-16LE</td>
                <td className="px-3 py-2">Little-endian byte order</td>
              </tr>
              <tr className="border-b border-border/70">
                <td className="px-3 py-2 font-medium">UTF-16BE</td>
                <td className="px-3 py-2">Big-endian byte order</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium">Windows-1252</td>
                <td className="px-3 py-2">Legacy Western European encoding</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="t2b-ascii" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          ASCII and Binary Conversion
        </h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[18rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-left">
                <th className="px-3 py-2">Character</th>
                <th className="px-3 py-2">Decimal</th>
                <th className="px-3 py-2">Binary</th>
              </tr>
            </thead>
            <tbody>
              {ASCII_BINARY_SAMPLES.map((row) => (
                <tr key={row.ch} className="border-b border-border/70">
                  <td className="px-3 py-2">{row.ch}</td>
                  <td className="px-3 py-2 tabular-nums">{row.decimal}</td>
                  <td className="px-3 py-2 font-mono">{row.binary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="t2b-numbers" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Binary Representation of Numbers
        </h2>
        <p className="mt-3">
          The character <span className="font-mono">&quot;5&quot;</span> in
          UTF-8 is <span className="font-mono">00110101</span>. The numeric
          value 5 in binary is <span className="font-mono">101</span> (or{' '}
          <span className="font-mono">00000101</span> in eight bits). Do not
          confuse text encoding with numeric conversion.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="t2b-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          FAQs
        </h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...T2B_FAQS]} />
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
