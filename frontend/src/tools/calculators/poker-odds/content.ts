import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'po-how', label: 'How to use the poker equity calculator' },
  { id: 'po-equity', label: 'What is equity in poker?' },
  { id: 'po-ev', label: 'What is the difference between equity and EV in poker?' },
  { id: 'po-odds', label: 'How do I calculate poker odds?' },
  { id: 'po-hands', label: 'What are the different poker hands?' },
  { id: 'po-faq', label: 'FAQs' },
];

export const PO_FAQS: readonly FAQItem[] = [
  {
    question: 'Why is the 2–7 offsuit starting hand bad in poker?',
    answer:
      '2–7 offsuit is often cited as a weak Texas Hold’em starting hand: the ranks are low, they are not suited (harder flush draws), and they do not connect well for straights. That does not mean it always loses—board texture and opponents matter—but it starts with poor equity against most random hands.',
  },
  {
    question: 'What are the odds to win poker with pocket aces?',
    answer:
      'There is no single universal percentage. Pocket aces are the strongest preflop starting hand, but win rate and equity depend on the number of opponents, whether any cards are known, and later community cards. Use this calculator with your exact scenario rather than memorizing one number.',
  },
  {
    question: 'Why is equity different from win probability?',
    answer:
      'Win probability counts only outright wins. Equity also credits split pots: tying with one opponent adds 50% of that outcome to equity, not 0%. So equity is usually a bit higher than win% when ties are possible.',
  },
  {
    question: 'When are results exact vs estimated?',
    answer:
      'When the remaining card combinations are small enough (for example a full river with one unknown opponent), the calculator enumerates every deal. Larger trees use Monte Carlo sampling and are labeled as estimates.',
  },
];
