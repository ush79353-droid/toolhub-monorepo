import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { generateItemsToStacksResult } from './calculation';
import { MS_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const ex250 = generateItemsToStacksResult(250, 64);
const ex1000 = generateItemsToStacksResult(1000, 64);
const ex100 = generateItemsToStacksResult(100, 16);

export function MinecraftStackGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Minecraft limits how many identical items share one inventory slot.
          The Stack Calculator turns a total count into full stacks, leftovers,
          and required slots—or combines stacks back into a total—so you can
          plan chests, shulkers, and builds.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/minecraft-circle-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Minecraft Circle Generator
          </Link>
          {' · '}
          <Link
            href="/tools/minecraft-end-portal-finder"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Minecraft End Portal Finder
          </Link>
          .
        </div>
      </section>

      <section id="ms-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a stack of items in Minecraft?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A stack is the group of identical items in one slot, up to that
          item&apos;s maximum. Many blocks use 64; some items use 16; tools and
          armor usually do not stack.
        </p>
      </section>

      <section id="ms-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the Minecraft stack calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select items→stacks or stacks→items.</li>
          <li>Choose max stack size (64, 16, 1, or custom).</li>
          <li>Enter total items—or full stacks plus a partial count.</li>
          <li>Review full stacks, remainder, slots, capacity, and unused space.</li>
        </ol>
      </section>

      <section id="ms-point" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What&apos;s the point of item stacks in Minecraft?
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Inventory and chest planning</li>
          <li>Transporting resources efficiently</li>
          <li>Estimating slots before a build or craft session</li>
        </ul>
      </section>

      <section id="ms-drop" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to drop a stack of items in Minecraft
        </h2>
        <p className="mt-3 text-muted-foreground">
          Select the stack in your hotbar or inventory and use your
          edition&apos;s drop control (commonly Q on Java for one item; check
          controls for dropping a full stack). Exact bindings vary by platform.
        </p>
      </section>

      <section id="ms-split" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to split a stack in Minecraft
        </h2>
        <p className="mt-3 text-muted-foreground">
          Inventory UIs let you pick up half a stack or place single items with
          different mouse/controller clicks. Java and Bedrock bindings differ—
          use the in-game controls screen for your edition.
        </p>
      </section>

      <section id="ms-calc" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate stacks for Minecraft items
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">Full stacks = ⌊N / S⌋</p>
          <p className="font-medium">Remaining = N mod S</p>
          <p className="font-medium">Total slots = ⌈N / S⌉</p>
          <p>Reverse: total items = F × S + R (0 ≤ R &lt; S).</p>
        </div>
      </section>

      <section id="ms-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate Minecraft stacks — a worked example
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            250 @ 64 → {ex250.fullStacks} full, {ex250.remainingItems} leftover,{' '}
            {ex250.totalSlots} slots
          </li>
          <li>
            1,000 @ 64 → {ex1000.fullStacks} full, {ex1000.remainingItems}{' '}
            leftover, {ex1000.totalSlots} slots
          </li>
          <li>
            100 @ 16 → {ex100.fullStacks} full, {ex100.remainingItems} leftover,{' '}
            {ex100.totalSlots} slots
          </li>
        </ul>
      </section>

      <section id="ms-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...MS_FAQS]} />
        </div>
      </section>
    </article>
  );
}
