import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CIDR_REF_TABLE, generateNetworkResults } from './calculation';
import { CIDR_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const diagramClass =
  'mt-4 overflow-hidden rounded-xl border border-border bg-muted/20 p-4 text-sm';

const ex24 = generateNetworkResults([172, 16, 1, 0], 24);
const ex8 = generateNetworkResults([10, 0, 0, 0], 8);

export function CidrGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          A CIDR calculator helps plan IPv4 networks with Classless
          Inter-Domain Routing: convert a prefix into network, broadcast,
          masks, and host counts—or decompose an arbitrary IP range into the
          smallest exact set of CIDR blocks.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>What determines inter-domain routing?</li>
          <li>How to calculate subnet mask from CIDR notation</li>
          <li>How to calculate IP range from CIDR</li>
          <li>How to calculate CIDR from IP range</li>
        </ul>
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
            href="/tools/ip-address-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            IP Address Converter
          </Link>
          .
        </div>
      </section>

      <section id="cidr-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the CIDR range calculator
        </h2>
        <p className="mt-3 font-medium text-accent">CIDR to IP range</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select CIDR to IP range.</li>
          <li>Enter the four IPv4 octets and the CIDR prefix.</li>
          <li>Review network, broadcast, masks, and host counts.</li>
          <li>Copy or share the result.</li>
        </ol>
        <p className="mt-3 font-medium text-accent">IP range to CIDR</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select IP range to CIDR.</li>
          <li>Enter start and end addresses.</li>
          <li>Review the minimal exact CIDR block list.</li>
          <li>Copy individual blocks or the full set.</li>
        </ol>
      </section>

      <section id="cidr-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is classless inter-domain routing (CIDR)?
        </h2>
        <p className="mt-3 text-muted-foreground">
          CIDR allocates and routes IPv4 addresses with variable-length
          prefixes instead of fixed Class A/B/C sizes. A prefix like{' '}
          <span className="font-mono">192.168.1.0/24</span> means 24 network
          bits and 8 host bits. That improves address utilization and enables
          route aggregation on the modern Internet.
        </p>
      </section>

      <section id="cidr-notation" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is CIDR notation?
        </h2>
        <div className={formulaBox}>
          <p className="font-mono font-semibold">192.168.1.0/24</p>
          <p>
            Network address <span className="font-mono">192.168.1.0</span> with
            prefix length 24 (mask <span className="font-mono">255.255.255.0</span>
            ).
          </p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[22rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">CIDR</th>
                <th className="px-3 py-2 font-semibold">Subnet mask</th>
                <th className="px-3 py-2 font-semibold">Total addresses</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {CIDR_REF_TABLE.map((row) => (
                <tr
                  key={row.cidr}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-3 py-2 font-mono">/{row.cidr}</td>
                  <td className="px-3 py-2 font-mono">{row.mask}</td>
                  <td className="px-3 py-2 font-mono">
                    {row.total.toLocaleString('en-US')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="cidr-range-from" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate IP range from CIDR
        </h2>
        <p className="mt-3 text-muted-foreground">
          Three steps: find the subnet mask, apply it (AND) to get the network
          address, then determine broadcast and usable hosts. Example:{' '}
          <span className="font-mono">172.16.1.0/24</span>.
        </p>
      </section>

      <section id="cidr-find-mask" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Find the subnet mask
        </h2>
        <div className={diagramClass}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Diagram A — 32-bit mask (/24)
          </p>
          <div className="flex flex-wrap gap-1 font-mono text-[11px] sm:text-xs">
            {Array.from({ length: 24 }, (_, i) => (
              <span
                key={`n${i}`}
                className="rounded bg-sky-200 px-1 py-0.5 text-sky-950"
              >
                1
              </span>
            ))}
            {Array.from({ length: 8 }, (_, i) => (
              <span
                key={`h${i}`}
                className="rounded bg-amber-100 px-1 py-0.5 text-amber-950"
              >
                0
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Sky = network bits (24) · Amber = host bits (8) → mask{' '}
            <span className="font-mono">255.255.255.0</span>
          </p>
        </div>
      </section>

      <section id="cidr-apply-mask" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Apply the subnet mask
        </h2>
        <div className={diagramClass}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Diagram B — bitwise AND
          </p>
          <p className="font-mono text-xs sm:text-sm">
            IP &nbsp;&nbsp; {ex24.binaryIp}
          </p>
          <p className="font-mono text-xs sm:text-sm">
            Mask {ex24.subnetMask}
          </p>
          <p className="mt-2 font-mono text-sm font-semibold">
            Network = {ex24.networkAddress}
          </p>
        </div>
      </section>

      <section id="cidr-determine-range" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Determine the IP range
        </h2>
        <div className={diagramClass}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Diagram C — network range
          </p>
          <div className="grid gap-2 sm:grid-cols-3">
            <div className="rounded-lg border border-border bg-white px-3 py-2">
              <p className="text-[11px] text-muted-foreground">Network</p>
              <p className="font-mono text-sm">{ex24.networkAddress}</p>
            </div>
            <div className="rounded-lg border border-primary/30 bg-primary/5 px-3 py-2">
              <p className="text-[11px] text-muted-foreground">Usable</p>
              <p className="font-mono text-sm">
                {ex24.firstUsable} – {ex24.lastUsable}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-white px-3 py-2">
              <p className="text-[11px] text-muted-foreground">Broadcast</p>
              <p className="font-mono text-sm">{ex24.broadcastAddress}</p>
            </div>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Total {ex24.totalAddresses.toLocaleString('en-US')} · usable{' '}
            {ex24.usableHosts.toLocaleString('en-US')}
          </p>
        </div>
        <div className={calloutClass}>
          FAQ check: <span className="font-mono">10.0.0.0/8</span> → network{' '}
          {ex8.networkAddress}, broadcast {ex8.broadcastAddress}, total{' '}
          {ex8.totalAddresses.toLocaleString('en-US')}.
        </div>
      </section>

      <section id="cidr-from-range" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate CIDR from IP range
        </h2>
        <p className="mt-3 text-muted-foreground">
          Example: <span className="font-mono">10.0.0.0</span>–
          <span className="font-mono">10.0.0.255</span> →{' '}
          <span className="font-mono">10.0.0.0/24</span>. Non-aligned ranges
          need multiple blocks.
        </p>
        <div className={diagramClass}>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Diagram D — CIDR decomposition
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            {['10.0.0.0/24', '10.0.1.0/24', '10.0.2.0/24', '10.0.3.0/24'].map(
              (c) => (
                <div
                  key={c}
                  className="flex-1 rounded-lg border border-sky-200 bg-sky-50 px-2 py-2 text-center font-mono text-xs text-sky-950"
                >
                  {c}
                </div>
              )
            )}
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[24rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">CIDR block</th>
                <th className="px-3 py-2 font-semibold">Start IP</th>
                <th className="px-3 py-2 font-semibold">End IP</th>
                <th className="px-3 py-2 font-semibold">Prefix</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {[
                ['10.0.0.0/24', '10.0.0.0', '10.0.0.255', '24'],
                ['10.0.1.0/24', '10.0.1.0', '10.0.1.255', '24'],
                ['10.0.2.0/24', '10.0.2.0', '10.0.2.255', '24'],
                ['10.0.3.0/24', '10.0.3.0', '10.0.3.255', '24'],
              ].map(([c, s, e, p]) => (
                <tr key={c} className="border-b border-border last:border-0">
                  <td className="px-3 py-2 font-mono">{c}</td>
                  <td className="px-3 py-2 font-mono">{s}</td>
                  <td className="px-3 py-2 font-mono">{e}</td>
                  <td className="px-3 py-2 font-mono">{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="cidr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...CIDR_FAQS]} />
        </div>
      </section>
    </article>
  );
}
