import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  ipv4ToBinary,
  ipv4ToDecimal,
  ipv4ToHexadecimal,
  ipv4ToOctal,
  validateIPv4,
} from './calculation';
import { IP_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const ex = validateIPv4('192.168.0.1')!;
const exHex = ipv4ToHexadecimal(ex);
const exBin = ipv4ToBinary(ex);
const exOct = ipv4ToOctal(ex);
const exDec = ipv4ToDecimal(ex).toString(10);

export function IpAddressGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          An IP address identifies a device on a network. The same IPv4 address
          can be written as dotted-decimal, binary, hexadecimal, decimal, or
          octal. IPv6 uses 128-bit hexadecimal groups. This converter maps
          between those representations locally in your browser.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/ip-subnet-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            IP Subnet Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/bandwidth-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Bandwidth Calculator
          </Link>
          .
        </div>
      </section>

      <section id="ip-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this IP address converter
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the input format (or Auto-detect).</li>
          <li>
            Choose IPv4/IPv6 standard, Binary, Hexadecimal, Decimal, or Octal.
          </li>
          <li>Enter or paste the address.</li>
          <li>Read the conversion results.</li>
          <li>Copy one row or copy all.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Auto-detect prefers IPv4/IPv6 dotted forms, then binary, hex, and
          decimal. Ambiguous digit strings are treated as decimal—select Octal
          explicitly when you mean octal.
        </p>
      </section>

      <section id="ip-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to manually convert an address from IP to hex, binary, decimal,
          and octal
        </h2>
        <p className="mt-3 text-muted-foreground">
          Worked IPv4 example: <strong>192.168.0.1</strong>
        </p>
      </section>

      <section id="ip-hex" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">IP to hex</h2>
        <p className="mt-3 text-muted-foreground">
          Convert each octet to two hexadecimal digits.
        </p>
        <div className={formulaBox}>
          <p>192 = C0 · 168 = A8 · 0 = 00 · 1 = 01</p>
          <p>
            Result: {exHex.dotted} (continuous: {exHex.continuous})
          </p>
        </div>
      </section>

      <section id="ip-binary" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">IP to binary</h2>
        <p className="mt-3 text-muted-foreground">
          Convert each decimal octet into exactly eight bits (32 bits total).
        </p>
        <div className={formulaBox}>
          <p>Result: {exBin}</p>
        </div>
      </section>

      <section id="ip-octal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">IP to octal</h2>
        <p className="mt-3 text-muted-foreground">
          Convert each octet from decimal to octal (three digits with leading
          zeros).
        </p>
        <div className={formulaBox}>
          <p>Result: {exOct.dotted}</p>
        </div>
      </section>

      <section id="ip-decimal" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">IP to decimal</h2>
        <div className={formulaBox}>
          <p className="font-medium">
            D = A × 256³ + B × 256² + C × 256 + D₄
          </p>
          <p>
            192×256³ + 168×256² + 0×256 + 1 = {exDec}
          </p>
        </div>
      </section>

      <section id="ip-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...IP_FAQS]} />
        </div>
      </section>
    </article>
  );
}
