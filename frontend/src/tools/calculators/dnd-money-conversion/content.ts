import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { COIN_BASE_CP, COIN_ORDER, COIN_SHORT } from './types';

export const DND_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dnd-system', label: 'How does the DnD money system work?' },
  { id: 'how-to-use', label: 'How to use the DnD money conversion tool' },
  { id: 'conversion-table', label: 'DnD currency conversion' },
  { id: 'dnd-faq', label: 'FAQs' },
];

/** Rows: from coin; columns: to coin → how many target coins equal 1 source coin. */
export const CONVERSION_MATRIX: readonly {
  from: string;
  cells: readonly string[];
}[] = COIN_ORDER.map((from) => ({
  from: COIN_SHORT[from],
  cells: COIN_ORDER.map((to) => {
    const v = COIN_BASE_CP[from] / COIN_BASE_CP[to];
    if (Number.isInteger(v)) return String(v);
    // Common fractions
    if (Math.abs(v - 1 / 10) < 1e-12) return '1/10';
    if (Math.abs(v - 1 / 5) < 1e-12) return '1/5';
    if (Math.abs(v - 1 / 2) < 1e-12) return '1/2';
    if (Math.abs(v - 1 / 20) < 1e-12) return '1/20';
    if (Math.abs(v - 1 / 50) < 1e-12) return '1/50';
    if (Math.abs(v - 1 / 100) < 1e-12) return '1/100';
    if (Math.abs(v - 1 / 1000) < 1e-12) return '1/1000';
    return String(v);
  }),
}));

export const DND_FAQS: readonly FAQItem[] = [
  {
    question: 'What is GP in DnD?',
    answer:
      'GP stands for gold piece—one of the five classic Dungeons & Dragons coin denominations. One GP equals 10 SP, 100 CP, 2 EP, or 1/10 PP.',
  },
  {
    question: 'How many silver pieces do I need for 1 gold piece in DnD?',
    answer: '10 silver pieces equal 1 gold piece.',
  },
  {
    question: 'How much is a gold piece in DnD?',
    answer:
      'One gold piece equals 10 silver pieces, 100 copper pieces, 2 electrum pieces, or one-tenth of a platinum piece.',
  },
  {
    question: 'How do I convert coins from silver to gold in DnD?',
    answer:
      'Divide silver pieces by 10. Example: 50 SP ÷ 10 = 5 GP. This tool’s Exchange mode does that automatically.',
  },
  {
    question: 'How much money do you start with in DnD?',
    answer:
      'Starting wealth depends on character creation rules, class, background, and campaign. There is no single universal starting purse.',
  },
  {
    question: 'How do I convert DnD platinum to gold?',
    answer: '1 PP equals 10 GP. Example: 5 PP = 50 GP.',
  },
];
