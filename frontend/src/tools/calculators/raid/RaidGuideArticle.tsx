import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateUsableCapacity } from './calculation';
import { RAID_FAQS } from './content';
import { RaidDiagram } from './RaidDiagram';
import { storageToBytes } from './units';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const S = storageToBytes(2, 'TB');

export function RaidGuideArticle() {
  const r0 = calculateUsableCapacity('raid0', 4, S);
  const r1 = calculateUsableCapacity('raid1', 4, S);
  const r5 = calculateUsableCapacity('raid5', 4, S);
  const r6 = calculateUsableCapacity('raid6', 4, S);
  const r10 = calculateUsableCapacity('raid10', 4, S);

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          This calculator estimates usable capacity, redundancy, efficiency, and
          fault tolerance for common RAID layouts with equal-size disks. Legacy
          RAID 2/3/4 appear below for education only.
        </p>
      </section>

      <section id="raid-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is RAID?</h2>
        <p className="mt-3 text-muted-foreground">
          RAID (Redundant Array of Independent Disks) combines drives using
          striping, mirroring, and/or parity. Goals vary: throughput (RAID 0),
          availability (RAID 1/10), or capacity with single/dual failure
          tolerance (RAID 5/6). Servers, NAS, and workstations all use RAID—but
          it is not a backup.
        </p>
        <div className={calloutClass}>
          RAID 2 (bit-level Hamming), RAID 3 (byte striping + dedicated parity),
          and RAID 4 (block striping + dedicated parity) are legacy; modern
          deployments prefer 0/1/5/6/10 and nested forms.
        </div>
      </section>

      <section id="raid-0" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">RAID 0 — striping</h2>
        <p className="mt-3 text-muted-foreground">
          Data is striped across disks for speed and full capacity (U = N×S)
          with zero redundancy. Any disk failure loses the array.
        </p>
        <div className="mt-3">
          <RaidDiagram level="raid0" disks={4} />
        </div>
      </section>

      <section id="raid-1" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">RAID 1 — mirroring</h2>
        <p className="mt-3 text-muted-foreground">
          Each write is mirrored. Usable capacity equals one disk (U = S);
          efficiency is 100/N%. Tolerates N−1 failures while one good copy
          remains.
        </p>
        <div className="mt-3">
          <RaidDiagram level="raid1" disks={2} />
        </div>
      </section>

      <section id="raid-5" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          RAID 5 — distributed parity
        </h2>
        <p className="mt-3 text-muted-foreground">
          Stripe + distributed parity. Minimum 3 disks. U = (N−1)×S; tolerates 1
          failure. Writes pay parity overhead; rebuilds are stressful.
        </p>
        <div className="mt-3">
          <RaidDiagram level="raid5" disks={4} />
        </div>
      </section>

      <section id="raid-6" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          RAID 6 — dual parity
        </h2>
        <p className="mt-3 text-muted-foreground">
          Two parity syndromes. Minimum 4 disks. U = (N−2)×S; tolerates 2
          failures. More write overhead than RAID 5.
        </p>
        <div className="mt-3">
          <RaidDiagram level="raid6" disks={4} />
        </div>
      </section>

      <section id="raid-10" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">RAID 10</h2>
        <p className="mt-3 text-muted-foreground">
          Mirrored pairs striped together. Even N≥4. U = (N/2)×S · E≈50%. Can
          survive multiple failures if they hit different pairs—not an
          unconditional multi-disk guarantee.
        </p>
        <div className="mt-3">
          <RaidDiagram level="raid10" disks={4} />
        </div>
      </section>

      <section id="raid-01" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">RAID 0+1</h2>
        <p className="mt-3 text-muted-foreground">
          Mirror of striped sets. Capacity often matches RAID 10 (~50%), but
          failure domains differ—do not treat 0+1 and 10 as identical.
        </p>
        <div className="mt-3">
          <RaidDiagram level="raid0_1" disks={4} />
        </div>
      </section>

      <section id="raid-50" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">RAID 50</h2>
        <p className="mt-3 text-muted-foreground">
          Stripe across RAID 5 groups. With M groups of K disks (K≥3): U =
          M×(K−1)×S. Needs ≥1 surviving disk per subgroup beyond one failure
          each.
        </p>
        <div className="mt-3">
          <RaidDiagram level="raid50" disks={6} disksPerGroup={3} />
        </div>
      </section>

      <section id="raid-60" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">RAID 60</h2>
        <p className="mt-3 text-muted-foreground">
          Stripe across RAID 6 groups. U = M×(K−2)×S with K≥4. Up to two
          failures per subgroup.
        </p>
        <div className="mt-3">
          <RaidDiagram level="raid60" disks={8} disksPerGroup={4} />
        </div>
      </section>

      <section id="raid-1e" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">RAID 1E</h2>
        <p className="mt-3 text-muted-foreground">
          Enhanced mirroring supporting odd disk counts (N≥3). This tool uses U
          = ⌊N/2⌋×S as a common capacity approximation.
        </p>
      </section>

      <section id="raid-jbod" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">JBOD</h2>
        <p className="mt-3 text-muted-foreground">
          Just a Bunch Of Disks — concatenated capacity without RAID
          redundancy. U = N×S. Not a RAID level.
        </p>
      </section>

      <section id="raid-choose" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Which RAID level should I choose?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Match workload, recovery RPO/RTO, drive count, and budget. Prefer
          mirrors for random writes and low latency; parity for capacity; nested
          RAID for scale. Always keep independent backups.
        </p>
      </section>

      <section id="raid-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the RAID calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select a RAID configuration.</li>
          <li>Enter the number of disks (and subgroup size for 50/60).</li>
          <li>Enter equal disk capacity and unit.</li>
          <li>Review usable, raw, redundant capacity and efficiency.</li>
          <li>Read fault-tolerance notes and compare levels.</li>
        </ol>
      </section>

      <section id="raid-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Worked examples — 4 × 2 TB
        </h2>
        <div className={formulaBox}>
          <p>RAID 0 → U = 4×2 = {r0.usableBytes / 1e12} TB</p>
          <p>RAID 1 (4-way) → U = 2 TB (engine: {r1.usableBytes / 1e12} TB)</p>
          <p>RAID 5 → U = (4−1)×2 = {r5.usableBytes / 1e12} TB</p>
          <p>RAID 6 → U = (4−2)×2 = {r6.usableBytes / 1e12} TB</p>
          <p>RAID 10 → U = (4/2)×2 = {r10.usableBytes / 1e12} TB</p>
        </div>
      </section>

      <section id="raid-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...RAID_FAQS]} />
        </div>
      </section>
    </article>
  );
}
