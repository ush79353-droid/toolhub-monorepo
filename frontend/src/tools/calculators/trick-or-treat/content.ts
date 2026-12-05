import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TOT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tot-history', label: 'A brief history of trick-or-treating' },
  { id: 'tot-how', label: 'How this calculator works' },
  {
    id: 'tot-numbers',
    label: 'Halloween in numbers — facts and trivia',
  },
  {
    id: 'tot-science',
    label: 'Science this Halloween up! Holiday-themed experiments',
  },
  { id: 'tot-faq', label: 'FAQs' },
];

export const TOT_FAQS: readonly FAQItem[] = [
  {
    question: 'How much candy should I give each trick-or-treater?',
    answer:
      'Common household choices are 1–3 individually wrapped pieces. This calculator defaults to 2; set whatever matches your porch policy.',
  },
  {
    question: 'How many pieces of candy do I need for 100 trick-or-treaters?',
    answer:
      'Base pieces = 100 × pieces per child. With 2 each that is 200; a 10% buffer raises the final rounded requirement to 220.',
  },
  {
    question: 'How much candy should I buy for Halloween?',
    answer:
      'Buy enough packs so pack count × pieces per pack covers the final requirement (base + reserve). Leftover pieces appear when packs overshoot.',
  },
  {
    question: 'What if more children visit than expected?',
    answer:
      'Raise the visitor count or the reserve %. Decoration/weather notes do not auto-scale attendance—you choose the number.',
  },
  {
    question: 'How many candy packs should I purchase?',
    answer:
      'Required packs = ceil(final pieces ÷ pieces per pack). Pack counts always round up.',
  },
  {
    question: 'How do I calculate the cost of Halloween candy?',
    answer:
      'Pack purchase cost = required packs × pack price. An optional budget-per-child × visitors figure is shown for planning contrast.',
  },
  {
    question: 'How many candy pieces fit in a bowl?',
    answer:
      'Approximate with container volume × packing % ÷ average candy volume, then floor. Shapes and packing vary—measured counts override estimates.',
  },
  {
    question: 'How can I estimate candy in a container?',
    answer:
      'Use the container mode: enter cylinder/box dimensions or a known volume, candy size, and packing efficiency.',
  },
  {
    question: 'Should I prepare extra candy?',
    answer:
      'A modest reserve (e.g. 10%) helps when traffic spikes. Set the buffer to 0 if you prefer a tight plan.',
  },
  {
    question: 'What happens if I run out of candy?',
    answer:
      'Common responses are turning off the porch light, offering non-candy treats, or closing early. Planning ahead reduces that risk.',
  },
  {
    question: 'How many children can one candy pack serve?',
    answer:
      'Children per pack ≈ floor(pieces per pack ÷ pieces per child). Remaining pieces after whole servings are leftovers.',
  },
  {
    question: 'How can I reduce Halloween candy expenses?',
    answer:
      'Lower pieces per child, shop larger packs when unit cost is better, tighten the reserve, or share buying with neighbors.',
  },
];
