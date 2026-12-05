import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  buildCidrReferenceTable,
  calculateSubnetDetails,
  validateIPv4,
} from './calculation';
import { SUB_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td =
  'border-b border-border/70 px-3 py-2 text-sm tabular-nums text-muted-foreground';

const ex24 = calculateSubnetDetails(validateIPv4('192.168.1.100')!, 24);
const ex26 = calculateSubnetDetails(validateIPv4('192.168.1.100')!, 26);
const cidrTable = buildCidrReferenceTable();
const common = [8, 16, 24, 25, 26, 27, 28, 29, 30, 31, 32];

export function IpSubnetGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Subnetting splits an IPv4 network into smaller blocks. Given an IP and
          a CIDR prefix or contiguous subnet mask, this calculator derives the
          network, broadcast, wildcard, host counts, and usable range—using
          unsigned 32-bit arithmetic.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/ip-address-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            IP Address Converter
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

      <section id="sub-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is an IP subnet?
        </h2>
        <p className="mt-3 text-muted-foreground">
          An IP address identifies an interface. A subnet is a contiguous group
          of addresses that share a common network prefix. Subnetting improves
          routing efficiency, limits broadcast domains, and organizes address
          space. The mask separates network bits from host bits.
        </p>
      </section>

      <section id="sub-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does an IP subnet calculator work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          You provide an IPv4 address and either a CIDR length or a dotted mask.
          The tool ANDs the IP with the mask for the network, ORs with the
          wildcard for the broadcast, then derives host counts and usable
          ranges—including /31 and /32 special cases.
        </p>
      </section>

      <section id="sub-mask" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a subnet mask?
        </h2>
        <div className={formulaBox}>
          <p>255.255.255.0 → 11111111.11111111.11111111.00000000</p>
          <p>Ones = network bits · Zeros = host bits · Must be contiguous.</p>
        </div>
      </section>

      <section id="sub-cidr" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is CIDR notation?
        </h2>
        <p className="mt-3 text-muted-foreground">
          CIDR writes the prefix length after a slash: /8, /16, /24, /25, /26,
          /30, /32, and so on. The number is the count of network bits. Modern
          allocation uses CIDR rather than rigid classful boundaries.
        </p>
      </section>

      <section id="sub-calc-mask" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate a subnet mask
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">M = 2³² − 2^(32−n) (as a 32-bit value)</p>
          <p>/24 → 255.255.255.0 · /26 → 255.255.255.192</p>
        </div>
      </section>

      <section id="sub-network" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate a network address
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">Network = IP AND SubnetMask</p>
          <p>
            Example: {ex24.ip}/24 → network {ex24.networkAddress}
          </p>
        </div>
      </section>

      <section id="sub-broadcast" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate a broadcast address
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">Broadcast = Network OR WildcardMask</p>
          <p>
            Example: {ex24.ip}/24 → broadcast {ex24.broadcastAddress}
          </p>
        </div>
      </section>

      <section id="sub-hosts" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate usable hosts
        </h2>
        <div className={formulaBox}>
          <p>Total = 2^(32−n)</p>
          <p>Usable (conventional /0–/30) = Total − 2</p>
          <p>/31 = 2 usable (RFC 3021) · /32 = 1 host</p>
        </div>
      </section>

      <section id="sub-classes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          IP address classes
        </h2>
        <p className="mt-3 text-muted-foreground">
          Traditional classes (A 0–127, B 128–191, C 192–223, D multicast
          224–239, E 240–255) are historical. CIDR prefix lengths define
          modern subnet sizes independently of those class boundaries.
        </p>
      </section>

      <section id="sub-private" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Private and public IP addresses
        </h2>
        <p className="mt-3 text-muted-foreground">
          RFC 1918 private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16.
          Loopback (127.0.0.0/8), link-local (169.254.0.0/16), and multicast are
          special-purpose. Other unicast space is typically public or
          organization-allocated.
        </p>
      </section>

      <section id="sub-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Subnetting examples
        </h2>
        <div className={formulaBox}>
          <p>
            /24 on 192.168.1.100 → net {ex24.networkAddress}, bcast{' '}
            {ex24.broadcastAddress}, usable {ex24.firstUsable}–
            {ex24.lastUsable} ({ex24.usableHosts} hosts).
          </p>
          <p>
            /26 on 192.168.1.100 → net {ex26.networkAddress}, bcast{' '}
            {ex26.broadcastAddress}, usable {ex26.firstUsable}–
            {ex26.lastUsable} ({ex26.usableHosts} hosts).
          </p>
        </div>
        <div className={tableWrap}>
          <table className="w-full min-w-[22rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>CIDR</th>
                <th className={th}>Mask</th>
                <th className={th}>Total</th>
                <th className={th}>Usable</th>
              </tr>
            </thead>
            <tbody>
              {common.map((n) => {
                const row = cidrTable[n]!;
                return (
                  <tr key={n}>
                    <td className={td}>/{row.cidr}</td>
                    <td className={td}>{row.mask}</td>
                    <td className={td}>
                      {row.total.toLocaleString('en-US')}
                    </td>
                    <td className={td}>{row.usableLabel}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section id="sub-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this IP subnet calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter an IPv4 address.</li>
          <li>Choose CIDR or dotted mask and enter the value.</li>
          <li>Confirm validation passes.</li>
          <li>Review network, broadcast, and host details.</li>
          <li>Copy individual rows or copy all / share.</li>
        </ol>
      </section>

      <section id="sub-table" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          CIDR reference table (/0–/32)
        </h2>
        <p className="mt-3 text-muted-foreground">
          Generated from the same engine as the calculator (contiguous masks
          only).
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[24rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>CIDR</th>
                <th className={th}>Subnet mask</th>
                <th className={th}>Total</th>
                <th className={th}>Usable</th>
              </tr>
            </thead>
            <tbody>
              {cidrTable.map((row) => (
                <tr key={row.cidr}>
                  <td className={td}>/{row.cidr}</td>
                  <td className={td}>{row.mask}</td>
                  <td className={td}>
                    {row.total.toLocaleString('en-US')}
                  </td>
                  <td className={td}>{row.usableLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="sub-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...SUB_FAQS]} />
        </div>
      </section>
    </article>
  );
}
